# NestMindAutism (nestmindautism.com) 部署指南

本项目是一个纯静态前端（`index.html` + `app.js` + `styles.css` + `assets/`），可直接部署到香港轻量服务器（Nginx）。可选接入 Supabase（`supabase/`）做账号/数据云端存储。

> 重要：香港服务器不需要 ICP 备案。请在**国际站**注册/购买：`alibabacloud.com` / `tencentcloud.com`（不要用 aliyun.com / cloud.tencent.com 国内站）。

## 1) 域名注册与 DNS（推荐 Cloudflare Registrar）

1. 在 Cloudflare Registrar 注册域名：`nestmindautism.com`（或 `nestmindautism.org` / `nestmind-autism.com` 等备选）。
   - https://www.cloudflare.com/products/registrar/
2. 在 Cloudflare Dashboard -> 你的域名 -> DNS -> Records 添加：
   - `A` 记录：`@` -> `<你的香港服务器公网IP>`（Proxy 可先关 DNS only/灰云，证书签好后再开）
   - `A` 记录：`www` -> `<你的香港服务器公网IP>`（或 CNAME 到 `@`）
3. TTL 默认即可。等待解析生效（`nslookup nestmindautism.com`）。

备选注册商：Porkbun (https://porkbun.com)、Namecheap (https://www.namecheap.com)。若用它们注册，可把 NS 改到 Cloudflare 做免费 DNS 管理。

## 2) 香港云服务器（国际站）

任选其一（选 **Hong Kong** 区域）：
- **Alibaba Cloud International** https://www.alibabacloud.com
  - 轻量：Simple Application Server（Hong Kong，Ubuntu 22.04，1-2C2G 足够起步）
  - 或 ECS（Hong Kong）
  - 媒体/课件大文件：Object Storage Service (OSS, Hong Kong)
- **Tencent Cloud International** https://www.tencentcloud.com
  - 轻量：Lighthouse（Hong Kong (ap-hongkong)，Ubuntu 22.04）
  - 或 CVM（Hong Kong）
  - 媒体/课件大文件：Cloud Object Storage (COS, Hong Kong)

安全组/防火墙放行：`22`(SSH)、`80`(HTTP)、`443`(HTTPS)。

## 3) 服务器初始化（Ubuntu + Nginx）

```bash
sudo apt update && sudo apt install -y nginx git
sudo mkdir -p /var/www/nestmindautism
sudo chown -R $USER:$USER /var/www/nestmindautism
```

把站点文件放到 `/var/www/nestmindautism/`（至少包含 `index.html, terms.html, styles.css, app.js, config.js, assets/`）。

Nginx 配置（仓库内提供了模板）：
```bash
sudo cp /var/www/nestmindautism/deploy/nginx.nestmindautism.conf /etc/nginx/sites-available/nestmindautism
sudo ln -s /etc/nginx/sites-available/nestmindautism /etc/nginx/sites-enabled/nestmindautism
sudo nginx -t && sudo systemctl reload nginx
```

## 4) 免费 HTTPS（Certbot / Let's Encrypt）

参考：https://certbot.eff.org （选 Nginx + Ubuntu）
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d nestmindautism.com -d www.nestmindautism.com
# 自动续期已由 certbot timer 配置，可测试：
sudo certbot renew --dry-run
```

## 5) GitHub 自动部署（GitHub Actions）

仓库已包含工作流：`.github/workflows/deploy.yml`（push 到 `main` 自动部署）。

在 GitHub 仓库 `Settings -> Secrets and variables -> Actions` 添加 Secrets：
- `SSH_HOST`：服务器公网 IP
- `SSH_USER`：SSH 用户（如 `ubuntu`/`root`）
- `SSH_KEY`：私钥内容（对应服务器 `~/.ssh/authorized_keys`）
- `SSH_PORT`：`22`（可选）
- `DEPLOY_PATH`：`/var/www/nestmindautism`
- `API_URL`：（可选）Supabase family-api 函数 URL，如 `https://<ref>.supabase.co/functions/v1/family-api`

工作流会在部署时生成生产 `config.js`（写入 `API_URL`），然后 scp 上传并 reload Nginx。

> 若仓库默认分支不是 `main`，请把 workflow 里的分支名改为实际分支（当前仓库为 `master`/`main` 以实际为准）。

## 6) （可选）Supabase 后端（family-api）

本地/静态模式默认可用；配置 `API_URL` 后启用云端同步。
- `supabase/schema.sql`：数据库结构
- `supabase/functions/family-api/`：Edge Function

在 Supabase 项目中执行 schema，并部署 function；将 function URL 填入 `config.js` 的 `apiUrl`（或通过 GitHub Secret `API_URL` 注入）。

## 7) 域名备选（NestMindAutism）

优先：`nestmindautism.com`。备选：`nestmindautism.org` / `nestmindautism.net` / `nestmind-autism.com` / `nestmindautism.app`。
