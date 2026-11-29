import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const toHex = (bytes: Uint8Array) =>
  Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

const fromHex = (value: string) =>
  new Uint8Array(
    (value.match(/.{2}/g) || []).map((pair) => parseInt(pair, 16)),
  );

async function digest(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return toHex(new Uint8Array(bytes));
}

async function hashPin(pin: string, salt = crypto.getRandomValues(new Uint8Array(16))) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(pin),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 100000 },
    key,
    256,
  );
  return `${toHex(salt)}:${toHex(new Uint8Array(bits))}`;
}

async function verifyPin(pin: string, stored: string) {
  const expected = stored.split(":")[0];
  if (!expected) {
    return false;
  }
  return (await hashPin(pin, fromHex(expected))) === stored;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  let body: Record<string, any>;
  try {
    body = await req.json();
  } catch (error) {
    return json({ error: "请求格式不正确。" }, 400);
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    { auth: { persistSession: false } },
  );

  try {
    const nickname = String(body.nickname || "").trim();
    const pin = String(body.pin || "");

    if (body.action === "signup") {
      if (!nickname || nickname.length > 24 || !/^\d{4,6}$/.test(pin)) {
        return json({ error: "请输入 1–24 字的昵称和 4–6 位数字 PIN。" }, 400);
      }

      const { data: existing } = await supabase
        .from("families")
        .select("id")
        .eq("nickname", nickname)
        .maybeSingle();
      if (existing) {
        return json({ error: "这个家庭昵称已被使用，请换一个。" }, 409);
      }

      const { data: family, error: insertError } = await supabase
        .from("families")
        .insert({
          nickname,
          pin_hash: await hashPin(pin),
          child_nickname: String(body.childNickname || "").slice(0, 24),
          policy_version: String(body.policyVersion || "1.0"),
          voice_consent: Boolean(body.voiceConsent),
          consent_accepted_at: new Date().toISOString(),
        })
        .select("id, nickname")
        .single();
      if (insertError || !family) {
        return json({ error: "创建档案失败，请稍后再试。" }, 500);
      }

      const token = crypto.randomUUID();
      const { error: sessionError } = await supabase.from("family_sessions").insert({
        token_hash: await digest(token),
        family_id: family.id,
        expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      });
      if (sessionError) {
        return json({ error: "创建会话失败，请稍后再试。" }, 500);
      }
      return json({ token, accountId: family.id, nickname: family.nickname });
    }

    if (body.action === "login") {
      const { data: family } = await supabase
        .from("families")
        .select("id, nickname, pin_hash")
        .eq("nickname", nickname)
        .maybeSingle();
      if (!family || !(await verifyPin(pin, family.pin_hash))) {
        return json({ error: "昵称或 PIN 不正确。" }, 401);
      }

      const token = crypto.randomUUID();
      const { error: sessionError } = await supabase.from("family_sessions").insert({
        token_hash: await digest(token),
        family_id: family.id,
        expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      });
      if (sessionError) {
        return json({ error: "创建会话失败，请稍后再试。" }, 500);
      }
      return json({ token, accountId: family.id, nickname: family.nickname });
    }

    if (body.action === "record" || body.action === "logout" || body.action === "rewards" || body.action === "state") {
      const token = String(body.token || "");
      const { data: session } = await supabase
        .from("family_sessions")
        .select("family_id")
        .eq("token_hash", await digest(token))
        .gt("expires_at", new Date().toISOString())
        .maybeSingle();
      if (!session) {
        return json({ error: "登录已过期，请重新登录。" }, 401);
      }

      if (body.action === "logout") {
        await supabase
          .from("family_sessions")
          .delete()
          .eq("token_hash", await digest(token));
        return json({ ok: true });
      }

      if (body.action === "rewards") {
        const data = body.data && typeof body.data === "object" ? body.data : {};
        const { error: upsertError } = await supabase
          .from("family_rewards")
          .upsert({
            family_id: session.family_id,
            data,
            updated_at: new Date().toISOString(),
          });
        if (upsertError) {
          return json({ error: "保存奖励记录失败。" }, 500);
        }
        return json({ saved: true });
      }

      if (body.action === "state") {
        const { data: rewardRow } = await supabase
          .from("family_rewards")
          .select("data")
          .eq("family_id", session.family_id)
          .maybeSingle();
        const { count } = await supabase
          .from("practice_results")
          .select("id", { count: "exact", head: true })
          .eq("family_id", session.family_id);
        return json({ rewards: rewardRow?.data || null, resultCount: count || 0 });
      }

      const incoming = Array.isArray(body.results) ? body.results.slice(0, 500) : [];
      const rows = incoming
        .filter((entry) => entry && typeof entry.questionId === "string")
        .map((entry) => ({
          family_id: session.family_id,
          session_id: String(entry.sessionId || "").slice(0, 80),
          module: String(entry.module || "").slice(0, 40),
          question_id: String(entry.questionId).slice(0, 80),
          answer: String(entry.answer || "").slice(0, 200),
          correct: Boolean(entry.correct),
        }));

      if (rows.length > 0) {
        const { error: insertError } = await supabase
          .from("practice_results")
          .insert(rows);
        if (insertError) {
          return json({ error: "保存练习记录失败。" }, 500);
        }
      }
      return json({ saved: rows.length });
    }

    return json({ error: "未知操作。" }, 400);
  } catch (error) {
    return json({ error: "服务暂时不可用，请稍后再试。" }, 500);
  }
});
