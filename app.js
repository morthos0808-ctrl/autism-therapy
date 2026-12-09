(() => {
  "use strict";

  const makeFace = (features) => `
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="82" fill="#eff7dc" />
      <circle cx="100" cy="100" r="74" fill="#fffdf8" stroke="#343526" stroke-width="4" />
      <g fill="none" stroke="#343526" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        ${features}
      </g>
    </svg>
  `;

  const LEGACY_EMOTIONS = [
    {
      id: "happy",
      label: "开心",
      face: makeFace(`
        <path d="M58 92 Q73 78 88 92" />
        <path d="M112 92 Q127 78 142 92" />
        <path d="M70 124 Q100 148 130 124" />
        <ellipse cx="54" cy="120" rx="11" ry="7" fill="#E4BFA6" stroke="none" opacity="0.65" />
        <ellipse cx="146" cy="120" rx="11" ry="7" fill="#E4BFA6" stroke="none" opacity="0.65" />
      `),
    },
    {
      id: "sad",
      label: "难过",
      face: makeFace(`
        <path d="M58 76 Q72 66 85 74" />
        <path d="M142 76 Q128 66 115 74" />
        <circle cx="73" cy="96" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="96" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="72" cy="99" r="2.5" fill="#343526" stroke="none" />
        <circle cx="126" cy="99" r="2.5" fill="#343526" stroke="none" />
        <path d="M74 138 Q100 122 126 138" />
        <path d="M66 107 C62 115 62 121 66 123 C70 121 70 115 66 107 Z" fill="#7FB7E8" stroke="none" />
      `),
    },
    {
      id: "angry",
      label: "生气",
      face: makeFace(`
        <path d="M56 70 L86 84" />
        <path d="M144 70 L114 84" />
        <circle cx="73" cy="98" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="98" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="77" cy="100" r="2.5" fill="#343526" stroke="none" />
        <circle cx="123" cy="100" r="2.5" fill="#343526" stroke="none" />
        <rect x="74" y="122" width="52" height="16" rx="4" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <path d="M87 122 V138 M100 122 V138 M113 122 V138" fill="none" stroke="#343526" stroke-width="2" />
        <path d="M140 38 V54 M132 46 H148 M135 41 L145 51 M145 41 L135 51" fill="none" stroke="#E85D5D" stroke-width="3" stroke-linecap="round" />
      `),
    },
    {
      id: "nervous",
      label: "紧张",
      face: makeFace(`
        <path d="M59 74 Q72 66 85 72" />
        <path d="M141 74 Q128 66 115 72" />
        <circle cx="73" cy="94" r="8" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="94" r="8" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="73" cy="94" r="2.5" fill="#343526" stroke="none" />
        <circle cx="127" cy="94" r="2.5" fill="#343526" stroke="none" />
        <path d="M78 132 q5 -7 11 0 t11 0 t11 0" />
        <path d="M44 78 C40 86 40 92 44 94 C48 92 48 86 44 78 Z" fill="#7FB7E8" stroke="none" />
        <path d="M156 74 C152 82 152 88 156 90 C160 88 160 82 156 74 Z" fill="#7FB7E8" stroke="none" />
      `),
    },
    {
      id: "excited",
      label: "兴奋的",
      face: makeFace(`
        <path d="M73 82 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 Z" fill="#343526" stroke="none" />
        <path d="M127 82 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 Z" fill="#343526" stroke="none" />
        <path d="M60 116 Q100 162 140 116 Q100 138 60 116 Z" fill="#343526" stroke="none" />
        <path d="M76 124 Q100 118 124 124" fill="none" stroke="#fffdf8" stroke-width="4" stroke-linecap="round" />
        <ellipse cx="100" cy="146" rx="10" ry="5" fill="#E88A8A" stroke="none" />
        <ellipse cx="54" cy="120" rx="11" ry="7" fill="#E4BFA6" stroke="none" opacity="0.65" />
        <ellipse cx="146" cy="120" rx="11" ry="7" fill="#E4BFA6" stroke="none" opacity="0.65" />
        <path d="M38 84 L24 76 M38 100 L20 100 M38 116 L24 124" fill="none" stroke="#343526" stroke-width="4" stroke-linecap="round" />
        <path d="M162 84 L176 76 M162 100 L180 100 M162 116 L176 124" fill="none" stroke="#343526" stroke-width="4" stroke-linecap="round" />
        <path d="M146 52 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 Z" fill="#F2D77C" stroke="none" />
      `),
    },
    {
      id: "hopeful",
      label: "满怀希望的",
      face: makeFace(`
        <path d="M60 78 Q72 72 84 78" />
        <path d="M140 78 Q128 72 116 78" />
        <circle cx="73" cy="94" r="7" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="94" r="7" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="73" cy="90" r="2.5" fill="#343526" stroke="none" />
        <circle cx="127" cy="90" r="2.5" fill="#343526" stroke="none" />
        <path d="M74 126 Q100 140 126 126" />
        <path d="M60 44 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 Z" fill="#F2D77C" stroke="none" />
        <path d="M148 62 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 Z" fill="#F2D77C" stroke="none" />
      `),
    },
    {
      id: "calm",
      label: "平静的",
      face: makeFace(`
        <path d="M62 78 H86" />
        <path d="M114 78 H138" />
        <path d="M60 94 Q73 104 86 94" />
        <path d="M114 94 Q127 104 140 94" />
        <path d="M80 128 Q100 138 120 128" />
        <path d="M54 152 q6 -5 12 0 t12 0" fill="none" stroke="#7FB7E8" stroke-width="3" stroke-linecap="round" />
        <path d="M60 160 q6 -5 12 0 t12 0" fill="none" stroke="#7FB7E8" stroke-width="3" stroke-linecap="round" />
      `),
    },
    {
      id: "proud",
      label: "自豪的",
      face: makeFace(`
        <path d="M114 64 Q128 56 142 66" />
        <path d="M58 74 Q71 70 84 74" />
        <circle cx="73" cy="94" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="94" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="73" cy="91" r="2.5" fill="#343526" stroke="none" />
        <circle cx="127" cy="91" r="2.5" fill="#343526" stroke="none" />
        <path d="M60 104 Q73 110 86 104" />
        <path d="M114 104 Q127 110 140 104" />
        <path d="M72 126 Q102 142 132 118" />
        <path d="M150 126 l-9 22 9 -5 9 5 Z" fill="#E85D5D" stroke="none" />
        <circle cx="150" cy="138" r="10" fill="#F2D77C" stroke="#343526" stroke-width="3" />
        <path d="M150 131 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#343526" stroke="none" />
      `),
    },
    {
      id: "satisfied",
      label: "满足的",
      face: makeFace(`
        <path d="M60 78 Q72 74 84 78" />
        <path d="M140 78 Q128 74 116 78" />
        <path d="M60 96 Q73 86 86 96" />
        <path d="M114 96 Q127 86 140 96" />
        <path d="M74 126 Q100 146 126 126 Z" fill="#343526" stroke="none" />
        <path d="M84 126 Q100 122 116 126" fill="none" stroke="#fffdf8" stroke-width="4" stroke-linecap="round" />
        <ellipse cx="54" cy="120" rx="11" ry="7" fill="#E4BFA6" stroke="none" opacity="0.65" />
        <ellipse cx="146" cy="120" rx="11" ry="7" fill="#E4BFA6" stroke="none" opacity="0.65" />
        <path d="M140 58 h20 v12 a8 8 0 0 1 -8 8 h-4 a8 8 0 0 1 -8 -8 Z" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <path d="M160 62 q10 0 10 6 q0 6 -10 6" fill="none" stroke="#343526" stroke-width="3" />
        <path d="M136 80 H164" fill="none" stroke="#343526" stroke-width="3" stroke-linecap="round" />
        <path d="M144 52 q-3 -5 0 -9 M152 52 q-3 -5 0 -9" fill="none" stroke="#343526" stroke-width="2.5" stroke-linecap="round" />
      `),
    },
    {
      id: "grateful",
      label: "感激的",
      face: makeFace(`
        <path d="M60 76 Q72 70 84 76" />
        <path d="M140 76 Q128 70 116 76" />
        <circle cx="73" cy="94" r="7" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="94" r="7" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="73" cy="94" r="3" fill="#343526" stroke="none" />
        <circle cx="127" cy="94" r="3" fill="#343526" stroke="none" />
        <circle cx="76" cy="91" r="1.2" fill="#fffdf8" stroke="none" />
        <circle cx="130" cy="91" r="1.2" fill="#fffdf8" stroke="none" />
        <path d="M74 126 Q100 144 126 126" />
        <path d="M66 107 C62 113 62 118 66 120 C70 118 70 113 66 107 Z" fill="#7FB7E8" stroke="none" />
        <path d="M44 78 C44 72 52 70 54 75 C58 70 66 72 66 78 C66 86 54 92 54 92 C54 92 44 86 44 78 Z" fill="#E85D5D" stroke="none" />
        <path d="M146 84 C146 79 152 77 154 81 C157 77 164 79 164 84 C164 90 154 96 154 96 C154 96 146 90 146 84 Z" fill="#E85D5D" stroke="none" />
        <ellipse cx="54" cy="116" rx="10" ry="6" fill="#E4BFA6" stroke="none" opacity="0.55" />
        <ellipse cx="146" cy="116" rx="10" ry="6" fill="#E4BFA6" stroke="none" opacity="0.55" />
      `),
    },
    {
      id: "surprised",
      label: "惊喜的",
      face: makeFace(`
        <path d="M58 62 Q71 48 84 60" />
        <path d="M142 62 Q129 48 116 60" />
        <circle cx="73" cy="92" r="12" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="92" r="12" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="73" cy="92" r="3" fill="#343526" stroke="none" />
        <circle cx="127" cy="92" r="3" fill="#343526" stroke="none" />
        <ellipse cx="100" cy="136" rx="10" ry="14" fill="#343526" stroke="none" />
        <path d="M148 46 V66" fill="none" stroke="#343526" stroke-width="5" stroke-linecap="round" />
        <circle cx="148" cy="74" r="3" fill="#343526" stroke="none" />
      `),
    },
    {
      id: "delighted",
      label: "欣喜的",
      face: makeFace(`
        <path d="M58 92 Q73 78 88 92" />
        <path d="M112 92 Q127 78 142 92" />
        <path d="M60 116 Q100 162 140 116 Q100 138 60 116 Z" fill="#343526" stroke="none" />
        <path d="M76 124 Q100 118 124 124" fill="none" stroke="#fffdf8" stroke-width="4" stroke-linecap="round" />
        <ellipse cx="100" cy="146" rx="10" ry="5" fill="#E88A8A" stroke="none" />
        <ellipse cx="54" cy="120" rx="12" ry="8" fill="#E4BFA6" stroke="none" opacity="0.75" />
        <ellipse cx="146" cy="120" rx="12" ry="8" fill="#E4BFA6" stroke="none" opacity="0.75" />
        <circle cx="40" cy="66" r="3" fill="#E85D5D" stroke="none" />
        <circle cx="160" cy="72" r="3" fill="#7FB7E8" stroke="none" />
        <circle cx="52" cy="48" r="2.5" fill="#F2D77C" stroke="none" />
        <circle cx="146" cy="52" r="2.5" fill="#7FC97F" stroke="none" />
        <circle cx="164" cy="104" r="2.5" fill="#F2D77C" stroke="none" />
        <circle cx="36" cy="104" r="2.5" fill="#7FC97F" stroke="none" />
      `),
    },
    {
      id: "peaceful",
      label: "安宁的",
      face: makeFace(`
        <path d="M62 80 H86" />
        <path d="M114 80 H138" />
        <path d="M58 96 Q73 86 88 96" />
        <path d="M112 96 Q127 86 142 96" />
        <path d="M56 92 l-5 -4 M144 92 l5 -4" fill="none" stroke="#343526" stroke-width="2.5" stroke-linecap="round" />
        <path d="M78 128 Q100 140 122 128" />
        <path d="M132 54 Q144 44 156 54 Q144 66 132 54 Z" fill="#7FC97F" stroke="none" />
        <path d="M132 54 Q142 54 150 60" fill="none" stroke="#343526" stroke-width="2" stroke-linecap="round" />
        <path d="M150 148 q0 -10 8 -12 q2 8 -8 12 Z" fill="#7FC97F" stroke="none" />
      `),
    },
    {
      id: "confident",
      label: "自信的",
      face: makeFace(`
        <path d="M58 74 Q71 70 84 74" />
        <path d="M116 64 Q129 56 142 66" />
        <path d="M58 94 Q73 84 88 94" />
        <path d="M56 90 l-4 -4 M58 98 l-5 4" fill="none" stroke="#343526" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="127" cy="94" r="7" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="93" r="3" fill="#343526" stroke="none" />
        <path d="M74 130 Q104 138 130 122" />
        <path d="M50 56 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#F2D77C" stroke="none" />
      `),
    },
    {
      id: "worried",
      label: "担忧的",
      face: makeFace(`
        <path d="M58 78 Q72 68 85 70" />
        <path d="M142 78 Q128 68 115 70" />
        <circle cx="73" cy="96" r="7" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="96" r="7" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="76" cy="96" r="2.5" fill="#343526" stroke="none" />
        <circle cx="130" cy="96" r="2.5" fill="#343526" stroke="none" />
        <path d="M84 134 Q100 126 116 134" />
        <path d="M154 76 C150 84 150 90 154 92 C158 90 158 84 154 76 Z" fill="#7FB7E8" stroke="none" />
      `),
    },
    {
      id: "lonely",
      label: "孤独的",
      face: makeFace(`
        <path d="M60 76 Q73 66 86 74" />
        <path d="M140 76 Q127 66 114 74" />
        <circle cx="73" cy="96" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="96" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="73" cy="100" r="2.5" fill="#343526" stroke="none" />
        <circle cx="127" cy="100" r="2.5" fill="#343526" stroke="none" />
        <path d="M84 134 H116" />
        <rect x="24" y="44" width="30" height="16" rx="8" fill="none" stroke="#8C877A" stroke-width="3" stroke-dasharray="5 4" />
        <path d="M34 60 l6 8 v-8" fill="none" stroke="#8C877A" stroke-width="3" stroke-linejoin="round" />
      `),
    },
    {
      id: "disappointed",
      label: "失望的",
      face: makeFace(`
        <path d="M58 76 Q72 66 85 72" />
        <path d="M142 76 Q128 66 115 72" />
        <path d="M60 96 Q73 106 86 96" />
        <path d="M114 96 Q127 106 140 96" />
        <path d="M78 136 Q100 124 122 136" />
        <path d="M124 132 q10 2 14 10" fill="none" stroke="#343526" stroke-width="3" stroke-linecap="round" />
        <path d="M140 62 C140 56 148 54 150 59 C154 54 162 56 162 62 C162 70 150 78 150 78 C150 78 140 70 140 62 Z" fill="none" stroke="#343526" stroke-width="3" />
        <path d="M150 64 L146 70 L152 73 L148 77" fill="none" stroke="#343526" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      `),
    },
    {
      id: "frustrated",
      label: "受挫的",
      face: makeFace(`
        <path d="M56 70 L86 84" />
        <path d="M144 70 L114 84" />
        <path d="M60 94 Q73 100 86 94" />
        <path d="M114 94 Q127 100 140 94" />
        <path d="M78 128 L86 135 L94 128 L102 135 L110 128 L118 135 L126 128" />
        <path d="M92 62 q6 -4 12 0 M96 68 q6 -4 12 0" fill="none" stroke="#343526" stroke-width="3" stroke-linecap="round" />
        <circle cx="144" cy="50" r="10" fill="none" stroke="#E85D5D" stroke-width="3" />
        <path d="M137 43 L151 57" fill="none" stroke="#E85D5D" stroke-width="3" stroke-linecap="round" />
      `),
    },
    {
      id: "guilty",
      label: "内疚的",
      face: makeFace(`
        <path d="M60 40 q-8 0 -8 8 q0 8 8 8 h24 q8 0 8 -8 q0 -8 -8 -8 q-2 -6 -10 -6 q-8 0 -10 6 Z" fill="#AEB4B8" stroke="none" />
        <path d="M58 78 Q72 66 85 72" />
        <path d="M142 78 Q128 66 115 72" />
        <circle cx="73" cy="94" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="94" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="70" cy="97" r="2.5" fill="#343526" stroke="none" />
        <circle cx="124" cy="97" r="2.5" fill="#343526" stroke="none" />
        <path d="M84 132 q5 4 10 0 t10 0" />
        <ellipse cx="54" cy="118" rx="12" ry="8" fill="#E4BFA6" stroke="none" opacity="0.8" />
        <ellipse cx="146" cy="118" rx="12" ry="8" fill="#E4BFA6" stroke="none" opacity="0.8" />
        <path d="M150 80 C146 88 146 94 150 96 C154 94 154 88 150 80 Z" fill="#7FB7E8" stroke="none" />
      `),
    },
    {
      id: "terrified",
      label: "恐惧的",
      face: makeFace(`
        <circle cx="100" cy="100" r="72" fill="#BBDDF2" stroke="none" opacity="0.22" />
        <path d="M56 66 L86 78" />
        <path d="M144 66 L114 78" />
        <circle cx="73" cy="92" r="12" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="92" r="12" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="73" cy="88" r="2.5" fill="#343526" stroke="none" />
        <circle cx="127" cy="88" r="2.5" fill="#343526" stroke="none" />
        <ellipse cx="100" cy="140" rx="14" ry="19" fill="#343526" stroke="none" />
        <path d="M88 128 Q100 124 112 128" fill="none" stroke="#fffdf8" stroke-width="4" stroke-linecap="round" />
        <path d="M70 16 V6 M100 12 V2 M130 16 V6" fill="none" stroke="#343526" stroke-width="4" stroke-linecap="round" />
        <path d="M34 90 h-8 M34 102 h-10 M34 114 h-8 M166 90 h8 M166 102 h10 M166 114 h8" fill="none" stroke="#343526" stroke-width="3" stroke-linecap="round" />
      `),
    },
    {
      id: "anxious",
      label: "焦虑的",
      face: makeFace(`
        <path d="M58 74 Q72 64 85 70" />
        <path d="M142 74 Q128 64 115 70" />
        <circle cx="73" cy="94" r="9" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="94" r="9" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="78" cy="94" r="2.5" fill="#343526" stroke="none" />
        <circle cx="132" cy="94" r="2.5" fill="#343526" stroke="none" />
        <path d="M70 134 q7.5 -9 15 0 t15 0 t15 0 t15 0" />
        <path d="M44 76 C40 84 40 90 44 92 C48 90 48 84 44 76 Z" fill="#7FB7E8" stroke="none" />
        <path d="M156 72 C152 80 152 86 156 88 C160 86 160 80 156 72 Z" fill="#7FB7E8" stroke="none" />
        <path d="M150 58 C146 66 146 72 150 74 C154 72 154 66 150 58 Z" fill="#7FB7E8" stroke="none" />
        <path d="M60 44 q10 -12 20 0 t20 0 t20 0" fill="none" stroke="#343526" stroke-width="3" stroke-linecap="round" />
      `),
    },
    {
      id: "confused",
      label: "困惑的",
      face: makeFace(`
        <path d="M58 72 Q71 60 84 66" />
        <path d="M116 80 L142 86" />
        <circle cx="73" cy="94" r="5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="96" r="9" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="71" cy="92" r="2" fill="#343526" stroke="none" />
        <circle cx="130" cy="99" r="3" fill="#343526" stroke="none" />
        <path d="M72 132 q7 -7 14 0 t14 0 t14 0" />
        <path d="M154 42 q12 0 12 11 q0 11 -12 10 q-10 -1 -8 -9 q2 -7 9 -4 q5 2 1 7" fill="none" stroke="#343526" stroke-width="3.5" stroke-linecap="round" />
      `),
    },
    {
      id: "annoyed",
      label: "烦躁的",
      face: makeFace(`
        <path d="M58 74 Q71 66 84 72" />
        <path d="M116 72 L142 72" />
        <path d="M60 92 Q73 102 86 92 Z" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <path d="M114 92 Q127 102 140 92 Z" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="73" cy="98" r="2.5" fill="#343526" stroke="none" />
        <circle cx="127" cy="98" r="2.5" fill="#343526" stroke="none" />
        <path d="M80 132 H120" />
        <path d="M120 132 q6 2 9 7" fill="none" stroke="#343526" stroke-width="3" stroke-linecap="round" />
        <path d="M148 56 l10 -8 M152 64 l12 -4" fill="none" stroke="#343526" stroke-width="3" stroke-linecap="round" />
        <path d="M154 40 l6 6 -6 6 -6 -6 Z" fill="#E85D5D" stroke="none" opacity="0.8" />
      `),
    },
    {
      id: "furious",
      label: "暴怒的",
      face: makeFace(`
        <circle cx="100" cy="100" r="72" fill="#E85D5D" stroke="none" opacity="0.18" />
        <path d="M54 66 L88 86" />
        <path d="M146 66 L112 86" />
        <circle cx="73" cy="96" r="8" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="96" r="8" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="77" cy="98" r="2.5" fill="#343526" stroke="none" />
        <circle cx="123" cy="98" r="2.5" fill="#343526" stroke="none" />
        <path d="M68 95 l-4 -3 M132 95 l4 -3" fill="none" stroke="#E85D5D" stroke-width="1.5" />
        <path d="M64 120 Q100 114 136 120 Q130 154 100 156 Q70 154 64 120 Z" fill="#343526" stroke="none" />
        <path d="M70 122 H130" fill="none" stroke="#fffdf8" stroke-width="5" stroke-linecap="round" />
        <ellipse cx="100" cy="146" rx="10" ry="5" fill="#E88A8A" stroke="none" />
        <path d="M40 62 q-10 -4 -6 -14 q4 -8 -2 -14" fill="none" stroke="#343526" stroke-width="4" stroke-linecap="round" />
        <path d="M160 62 q10 -4 6 -14 q-4 -8 2 -14" fill="none" stroke="#343526" stroke-width="4" stroke-linecap="round" />
      `),
    },
    {
      id: "helpless",
      label: "无助的",
      face: makeFace(`
        <path d="M58 76 Q72 64 85 72" />
        <path d="M142 76 Q128 64 115 72" />
        <circle cx="73" cy="94" r="8" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="94" r="8" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="73" cy="95" r="3.5" fill="#343526" stroke="none" />
        <circle cx="127" cy="95" r="3.5" fill="#343526" stroke="none" />
        <circle cx="75" cy="91" r="1.4" fill="#fffdf8" stroke="none" />
        <circle cx="129" cy="91" r="1.4" fill="#fffdf8" stroke="none" />
        <path d="M84 132 q5 5 10 0 t10 0" />
        <path d="M64 104 q-9 2 -12 10" fill="none" stroke="#7FB7E8" stroke-width="3" stroke-linecap="round" />
        <path d="M136 104 q9 2 12 10" fill="none" stroke="#7FB7E8" stroke-width="3" stroke-linecap="round" />
        <path d="M50 136 Q42 136 36 142" fill="none" stroke="#343526" stroke-width="4" stroke-linecap="round" />
        <path d="M150 136 Q158 136 164 142" fill="none" stroke="#343526" stroke-width="4" stroke-linecap="round" />
        <path d="M30 146 q-2 -10 8 -10 q8 0 8 8 q0 8 -8 8 q-6 0 -8 -6 Z" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <path d="M170 146 q2 -10 -8 -10 q-8 0 -8 8 q0 8 8 8 q6 0 8 -6 Z" fill="#fffdf8" stroke="#343526" stroke-width="3" />
      `),
    },
    {
      id: "curious",
      label: "好奇的",
      face: makeFace(`
        <path d="M58 74 Q71 68 84 74" />
        <path d="M116 62 Q129 52 142 62" />
        <circle cx="73" cy="94" r="9" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="94" r="9" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="78" cy="90" r="3" fill="#343526" stroke="none" />
        <circle cx="132" cy="90" r="3" fill="#343526" stroke="none" />
        <ellipse cx="100" cy="132" rx="7" ry="9" fill="#343526" stroke="none" />
        <path d="M148 48 q10 -12 20 0 q0 10 -10 12 v5" fill="none" stroke="#343526" stroke-width="3.5" stroke-linecap="round" />
        <circle cx="158" cy="72" r="2.5" fill="#343526" stroke="none" />
      `),
    },
    {
      id: "thoughtful",
      label: "若有所思的",
      face: makeFace(`
        <path d="M58 74 Q71 66 84 72" />
        <path d="M116 70 Q129 64 142 70" />
        <circle cx="73" cy="94" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="94" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="76" cy="90" r="2.5" fill="#343526" stroke="none" />
        <circle cx="130" cy="90" r="2.5" fill="#343526" stroke="none" />
        <path d="M84 130 H116" />
        <circle cx="146" cy="58" r="4" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="158" cy="48" r="6" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="174" cy="34" r="8" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <path d="M68 128 q-6 2 -8 8" fill="none" stroke="#343526" stroke-width="3" stroke-linecap="round" />
      `),
    },
    {
      id: "hesitant",
      label: "犹豫的",
      face: makeFace(`
        <path d="M58 76 Q71 68 84 72" />
        <path d="M118 70 Q130 66 142 74" />
        <circle cx="73" cy="94" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="127" cy="94" r="6.5" fill="#fffdf8" stroke="#343526" stroke-width="3" />
        <circle cx="70" cy="95" r="2.5" fill="#343526" stroke="none" />
        <circle cx="124" cy="95" r="2.5" fill="#343526" stroke="none" />
        <path d="M82 132 q6 -5 12 0 t12 0" />
        <circle cx="142" cy="64" r="3" fill="#343526" stroke="none" />
        <circle cx="152" cy="64" r="3" fill="#343526" stroke="none" />
        <circle cx="162" cy="64" r="3" fill="#343526" stroke="none" />
        <path d="M152 82 C148 90 148 96 152 98 C156 96 156 90 152 82 Z" fill="#7FB7E8" stroke="none" />
      `),
    },
  ];

  const EMOTIONS = [
    { id: "excited", label: "兴奋的", image: "assets/emotion-excited.png" },
    { id: "happy", label: "开心的", image: "assets/emotion-happy.png" },
    { id: "calm", label: "平静的", image: "assets/emotion-calm.png" },
    { id: "proud", label: "自豪的", image: "assets/emotion-proud.png" },
    { id: "nervous", label: "紧张的", image: "assets/emotion-nervous.png" },
    { id: "worried", label: "担心的", image: "assets/emotion-worried.png" },
    { id: "lonely", label: "孤单的", image: "assets/emotion-lonely.png" },
    { id: "disappointed", label: "失望的", image: "assets/emotion-disappointed.png" },
    { id: "angry", label: "生气的", image: "assets/emotion-angry.png" },
    { id: "sad", label: "难过的", image: "assets/emotion-sad.png" },
    { id: "afraid", label: "害怕的", image: "assets/emotion-afraid.png" },
    { id: "confused", label: "困惑的", image: "assets/emotion-confused.png" },
  ];


  const COGNITIVE_COLORS = [
    { id: "red", name: "红色", hex: "#E85D5D" },
    { id: "blue", name: "蓝色", hex: "#5D7FE8" },
    { id: "yellow", name: "黄色", hex: "#F2D77C" },
    { id: "green", name: "绿色", hex: "#7FC97F" },
    { id: "orange", name: "橙色", hex: "#F4A261" },
    { id: "purple", name: "紫色", hex: "#B388EB" },
  ];

  const STROKE = "#343526";

  const COGNITIVE_ITEMS = [
    {
      id: "wash-basin",
      name: "洗手台",
      images: {
        blue: "assets/wash-basin-blue.png",
        green: "assets/wash-basin-green.png",
        yellow: "assets/wash-basin-yellow.png",
      },
      colors: ["blue", "green", "yellow"],
      render: (hex) => `
        <path d="M100 92 C147.5 92 186 110.8 186 134 C186 157.2 147.5 176 100 176 C52.5 176 14 157.2 14 134 C14 110.8 52.5 92 100 92 Z M100 102 C142 102 176 116.3 176 134 C176 151.7 142 166 100 166 C58 166 24 151.7 24 134 C24 116.3 58 102 100 102 Z" fill="${hex}" fill-rule="evenodd" stroke="${STROKE}" stroke-width="2.4" />
        <path d="M46 128 q13.5 -9 27 0 t27 0 t27 0 t27 0" fill="none" stroke="#DDEEF5" stroke-width="6" stroke-linecap="round" />
        <rect x="91.5" y="52" width="9" height="46" rx="4.5" fill="${hex}" stroke="${STROKE}" stroke-width="2.1" />
        <rect x="104.5" y="52" width="9" height="46" rx="4.5" fill="${hex}" stroke="${STROKE}" stroke-width="2.1" />
        <path d="M88 54 v64 M97 54 v70 M106 54 v64" fill="none" stroke="#DDEEF5" stroke-width="6" stroke-linecap="round" />
        <circle cx="70" cy="84" r="12" fill="${hex}" stroke="${STROKE}" stroke-width="2.1" />
        <circle cx="70" cy="84" r="4.5" fill="#FFFCF6" />
        <circle cx="130" cy="84" r="12" fill="${hex}" stroke="${STROKE}" stroke-width="2.1" />
        <circle cx="130" cy="84" r="4.5" fill="#FFFCF6" />
        <rect x="66" y="20" width="46" height="42" rx="20" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
      `,
    },
    {
      id: "faucet",
      name: "水龙头",
      images: {
        red: "assets/faucet-red.png",
        blue: "assets/faucet-blue.png",
        green: "assets/faucet-green.png",
      },
      colors: ["red", "blue", "green"],
      render: (hex) => `
        <rect x="102" y="176" width="76" height="16" rx="6" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="124" y="84" width="36" height="94" rx="8" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <path d="M142 88 V52 Q142 30 120 30 H84 Q64 30 64 52 V66" fill="none" stroke="${STROKE}" stroke-width="14.4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M142 88 V52 Q142 30 120 30 H84 Q64 30 64 52 V66" fill="none" stroke="${hex}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="54" y="64" width="20" height="12" rx="5" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="92" y="104" width="40" height="14" rx="7" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <circle cx="92" cy="111" r="11" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <path d="M64 84 v8" stroke="#67B7E8" stroke-width="5" stroke-linecap="round" />
      `,
    },
    {
      id: "hand-soap",
      name: "洗手液",
      colors: ["red", "green", "purple"],
      render: (hex) => `
        <rect x="70" y="84" width="60" height="76" rx="16" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="88" y="64" width="24" height="26" rx="4" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <path d="M112 68 h24 v12 h-20" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M84 108 h32" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="5" stroke-linecap="round" />
      `,
    },
    {
      id: "soap-bar",
      name: "香皂",
      colors: ["red", "blue", "yellow", "green"],
      render: (hex) => `
        <rect x="48" y="78" width="104" height="60" rx="30" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <path d="M78 96 q22 -8 44 0" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="5" stroke-linecap="round" />
      `,
    },
    {
      id: "mirror",
      name: "镜子",
      colors: ["blue", "green", "yellow"],
      render: (hex) => `
        <ellipse cx="100" cy="90" rx="46" ry="54" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <ellipse cx="100" cy="90" rx="34" ry="42" fill="#DDEEF5" stroke="${STROKE}" stroke-width="1.8" />
        <path d="M84 76 q10 -10 22 -6" fill="none" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="4" stroke-linecap="round" />
        <path d="M100 144 v14 M84 160 h32" fill="none" stroke="${STROKE}" stroke-width="3.6" stroke-linecap="round" />
      `,
    },
    {
      id: "toothbrush",
      name: "牙刷",
      images: {
        red: "assets/toothbrush-red.png",
        blue: "assets/toothbrush-blue.png",
        yellow: "assets/toothbrush-yellow.png",
        green: "assets/toothbrush-green.png",
      },
      colors: ["red", "blue", "yellow", "green"],
      render: (hex) => `
        <g transform="rotate(-12 100 100)">
          <rect x="34" y="108" width="104" height="18" rx="9" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
          <rect x="130" y="92" width="44" height="34" rx="14" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
          <path d="M140 100 v18 M148.5 98 v20 M157 98 v20 M165.5 100 v18" stroke="#FFFFFF" stroke-opacity="0.9" stroke-width="4" stroke-linecap="round" />
          <path d="M48 117 h18 M72 117 h18" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="4" stroke-linecap="round" />
        </g>
      `,
    },
    {
      id: "tooth-cup",
      name: "牙杯",
      colors: ["red", "yellow", "purple"],
      render: (hex) => `
        <path d="M64 78 h72 l-9 72 a8 8 0 0 1 -8 7 h-38 a8 8 0 0 1 -8 -7 z" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round" />
        <ellipse cx="100" cy="78" rx="36" ry="9" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
      `,
    },
    {
      id: "towel",
      name: "毛巾",
      colors: ["red", "blue", "green", "orange"],
      render: (hex) => `
        <rect x="22" y="10" width="136" height="186" rx="8" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="158" y="10" width="28" height="174" rx="12" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="24" y="140" width="132" height="8" fill="#FFFFFF" fill-opacity="0.55" />
        <rect x="24" y="162" width="132" height="10" fill="#FFFFFF" fill-opacity="0.38" />
        <path d="M170 26 v146" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="4" stroke-linecap="round" />
        <rect x="4" y="8" width="192" height="14" rx="7" fill="#C9BFA5" stroke="${STROKE}" stroke-width="2.4" />
      `,
    },
    {
      id: "toothpaste",
      name: "牙膏",
      colors: ["blue", "green", "orange"],
      render: (hex) => `
        <rect x="47" y="4" width="106" height="23" rx="6" fill="#fffdf8" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="51" y="10" width="98" height="7" rx="3.5" fill="${hex}" />
        <path d="M49 27 H151 L140 150 H60 Z" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M55 31 H68 L72 146 H61 Z" fill="${STROKE}" fill-opacity="0.1" />
        <path d="M83.6 46.9 Q95.8 44.8 99.2 51.6 L107 46.9 L113.3 46.9 L123.4 53.9 Q126.6 57.8 125 66.4 L117.2 77.3 L117.2 83.6 L120.3 89.8 L120.3 97.7 Q118.4 105 107 103.1 L99.2 93.8 L96.9 101.6 Q94.2 103.9 86.7 103.1 L81.3 97.7 L81.3 83.6 L71.9 69.5 L71.9 58.6 L80.5 48.4 Z" fill="#fffdf8" stroke="${STROKE}" stroke-width="2.1" stroke-linejoin="round" />
        <path d="M109 82 Q103 88 104 96 Q105 101 111 101" fill="none" stroke="${STROKE}" stroke-opacity="0.35" stroke-width="1.8" stroke-linecap="round" />
        <rect x="72" y="116" width="56" height="7" rx="3.5" fill="#FFFFFF" fill-opacity="0.8" />
        <rect x="76" y="128" width="48" height="7" rx="3.5" fill="#FFFFFF" fill-opacity="0.65" />
        <rect x="60" y="150" width="80" height="9" rx="4" fill="${STROKE}" />
        <rect x="66" y="159" width="68" height="13" rx="4" fill="#fffdf8" stroke="${STROKE}" stroke-width="2.1" />
        <rect x="67" y="172" width="66" height="6" rx="3" fill="${STROKE}" />
        <rect x="72" y="178" width="56" height="14" rx="7" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
      `,
    },
    {
      id: "bed",
      name: "床",
      colors: ["red", "blue", "green"],
      render: (hex) => `
        <rect x="38" y="80" width="18" height="66" rx="5" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="40" y="104" width="120" height="40" rx="8" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="60" y="90" width="36" height="18" rx="6" fill="#FFFFFF" stroke="${STROKE}" stroke-width="2.4" />
        <path d="M96 104 v40" stroke="${STROKE}" stroke-width="1.8" />
        <rect x="46" y="144" width="12" height="16" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="142" y="144" width="12" height="16" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
      `,
    },
    {
      id: "table",
      name: "桌子",
      colors: ["yellow", "green", "orange"],
      render: (hex) => `
        <rect x="40" y="86" width="120" height="16" rx="5" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="52" y="102" width="12" height="58" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="136" y="102" width="12" height="58" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="96" y="102" width="12" height="50" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
      `,
    },
    {
      id: "chair",
      name: "椅子",
      colors: ["blue", "yellow", "green"],
      render: (hex) => `
        <rect x="64" y="44" width="18" height="78" rx="5" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="64" y="104" width="70" height="16" rx="5" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="68" y="120" width="13" height="42" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="120" y="120" width="13" height="42" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
      `,
    },
    {
      id: "clothes",
      name: "衣服",
      colors: ["red", "blue", "yellow"],
      render: (hex) => `
        <path d="M72 58 l20 -12 q8 12 16 0 l20 12 22 24 -20 16 -10 -12 v62 H80 V86 l-10 12 -20 -16 Z" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M92 46 q8 22 16 0" fill="none" stroke="${STROKE}" stroke-width="2.4" />
        <path d="M100 72 v58" fill="none" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="3" stroke-linecap="round" />
      `,
    },
    {
      id: "toy-box",
      name: "玩具收纳盒",
      colors: ["green", "blue", "yellow"],
      render: (hex) => `
        <rect x="58" y="98" width="84" height="12" rx="4" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="48" y="108" width="104" height="46" rx="6" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="68" y="70" width="30" height="28" rx="5" fill="#E85D5D" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="104" y="64" width="30" height="34" rx="5" fill="#5D7FE8" stroke="${STROKE}" stroke-width="2.4" />
        <path d="M138 50 q13 13 0 26 q-13 -13 0 -26 Z" fill="#F2D77C" stroke="${STROKE}" stroke-width="2.1" stroke-linejoin="round" />
        <path d="M66 124 h68" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="4" stroke-linecap="round" />
      `,
    },
    {
      id: "tv",
      name: "电视",
      colors: ["red", "blue", "purple"],
      render: (hex) => `
        <path d="M100 54 L76 26 M100 54 L124 26" fill="none" stroke="${STROKE}" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="76" cy="26" r="4" fill="${STROKE}" />
        <circle cx="124" cy="26" r="4" fill="${STROKE}" />
        <rect x="36" y="54" width="128" height="86" rx="10" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="46" y="64" width="108" height="56" rx="4" fill="#DDEEF5" stroke="${STROKE}" stroke-width="1.8" />
        <circle cx="54" cy="130" r="3" fill="${STROKE}" />
        <circle cx="66" cy="130" r="3" fill="${STROKE}" />
        <rect x="84" y="140" width="32" height="10" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="62" y="150" width="76" height="8" rx="4" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
      `,
    },
    {
      id: "door",
      name: "门",
      colors: ["red", "blue", "green", "orange"],
      render: (hex) => `
        <rect x="58" y="42" width="84" height="118" rx="6" fill="${hex}" stroke="${STROKE}" stroke-width="2.4" />
        <rect x="70" y="56" width="60" height="40" rx="4" fill="none" stroke="${STROKE}" stroke-width="1.8" />
        <rect x="70" y="106" width="60" height="40" rx="4" fill="none" stroke="${STROKE}" stroke-width="1.8" />
        <circle cx="128" cy="104" r="5" fill="${STROKE}" />
      `,
    },
  ];

  let objectImageConfig = {};

  const makeObject = (itemId, colorId) => {
    const item = COGNITIVE_ITEMS.find((i) => i.id === itemId);
    if (!item) {
      return "";
    }

    const override = getObjectImageOverride(itemId, colorId);
    if (override) {
      return `<img src="${override}" alt="" class="object-image" loading="eager" decoding="async" />`;
    }

    if (item.images) {
      const fallbackId = item.colors && item.colors[0];
      const src = item.images[colorId] || item.images[fallbackId];
      if (src) {
        return `<img src="${src}" alt="" class="object-image" loading="eager" decoding="async" />`;
      }
    }

    const color = COGNITIVE_COLORS.find((c) => c.id === colorId) || COGNITIVE_COLORS[0];

    return `
      <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <g>${item.render(color.hex)}</g>
      </svg>
    `;
  };



  const SCENE_COLORS = {
    green: "#b9d878",
    soft: "#eff7dc",
    paper: "#fffdf8",
    ink: "#343526",
    blue: "#9dc8e8",
    yellow: "#f2d77c",
    coral: "#e85d5d",
    purple: "#b388eb",
  };

  const SCENES = {
    cup: `
      <path d="M62 70 h70 l-8 74 a12 12 0 0 1 -12 10 H82 a12 12 0 0 1 -12 -10 Z" fill="${SCENE_COLORS.blue}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M132 88 q26 4 20 26 q-4 14 -24 12" fill="none" stroke="${SCENE_COLORS.ink}" stroke-width="5" />
      <path d="M88 66 q12 -18 24 0" fill="none" stroke="${SCENE_COLORS.coral}" stroke-width="4" stroke-linecap="round" />
    `,
    blocks: `
      <rect x="48" y="116" width="46" height="42" rx="6" fill="${SCENE_COLORS.coral}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <rect x="104" y="116" width="46" height="42" rx="6" fill="${SCENE_COLORS.blue}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <rect x="76" y="70" width="46" height="42" rx="6" fill="${SCENE_COLORS.yellow}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
    `,
    sound: `
      <path d="M52 96 h22 l28 -24 v56 l-28 -24 H52 Z" fill="${SCENE_COLORS.yellow}" stroke="${SCENE_COLORS.ink}" stroke-width="4" stroke-linejoin="round" />
      <path d="M120 78 q18 18 0 36 M136 64 q30 30 0 60" fill="none" stroke="${SCENE_COLORS.coral}" stroke-width="5" stroke-linecap="round" />
    `,
    rest: `
      <path d="M52 126 q8 -44 44 -44 h38 q22 0 22 22 v34 H52 Z" fill="${SCENE_COLORS.blue}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <circle cx="94" cy="82" r="20" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M74 76 q20 -18 40 0" fill="none" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M146 44 q8 -10 16 0 q8 -10 16 0" fill="none" stroke="${SCENE_COLORS.purple}" stroke-width="4" stroke-linecap="round" />
    `,
    gift: `
      <rect x="52" y="88" width="96" height="68" rx="8" fill="${SCENE_COLORS.coral}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <rect x="46" y="76" width="108" height="22" rx="6" fill="${SCENE_COLORS.yellow}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M100 76 V156 M100 76 q-28 -24 -34 -4 q18 14 34 4 M100 76 q28 -24 34 -4 q-18 14 -34 4" fill="none" stroke="${SCENE_COLORS.paper}" stroke-width="5" stroke-linecap="round" />
    `,
    ask: `
      <path d="M48 60 h104 a12 12 0 0 1 12 12 v64 a12 12 0 0 1 -12 12 H84 l-28 22 v-22 h-8 a12 12 0 0 1 -12 -12 V72 a12 12 0 0 1 12 -12 Z" fill="${SCENE_COLORS.green}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M82 102 q8 -14 18 -4 q8 8 0 18 q-6 6 -6 14" fill="none" stroke="${SCENE_COLORS.ink}" stroke-width="5" stroke-linecap="round" />
      <circle cx="98" cy="144" r="4" fill="${SCENE_COLORS.ink}" />
    `,
    friends: `
      <circle cx="64" cy="78" r="20" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <circle cx="136" cy="78" r="20" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <circle cx="100" cy="58" r="18" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M30 152 a34 34 0 0 1 68 0 M102 152 a34 34 0 0 1 68 0" fill="${SCENE_COLORS.green}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
    `,
    join: `
      <circle cx="70" cy="74" r="18" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <circle cx="140" cy="88" r="16" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <rect x="54" y="112" width="72" height="40" rx="8" fill="${SCENE_COLORS.blue}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M126 126 h26 M140 112 v28" stroke="${SCENE_COLORS.coral}" stroke-width="6" stroke-linecap="round" />
    `,
    space: `
      <circle cx="62" cy="92" r="20" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <circle cx="146" cy="92" r="20" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M86 92 h28" stroke="${SCENE_COLORS.coral}" stroke-width="5" stroke-linecap="round" />
      <path d="M108 82 l8 10 -8 10" fill="none" stroke="${SCENE_COLORS.coral}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    `,
    thanks: `
      <path d="M122 62 C122 52 136 50 138 60 C142 50 158 54 154 68 C150 82 138 90 138 90 C138 90 122 78 122 62 Z" fill="${SCENE_COLORS.coral}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M46 142 l14 -38 h56 l14 38 z" fill="${SCENE_COLORS.green}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <circle cx="74" cy="82" r="18" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
    `,
    listening: `
      <circle cx="100" cy="72" r="22" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M60 154 a40 40 0 0 1 80 0" fill="${SCENE_COLORS.blue}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M42 84 q14 -14 28 0 M130 84 q14 -14 28 0" fill="none" stroke="${SCENE_COLORS.purple}" stroke-width="5" stroke-linecap="round" />
    `,
    turn: `
      <circle cx="100" cy="100" r="62" fill="none" stroke="${SCENE_COLORS.ink}" stroke-width="6" stroke-dasharray="18 12" />
      <path d="M136 62 l10 22 -24 2" fill="none" stroke="${SCENE_COLORS.coral}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="100" cy="100" r="22" fill="${SCENE_COLORS.green}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
    `,
    soap: `
      <rect x="64" y="78" width="72" height="76" rx="12" fill="${SCENE_COLORS.blue}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <rect x="84" y="56" width="32" height="24" rx="6" fill="${SCENE_COLORS.blue}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <circle cx="100" cy="118" r="14" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M118 64 q30 4 20 28" fill="none" stroke="${SCENE_COLORS.coral}" stroke-width="5" stroke-linecap="round" />
    `,
    towel: `
      <rect x="44" y="42" width="112" height="116" rx="14" fill="${SCENE_COLORS.green}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M60 78 h80 M60 106 h80" stroke="${SCENE_COLORS.paper}" stroke-opacity="0.8" stroke-width="8" stroke-linecap="round" />
      <path d="M100 42 v-16" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <circle cx="100" cy="20" r="5" fill="${SCENE_COLORS.ink}" />
    `,
    paste: `
      <g transform="rotate(-18 100 100)">
        <rect x="42" y="88" width="116" height="24" rx="12" fill="${SCENE_COLORS.blue}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
        <rect x="142" y="82" width="24" height="36" rx="8" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
        <path d="M154 86 v28" stroke="${SCENE_COLORS.green}" stroke-width="6" stroke-linecap="round" />
      </g>
    `,
    rinse: `
      <path d="M62 74 h76 l-10 76 a10 10 0 0 1 -10 8 H82 a10 10 0 0 1 -10 -8 Z" fill="${SCENE_COLORS.blue}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M84 60 q16 -20 32 0" fill="none" stroke="${SCENE_COLORS.paper}" stroke-width="6" stroke-linecap="round" />
      <path d="M92 48 v-14 M108 48 v-14" stroke="${SCENE_COLORS.paper}" stroke-width="5" stroke-linecap="round" />
    `,
    clothes: `
      <path d="M72 58 l20 -12 q8 12 16 0 l20 12 22 24 -20 16 -10 -12 v62 H80 V86 l-10 12 -20 -16 Z" fill="${SCENE_COLORS.yellow}" stroke="${SCENE_COLORS.ink}" stroke-width="4" stroke-linejoin="round" />
      <path d="M92 46 q8 22 16 0" fill="none" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
    `,
    tidy: `
      <rect x="48" y="108" width="104" height="46" rx="6" fill="${SCENE_COLORS.green}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <rect x="68" y="76" width="30" height="32" rx="5" fill="${SCENE_COLORS.coral}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <rect x="104" y="68" width="30" height="40" rx="5" fill="${SCENE_COLORS.blue}" stroke="${SCENE_COLORS.ink}" stroke-width="4" />
      <path d="M138 52 q14 14 0 28 q-14 -14 0 -28 Z" fill="${SCENE_COLORS.yellow}" stroke="${SCENE_COLORS.ink}" stroke-width="3" />
    `,
  };

  const makeScene = (name) => `
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="82" fill="${SCENE_COLORS.soft}" />
      <rect x="26" y="26" width="148" height="148" rx="32" fill="${SCENE_COLORS.paper}" stroke="${SCENE_COLORS.ink}" stroke-width="3" />
      <g stroke-linecap="round" stroke-linejoin="round">${SCENES[name] || SCENES.ask}</g>
    </svg>
  `;

  const makeOptionSet = (correct, distractors) =>
    shuffle([
      { label: correct, correct: true },
      ...distractors.map((label) => ({ label, correct: false })),
    ]);

  const makeEmotionQuestion = (emotion) => {
    const distractors = shuffle(EMOTIONS.filter((entry) => entry.id !== emotion.id))
      .slice(0, 2)
      .map((entry) => entry.label);
    return {
      id: emotion.id,
      prompt: "这是什么表情？",
      display: `<img src="${emotion.image}" alt="" loading="eager" decoding="async" />`,
      displayLabel: `${emotion.label}的脸`,
      options: makeOptionSet(emotion.label, distractors),
      success: `对了，这是${emotion.label}。`,
    };
  };

  const makeCognitiveQuestion = (target) => {
    const item = COGNITIVE_ITEMS.find((entry) => entry.id === target.itemId);
    const correct = item ? item.name : target.itemName;
    const color = COGNITIVE_COLORS.find((entry) => entry.id === target.colorId);
    const distractors = shuffle(COGNITIVE_ITEMS.filter((entry) => entry.id !== target.itemId))
      .slice(0, 2)
      .map((entry) => entry.name);
    return {
      id: `${target.itemId}-${target.colorId}`,
      prompt: "这是什么物品？",
      display: makeObject(target.itemId, target.colorId),
      displayLabel: color ? `${color.name}${correct}` : correct,
      options: makeOptionSet(correct, distractors),
      success: `对了，这是${color ? color.name : ""}${correct}。`,
    };
  };

  const EXPRESSION_QUESTIONS = [
    {
      id: "expression-water",
      prompt: "你想喝水，可以说什么？",
      display: `<img src="assets/cupowater.jpg" alt="" loading="eager" decoding="async" />`,
      displayLabel: "一杯水",
      options: makeOptionSet("我想喝水，可以吗？", ["我不用水。", "这是红色。"]),
      success: "很好，这样说很清楚。",
    },
    {
      id: "expression-blocks",
      prompt: "你想玩积木，可以说什么？",
      display: `<img src="assets/colorblocks.webp" alt="" loading="eager" decoding="async" />`,
      displayLabel: "几块彩色积木",
      options: makeOptionSet("我可以玩积木吗？", ["积木不好。", "我要睡觉。"]),
      success: "很好，可以这样说。",
    },
    {
      id: "expression-sound",
      prompt: "声音太大了，可以说什么？",
      display: `<img src="assets/coverears.png" alt="" loading="eager" decoding="async" />`,
      displayLabel: "很大的声音",
      options: makeOptionSet("声音太大了，请小一点。", ["声音不见了。", "请大声一点。"]),
      success: "很好，你表达了感受。",
    },
    {
      id: "expression-rest",
      prompt: "你累了，可以说什么？",
      display: `<img src="assets/resting.webp" alt="" loading="eager" decoding="async" />`,
      displayLabel: "一个人在休息",
      options: makeOptionSet("我累了，想休息一下。", ["我不累。", "我想跑步。"]),
      success: "很好，你表达了需要。",
    },
    {
      id: "expression-gift",
      prompt: "你喜欢这个礼物，可以说什么？",
      display: `<img src="assets/gift.jpg" alt="" loading="eager" decoding="async" />`,
      displayLabel: "一份礼物",
      options: makeOptionSet("我很喜欢，谢谢你！", ["我不需要。", "这是什么颜色？"]),
      success: "很好，表达了喜欢和感谢。",
    },
    {
      id: "expression-repeat",
      prompt: "你没听懂，可以说什么？",
      display: `<img src="assets/askingforhelp.webp" alt="" loading="eager" decoding="async" />`,
      displayLabel: "一个问号",
      options: makeOptionSet("可以再说一遍吗？", ["我知道了。", "请走开。"]),
      success: "很好，你请求了帮助。",
    },
  ];

  const SOCIAL_QUESTIONS = [
    {
      id: "social-turn",
      prompt: "大家轮流说话。轮到你时怎么做？",
      display: `<img src="assets/grouptalking.webp" alt="" loading="eager" decoding="async" />`,
      displayLabel: "轮到你了",
      options: makeOptionSet("我来说，然后听别人说。", ["一直说，不让别人说。", "直接走开。"]),
      success: "很好，这叫轮流。",
    },
    {
      id: "social-join",
      prompt: "同学正在搭积木，你想加入。怎么说？",
      display: `<img src="assets/colorblocks.webp" alt="" loading="eager" decoding="async" />`,
      displayLabel: "同学正在玩积木",
      options: makeOptionSet("我可以一起玩吗？", ["把积木拿走。", "不要玩了。"]),
      success: "很好，你礼貌地加入了。",
    },
    {
      id: "social-space",
      prompt: "排队时有人站得很近。你会怎么做？",
      display: `<img src="assets/queuing.webp" alt="" loading="eager" decoding="async" />`,
      displayLabel: "两个人站得很近",
      options: makeOptionSet("后退一点，留出空间。", ["推他一下。", "紧贴着他。"]),
      success: "很好，你保持了个人空间。",
    },
    {
      id: "social-thanks",
      prompt: "朋友把玩具递给你。你会怎么做？",
      display: `<img src="assets/colorblocks.webp" alt="" loading="eager" decoding="async" />`,
      displayLabel: "朋友递来玩具",
      options: makeOptionSet("说谢谢，然后好好玩。", ["不看他，直接拿走。", "把玩具丢掉。"]),
      success: "很好，你有礼貌地接受了。",
    },
    {
      id: "social-listen",
      prompt: "别人正在说话。你会怎么做？",
      display: `<img src="assets/conversation.webp" alt="" loading="eager" decoding="async" />`,
      displayLabel: "一个人在说话",
      options: makeOptionSet("看着他，认真听。", ["大声说话。", "一直看别处。"]),
      success: "很好，这是认真倾听。",
    },
    {
      id: "social-friends",
      prompt: "大家一起做游戏。你会怎么做？",
      display: `<img src="assets/colorblocks.webp" alt="" loading="eager" decoding="async" />`,
      displayLabel: "几个小朋友在一起",
      options: makeOptionSet("和大家一起合作。", ["只让自己赢。", "不让别人参加。"]),
      success: "很好，合作让游戏更开心。",
    },
  ];

  const DAILY_QUESTIONS = [
    {
      id: "daily-wash-start",
      prompt: "洗手时，第一步做什么？",
      display: makeObject("wash-basin", "blue"),
      displayLabel: "蓝色洗手台",
      options: makeOptionSet("打开水龙头", ["擦干手", "关灯"]),
      success: "对了，先打开水龙头。",
    },
    {
      id: "daily-wash-end",
      prompt: "洗完手后，下一步做什么？",
      display: makeObject("towel", "green"),
      displayLabel: "一条绿色毛巾",
      options: makeOptionSet("用毛巾擦干手", ["把手放进口里", "直接跑开"]),
      success: "对了，要把手擦干。",
    },
    {
      id: "daily-brush-start",
      prompt: "刷牙前要做什么？",
      display: makeObject("toothpaste", "blue"),
      displayLabel: "一支蓝色牙膏",
      options: makeOptionSet("挤出牙膏", ["穿上鞋", "打开电视"]),
      success: "对了，先挤出牙膏。",
    },
    {
      id: "daily-brush-end",
      prompt: "刷牙后要做什么？",
      display: makeObject("tooth-cup", "red"),
      displayLabel: "一个红色牙杯",
      options: makeOptionSet("漱口并擦嘴", ["把牙膏吃掉", "马上睡觉"]),
      success: "对了，要漱口并擦嘴。",
    },
    {
      id: "daily-dress",
      prompt: "早上起床后，先做什么？",
      display: makeObject("clothes", "yellow"),
      displayLabel: "一件黄色衣服",
      options: makeOptionSet("穿衣服", ["整理玩具", "刷牙"]),
      success: "很好，先穿好衣服。",
    },
    {
      id: "daily-tidy",
      prompt: "玩完玩具后，应该做什么？",
      display: makeObject("toy-box", "green"),
      displayLabel: "玩具和绿色收纳盒",
      options: makeOptionSet("把玩具放回原处", ["把玩具丢在地上", "藏起来"]),
      success: "对了，玩完要整理好。",
    },
  ];

  function collectTrainingImageSources() {
    const srcs = [];
    EMOTIONS.forEach((item) => { if (item && item.image) srcs.push(item.image); });
    COGNITIVE_ITEMS.forEach((item) => {
      if (item && item.images) {
        Object.values(item.images).forEach((src) => { if (src) srcs.push(src); });
      }
    });
    const questionGroups = [EXPRESSION_QUESTIONS, SOCIAL_QUESTIONS, DAILY_QUESTIONS];
    questionGroups.forEach((group) => {
      (group || []).forEach((q) => {
        if (!q || typeof q.display !== "string") {
          return;
        }
        const match = q.display.match(/src="([^"]+)"/);
        if (match && match[1]) {
          srcs.push(match[1]);
        }
      });
    });
    return Array.from(new Set(srcs));
  }

  const preloadedImages = new Map();

  function preloadTrainingImages() {
    collectTrainingImageSources().forEach((src) => {
      if (!src || preloadedImages.has(src)) {
        return;
      }
      const image = new Image();
      image.decoding = "async";
      image.src = src;
      preloadedImages.set(src, image);
      if (typeof image.decode === "function") {
        image.decode().catch(() => {});
      }
    });
  }

  preloadTrainingImages();

  const TRAININGS = {
    emotion: {
      name: "情绪识别",
      build: () => shuffle([...EMOTIONS]).slice(0, 6).map(makeEmotionQuestion),
    },
    expression: {
      name: "自我表达",
      build: () => shuffle([...EXPRESSION_QUESTIONS]),
    },
    cognitive: {
      name: "基础认知",
      build: () => {
        const targets = [];
        COGNITIVE_ITEMS.forEach((item) => {
          (item.colors || []).forEach((colorId) => {
            targets.push({ itemId: item.id, itemName: item.name, colorId });
          });
        });
        return shuffle(targets).slice(0, 6).map(makeCognitiveQuestion);
      },
    },
    social: {
      name: "社交理解",
      build: () => shuffle([...SOCIAL_QUESTIONS]),
    },
    daily: {
      name: "生活技能",
      build: () => shuffle([...DAILY_QUESTIONS]),
    },
  };

  const REWARD_STORAGE_KEY = "autism-therapy-rewards-v1";
  const rewardStorageKey = (accountId) => `${REWARD_STORAGE_KEY}:${accountId || "guest"}`;
  const OBJECT_IMAGE_STORAGE_KEY = "autism-therapy-object-images-v1";
  const objectImageStorageKey = (accountId) => `${OBJECT_IMAGE_STORAGE_KEY}:${accountId || "guest"}`;
  const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

  const COLOR_PALETTES = [
    {
      id: "forest",
      name: "森林绿",
      cost: 0,
      swatch: "#b9d878",
      vars: {
        "--green": "#b9d878",
        "--green-hover": "#a9cc65",
        "--green-active": "#9cbf58",
        "--green-soft": "#eff7dc",
        "--green-line": "#dce6c4",
        "--focus": "#5f7a3b",
      },
    },
    {
      id: "sky",
      name: "天空蓝",
      cost: 2,
      swatch: "#9dc8e8",
      vars: {
        "--green": "#9dc8e8",
        "--green-hover": "#84b8dd",
        "--green-active": "#6fa5cd",
        "--green-soft": "#eaf5ff",
        "--green-line": "#bcd9ee",
        "--focus": "#3d6e92",
      },
    },
    {
      id: "lilac",
      name: "丁香紫",
      cost: 4,
      swatch: "#b388eb",
      vars: {
        "--green": "#b388eb",
        "--green-hover": "#9f6edb",
        "--green-active": "#8b59c7",
        "--green-soft": "#f3edfb",
        "--green-line": "#d9c9ee",
        "--focus": "#6b4697",
      },
    },
    {
      id: "sun",
      name: "暖阳橙",
      cost: 6,
      swatch: "#f4a261",
      vars: {
        "--green": "#f4a261",
        "--green-hover": "#e68f4d",
        "--green-active": "#d37e3e",
        "--green-soft": "#fff0df",
        "--green-line": "#f2d5b5",
        "--focus": "#9a5a22",
      },
    },
  ];

  const CHARACTERS = [
    { id: "none", name: "不显示伙伴", cost: 0, glyph: "无" },
    { id: "rabbit", name: "小兔伙伴", cost: 1, glyph: "兔" },
    { id: "cat", name: "小猫伙伴", cost: 2, glyph: "猫" },
    { id: "bear", name: "小熊伙伴", cost: 3, glyph: "熊" },
  ];

  const BACKGROUNDS = [
    { id: "paper", name: "纸张背景", cost: 0, swatch: "#fffdf8" },
    { id: "sky", name: "天空背景", cost: 3, swatch: "#e9f5ff" },
    { id: "night", name: "星空背景", cost: 5, swatch: "#303b57" },
  ];

  const THEMES = [
    { id: "classic", name: "经典主题", cost: 0, swatch: "#fff9ec" },
    { id: "ocean", name: "海洋主题", cost: 4, swatch: "#e2f2f7" },
    { id: "space", name: "太空主题", cost: 7, swatch: "#e9e5f7" },
  ];

  const REWARD_GROUPS = {
    color: { label: "颜色", selectedKey: "selectedColor", items: COLOR_PALETTES },
    character: { label: "角色", selectedKey: "selectedCharacter", items: CHARACTERS },
    background: { label: "背景", selectedKey: "selectedBackground", items: BACKGROUNDS },
    theme: { label: "练习主题", selectedKey: "selectedTheme", items: THEMES },
  };

  const els = {
    aboutScreen: document.getElementById("screen-about"),
    signinScreen: document.getElementById("screen-signin"),
    startScreen: document.getElementById("screen-start"),
    menuScreen: document.getElementById("screen-menu"),
    configScreen: document.getElementById("screen-config"),
    practiceScreen: document.getElementById("screen-practice"),
    aboutStartBtn: document.getElementById("about-start-btn"),
    signinBackBtn: document.getElementById("signin-back-btn"),
    signinForm: document.getElementById("signin-form"),
    signinLoginTab: document.getElementById("signin-login-tab"),
    signinSignupTab: document.getElementById("signin-signup-tab"),
    signinNickname: document.getElementById("signin-nickname"),
    signinPin: document.getElementById("signin-pin"),
    signinConfirmPin: document.getElementById("signin-confirm-pin"),
    signinConfirmPinField: document.getElementById("confirm-pin-field"),
    signinChildNickname: document.getElementById("signin-child-nickname"),
    signinChildNicknameField: document.getElementById("child-nickname-field"),
    consentTerms: document.getElementById("consent-terms"),
    consentVoice: document.getElementById("consent-voice"),
    signinError: document.getElementById("signin-error"),
    signinSubmitBtn: document.getElementById("signin-submit-btn"),
    signinGuestBtn: document.getElementById("signin-guest-btn"),
    savedAccounts: document.getElementById("saved-accounts"),
    savedAccountsList: document.getElementById("saved-accounts-list"),
    savedAccountHint: document.getElementById("saved-account-hint"),
    switchAccountBtn: document.getElementById("switch-account-btn"),
    startAboutBtn: document.getElementById("start-about-btn"),
    startBtn: document.getElementById("start-btn"),
    menuBackBtn: document.getElementById("menu-back-btn"),
    configBackBtn: document.getElementById("config-back-btn"),
    configList: document.getElementById("config-list"),
    logoutBtn: document.getElementById("logout-btn"),
    settingsAccount: document.getElementById("settings-account"),
    menuCards: Array.from(document.querySelectorAll(".menu-card[data-module]")),
    settingsBtn: document.getElementById("settings-btn"),
    quitBtn: document.getElementById("quit-btn"),
    settingsOverlay: document.getElementById("settings-overlay"),
    settingsDialog: document.getElementById("settings-dialog"),
    closeSettingsBtn: document.getElementById("close-settings-btn"),
    restartBtn: document.getElementById("restart-btn"),
    homeBtn: document.getElementById("home-btn"),
    starBadge: document.getElementById("star-badge"),
    starCount: document.getElementById("star-count"),
    rewardsOverlay: document.getElementById("rewards-overlay"),
    rewardsDialog: document.getElementById("rewards-dialog"),
    closeRewardsBtn: document.getElementById("close-rewards-btn"),
    rewardBalance: document.getElementById("reward-balance"),
    rewardPanels: {
      colors: document.getElementById("reward-panel-colors"),
      content: document.getElementById("reward-panel-content"),
      collection: document.getElementById("reward-panel-collection"),
    },
    practiceCompanion: document.getElementById("practice-companion"),
    displayArea: document.getElementById("display-area"),
    answers: document.getElementById("answers"),
    feedback: document.getElementById("feedback"),
    practicePrompt: document.getElementById("practice-prompt"),
    practiceModule: document.getElementById("practice-module"),
    progressDots: document.getElementById("progress-dots"),
    progressLabel: document.getElementById("progress-label"),
  };

  let queue = [];
  let previousItem = null;
  let currentItem = null;
  let locked = false;
  let lastFocused = null;
  let activeDialog = null;
  let currentPractice = "emotion";
  let sessionTotal = 0;
  let sessionIndex = 0;
  let sessionRewarded = false;
  let signinMode = "login";
  let currentUser = null;
  let pendingResults = [];
  let practiceSessionId = null;

  const config = window.AUTISM_THERAPY_CONFIG || {};
  const apiUrl = config.apiUrl || "";
  const policyVersion = config.policyVersion || "1.0";
  const authStorageKey = "autism-therapy-auth-v1";
  const localAccountsKey = "autism-therapy-accounts-v1";
  const demoFamiliesKey = "autism-therapy-families-v1";
  const demoResultsKey = "autism-therapy-results-v1";
  const demoRewardsKey = "autism-therapy-demo-rewards-v1";

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      return false;
    }
    return true;
  }

  async function hashText(value) {
    const bytes = new TextEncoder().encode(value);
    if (globalThis.crypto && crypto.subtle) {
      const digest = await crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(digest))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
    }
    let hash = 2166136261;
    bytes.forEach((byte) => {
      hash ^= byte;
      hash = Math.imul(hash, 16777619);
    });
    return (hash >>> 0).toString(16).padStart(8, "0");
  }

  function makeToken() {
    if (globalThis.crypto && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  async function demoRequest(action, payload) {
    const families = readJson(demoFamiliesKey, []);

    if (action === "signup") {
      if (families.some((entry) => entry.nickname === payload.nickname)) {
        throw new Error("这个家庭昵称已被使用，请换一个。");
      }
      const family = {
        id: makeToken(),
        nickname: payload.nickname,
        pinHash: await hashText(payload.pin),
        childNickname: payload.childNickname || "",
        consent: {
          policyVersion,
          acceptedAt: new Date().toISOString(),
          voice: Boolean(payload.voiceConsent),
        },
      };
      families.push(family);
      writeJson(demoFamiliesKey, families);
      return {
        token: `demo-${makeToken()}`,
        accountId: family.id,
        nickname: family.nickname,
        childNickname: family.childNickname,
      };
    }

    if (action === "login") {
      const pinHash = await hashText(payload.pin);
      const family = families.find(
        (entry) => entry.nickname === payload.nickname && entry.pinHash === pinHash,
      );
      if (!family) {
        throw new Error("昵称或 PIN 不正确。");
      }
      return {
        token: `demo-${makeToken()}`,
        accountId: family.id,
        nickname: family.nickname,
        childNickname: family.childNickname,
      };
    }

    if (action === "record") {
      const byFamily = readJson(demoResultsKey, {});
      const key = payload.familyId || "guest";
      byFamily[key] = [...(byFamily[key] || []), ...payload.results];
      writeJson(demoResultsKey, byFamily);
      return { saved: payload.results.length };
    }

    if (action === "rewards") {
      const byFamily = readJson(demoRewardsKey, {});
      byFamily[payload.familyId || "guest"] = payload.data;
      writeJson(demoRewardsKey, byFamily);
      return { saved: true };
    }

    if (action === "state") {
      const results = readJson(demoResultsKey, {});
      const savedRewards = readJson(demoRewardsKey, {});
      return {
        rewards: savedRewards[payload.familyId || "guest"] || null,
        resultCount: (results[payload.familyId || "guest"] || []).length,
      };
    }

    return { ok: true };
  }

  async function apiRequest(action, payload) {
    if (!apiUrl) {
      return demoRequest(action, payload);
    }

    let response;
    try {
      response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, ...payload }),
      });
    } catch (error) {
      throw new Error("无法连接服务器，请稍后再试。");
    }

    const data = await response.json().catch(() => null);
    if (!response.ok || !data || data.error) {
      throw new Error((data && data.error) || "服务暂时不可用，请稍后再试。");
    }
    return data;
  }

  function getLocalAccounts() {
    const accounts = readJson(localAccountsKey, []);
    return Array.isArray(accounts) ? accounts : [];
  }

  function rememberAccount(user) {
    const accounts = getLocalAccounts();
    const index = accounts.findIndex((entry) => entry.accountId === user.accountId);
    const record = {
      accountId: user.accountId,
      nickname: user.nickname,
      childNickname: user.childNickname || "",
    };
    if (index === -1) {
      accounts.push(record);
    } else {
      accounts[index] = { ...accounts[index], ...record };
    }
    writeJson(localAccountsKey, accounts);
  }

  function saveSession(user) {
    const session = { ...user, accountId: user.accountId || makeToken() };
    currentUser = session;
    writeJson(authStorageKey, session);
    rememberAccount(session);
    rewards = loadRewards();
    objectImageConfig = loadObjectImageConfig();
    applyRewards();
    renderStarBadge();
    renderSavedAccounts();
    renderConfigList();
    updateAccountUi();
  }

  function clearSession() {
    currentUser = null;
    try {
      localStorage.removeItem(authStorageKey);
    } catch (error) {
      return;
    }
    objectImageConfig = loadObjectImageConfig();
    renderConfigList();
    updateAccountUi();
  }

  function restoreSession() {
    const stored = readJson(authStorageKey, null);
    if (stored && stored.token && stored.nickname) {
      currentUser = {
        ...stored,
        accountId: stored.accountId || makeToken(),
      };
      rememberAccount(currentUser);
    }
    objectImageConfig = loadObjectImageConfig();
    updateAccountUi();
  }

  function updateAccountUi() {
    els.settingsAccount.textContent = currentUser
      ? `当前家庭：${currentUser.nickname}`
      : "未登录（本地体验）";
    els.settingsAccount.hidden = false;
    els.logoutBtn.hidden = !currentUser;
    els.switchAccountBtn.hidden = !currentUser;
  }

  function renderSavedAccounts() {
    const accounts = getLocalAccounts();
    els.savedAccounts.hidden = accounts.length === 0;
    els.savedAccountsList.innerHTML = "";

    accounts.forEach((account) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "saved-account-btn";
      button.textContent = account.childNickname
        ? `${account.nickname} · ${account.childNickname}`
        : account.nickname;
      button.classList.toggle("is-current", Boolean(currentUser && currentUser.accountId === account.accountId));
      button.addEventListener("click", () => selectSavedAccount(account));
      els.savedAccountsList.appendChild(button);
    });
  }

  function selectSavedAccount(account) {
    els.signinNickname.value = account.nickname;
    els.signinPin.value = "";
    els.savedAccountHint.textContent = `请输入「${account.nickname}」的 PIN。`;
    els.savedAccountHint.hidden = false;
    els.signinError.textContent = "";
    setSigninMode("login");
    els.savedAccountHint.textContent = `请输入「${account.nickname}」的 PIN。`;
    els.savedAccountHint.hidden = false;
    els.signinPin.focus({ preventScroll: true });
  }

  function setSigninMode(mode) {
    signinMode = mode === "signup" ? "signup" : "login";
    const isSignup = signinMode === "signup";

    els.signinLoginTab.classList.toggle("is-active", !isSignup);
    els.signinSignupTab.classList.toggle("is-active", isSignup);
    els.signinLoginTab.setAttribute("aria-selected", String(!isSignup));
    els.signinSignupTab.setAttribute("aria-selected", String(isSignup));
    els.signinConfirmPinField.hidden = !isSignup;
    els.signinChildNicknameField.hidden = !isSignup;
    els.signinSubmitBtn.textContent = isSignup ? "创建档案并进入" : "登录";
    els.signinPin.setAttribute("autocomplete", isSignup ? "new-password" : "current-password");
    els.signinError.textContent = "";
    els.savedAccountHint.hidden = true;
  }

  function validateSignin() {
    const nickname = els.signinNickname.value.trim();
    const pin = els.signinPin.value.trim();

    if (!nickname || nickname.length > 24) {
      return "请输入 1–24 个字的家庭昵称。";
    }
    if (!/^\d{4,6}$/.test(pin)) {
      return "PIN 必须是 4–6 位数字。";
    }
    if (signinMode === "signup") {
      if (els.signinConfirmPin.value.trim() !== pin) {
        return "两次输入的 PIN 不一致。";
      }
      if (!els.consentTerms.checked) {
        return "请先阅读并同意用户协议和儿童隐私政策。";
      }
    }
    return "";
  }

  async function handleSigninSubmit(event) {
    event.preventDefault();
    const error = validateSignin();
    if (error) {
      els.signinError.textContent = error;
      return;
    }

    els.signinSubmitBtn.disabled = true;
    els.signinError.textContent = "";

    const payload = {
      nickname: els.signinNickname.value.trim(),
      pin: els.signinPin.value.trim(),
      childNickname: els.signinChildNickname.value.trim(),
      voiceConsent: els.consentVoice.checked,
      policyVersion,
    };

    try {
      const user = await apiRequest(signinMode === "signup" ? "signup" : "login", payload);
      saveSession(user);
      await syncAccountState();
      els.signinPin.value = "";
      els.signinConfirmPin.value = "";
      showScreen("start");
      els.startBtn.focus({ preventScroll: true });
    } catch (requestError) {
      els.signinError.textContent = requestError.message;
    } finally {
      els.signinSubmitBtn.disabled = false;
    }
  }

  async function syncAccountState() {
    if (!currentUser || !apiUrl) {
      return;
    }
    try {
      const state = await apiRequest("state", {
        token: currentUser.token,
        familyId: currentUser.accountId,
      });
      if (state && state.rewards) {
        const normalized = normalizeRewards(state.rewards);
        if (normalized) {
          rewards = normalized;
          writeJson(rewardStorageKey(currentUser.accountId), rewards);
          applyRewards();
          renderStarBadge();
          renderRewardsDialog();
        }
      }
    } catch (error) {
      return;
    }
  }

  function recordPracticeResult(entry) {
    if (!currentUser) {
      return;
    }
    pendingResults.push({
      sessionId: practiceSessionId,
      familyId: currentUser.accountId,
      module: entry.module,
      questionId: entry.questionId,
      answer: entry.answer,
      correct: entry.correct,
      createdAt: new Date().toISOString(),
    });
  }

  async function flushResults() {
    if (!currentUser || pendingResults.length === 0) {
      return;
    }
    const results = pendingResults;
    pendingResults = [];
    try {
      await apiRequest("record", {
        token: currentUser.token,
        familyId: currentUser.accountId,
        results,
      });
    } catch (error) {
      pendingResults.unshift(...results);
    }
  }

  async function leaveAccount() {
    await flushResults();
    if (currentUser) {
      const account = currentUser;
      try {
        await apiRequest("rewards", {
          token: account.token,
          familyId: account.accountId,
          data: rewards,
        });
      } catch (error) {
        writeJson(rewardStorageKey(account.accountId), rewards);
      }
      try {
        await apiRequest("logout", { token: account.token });
      } catch (error) {
        clearSession();
      }
    }
    clearSession();
    closeDialog(false);
    showScreen("signin");
    setSigninMode("login");
    renderSavedAccounts();
    els.signinNickname.value = "";
    els.signinPin.value = "";
    els.signinNickname.focus({ preventScroll: true });
  }

  const logoutUser = leaveAccount;
  const switchAccount = leaveAccount;

  function makeDefaultRewards() {
    return {
      stars: 0,
      unlocked: ["color:forest", "character:none", "background:paper", "theme:classic"],
      selectedColor: "forest",
      selectedCharacter: "none",
      selectedBackground: "paper",
      selectedTheme: "classic",
    };
  }

  function rewardKey(group, id) {
    return `${group}:${id}`;
  }

  function normalizeRewards(parsed) {
    if (!parsed || typeof parsed !== "object") {
      return null;
    }

    const defaults = makeDefaultRewards();
    const stars = Number.isFinite(parsed.stars) ? Math.max(0, Math.floor(parsed.stars)) : 0;
    const unlocked = Array.isArray(parsed.unlocked)
      ? parsed.unlocked.filter((key) => typeof key === "string")
      : [];
    const loaded = {
      ...defaults,
      ...parsed,
      stars,
      unlocked: Array.from(new Set([...defaults.unlocked, ...unlocked])),
    };

    Object.entries(REWARD_GROUPS).forEach(([group, config]) => {
      const selectedId = loaded[config.selectedKey];
      const isSelectable = config.items.some(
        (item) => item.id === selectedId && loaded.unlocked.includes(rewardKey(group, selectedId)),
      );
      if (!isSelectable) {
        loaded[config.selectedKey] = config.items[0].id;
      }
    });

    return loaded;
  }

  function loadRewards() {
    const defaults = makeDefaultRewards();

    try {
      const key = rewardStorageKey(currentUser ? currentUser.accountId : "guest");
      const raw = localStorage.getItem(key);
      if (!raw) {
        return defaults;
      }
      return normalizeRewards(JSON.parse(raw)) || defaults;
    } catch {
      return defaults;
    }
  }

  function getAccountId() {
    return currentUser ? currentUser.accountId : "guest";
  }

  function normalizeObjectImageConfig(parsed) {
    if (!parsed || typeof parsed !== "object") {
      return {};
    }
    const next = {};
    COGNITIVE_ITEMS.forEach((item) => {
      const byItem = parsed[item.id];
      if (!byItem || typeof byItem !== "object") {
        return;
      }
      const colors = item.colors && item.colors.length ? item.colors : ["default"];
      colors.forEach((colorId) => {
        const entry = byItem[colorId];
        if (entry && typeof entry === "object" && typeof entry.dataUrl === "string" && entry.dataUrl.indexOf("data:image") === 0) {
          if (!next[item.id]) {
            next[item.id] = {};
          }
          next[item.id][colorId] = { dataUrl: entry.dataUrl, name: typeof entry.name === "string" ? entry.name : "" };
        }
      });
    });
    return next;
  }

  function loadObjectImageConfig() {
    try {
      const raw = localStorage.getItem(objectImageStorageKey(getAccountId()));
      return raw ? normalizeObjectImageConfig(JSON.parse(raw)) : {};
    } catch {
      return {};
    }
  }

  function saveObjectImageConfig() {
    try {
      localStorage.setItem(objectImageStorageKey(getAccountId()), JSON.stringify(objectImageConfig));
    } catch {
      return false;
    }
    return true;
  }

  function getObjectImageOverride(itemId, colorId) {
    const config = objectImageConfig || {};
    const byItem = config[itemId];
    if (!byItem) {
      return "";
    }
    const entry = byItem[colorId] || byItem.default;
    return entry && entry.dataUrl ? entry.dataUrl : "";
  }

  function setObjectImageOverride(itemId, colorId, dataUrl, name) {
    if (!objectImageConfig[itemId]) {
      objectImageConfig[itemId] = {};
    }
    objectImageConfig[itemId][colorId] = { dataUrl, name: name || "" };
    if (!saveObjectImageConfig()) {
      delete objectImageConfig[itemId][colorId];
      if (Object.keys(objectImageConfig[itemId]).length === 0) {
        delete objectImageConfig[itemId];
      }
      return "保存失败，图片可能太大。请换一张更小的图片。";
    }
    return "";
  }

  function clearObjectImageOverride(itemId, colorId) {
    if (!objectImageConfig[itemId]) {
      return;
    }
    delete objectImageConfig[itemId][colorId];
    if (Object.keys(objectImageConfig[itemId]).length === 0) {
      delete objectImageConfig[itemId];
    }
    saveObjectImageConfig();
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("读取图片失败。"));
      reader.readAsDataURL(file);
    });
  }

  function loadImageElement(src) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("图片无法读取。"));
      image.src = src;
    });
  }

  async function compressImageDataUrl(dataUrl, fileType) {
    const image = await loadImageElement(dataUrl);
    const width = image.naturalWidth || image.width;
    const height = image.naturalHeight || image.height;
    if (!width || !height) {
      return dataUrl;
    }
    const maxSide = 1280;
    const scale = Math.min(1, maxSide / Math.max(width, height));
    const targetW = Math.max(1, Math.round(width * scale));
    const targetH = Math.max(1, Math.round(height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return dataUrl;
    }
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(image, 0, 0, targetW, targetH);
    const outputType = fileType === "image/png" ? "image/png" : "image/jpeg";
    let quality = outputType === "image/jpeg" ? 0.86 : undefined;
    let out = canvas.toDataURL(outputType, quality);
    while (outputType === "image/jpeg" && out.length > MAX_IMAGE_BYTES * 1.37 && quality > 0.5) {
      quality -= 0.1;
      out = canvas.toDataURL(outputType, quality);
    }
    return out;
  }

  let rewards = makeDefaultRewards();

  function shuffle(items) {
    for (let i = items.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  function saveRewards() {
    const accountId = currentUser ? currentUser.accountId : "guest";
    try {
      localStorage.setItem(rewardStorageKey(accountId), JSON.stringify(rewards));
    } catch {
      return;
    }
    if (currentUser && apiUrl) {
      apiRequest("rewards", {
        token: currentUser.token,
        familyId: accountId,
        data: rewards,
      }).catch(() => {});
    }
  }

  function renderStarBadge() {
    els.starCount.textContent = String(rewards.stars);
    els.starBadge.setAttribute("aria-label", `我的奖励，${rewards.stars} 颗星星`);
  }

  function applyRewards() {
    const palette = COLOR_PALETTES.find((item) => item.id === rewards.selectedColor) || COLOR_PALETTES[0];
    Object.entries(palette.vars).forEach(([property, value]) => {
      document.documentElement.style.setProperty(property, value);
    });

    document.body.dataset.background = rewards.selectedBackground;
    document.body.dataset.theme = rewards.selectedTheme;

    const character = CHARACTERS.find((item) => item.id === rewards.selectedCharacter) || CHARACTERS[0];
    els.practiceCompanion.textContent = character.glyph;
    els.practiceCompanion.hidden = character.id === "none";

    renderStarBadge();
  }

  function renderRewardCard(group, item) {
    const config = REWARD_GROUPS[group];
    const owned = rewards.unlocked.includes(rewardKey(group, item.id));
    const selected = rewards[config.selectedKey] === item.id;
    const affordable = rewards.stars >= item.cost;
    const status = selected ? "使用中" : owned ? "点击使用" : affordable ? `${item.cost} 星解锁` : `需要 ${item.cost} 星`;
    const preview = item.glyph
      ? `<span class="reward-glyph">${item.glyph}</span>`
      : `<span class="reward-swatch" style="background:${item.swatch}"></span>`;
    const disabled = !owned && !affordable ? ' aria-disabled="true"' : "";

    return `
      <button
        class="reward-card${selected ? " is-selected" : ""}"
        type="button"
        data-group="${group}"
        data-id="${item.id}"
        aria-pressed="${selected}"
        ${disabled}
      >
        ${preview}
        <span class="reward-card-body">
          <span class="reward-card-name">${item.name}</span>
          <span class="reward-card-meta">${status}</span>
        </span>
      </button>
    `;
  }

  function renderRewardsDialog() {
    els.rewardBalance.textContent = String(rewards.stars);

    els.rewardPanels.colors.innerHTML = `
      <h3 class="reward-section-title">自定义颜色</h3>
      <p class="reward-note">使用星星解锁不同颜色，选择后立即应用。</p>
      <div class="reward-grid">
        ${COLOR_PALETTES.map((item) => renderRewardCard("color", item)).join("")}
      </div>
    `;

    els.rewardPanels.content.innerHTML = `
      <h3 class="reward-section-title">角色</h3>
      <div class="reward-grid">
        ${CHARACTERS.map((item) => renderRewardCard("character", item)).join("")}
      </div>
      <h3 class="reward-section-title">背景</h3>
      <div class="reward-grid">
        ${BACKGROUNDS.map((item) => renderRewardCard("background", item)).join("")}
      </div>
      <h3 class="reward-section-title">练习主题</h3>
      <div class="reward-grid">
        ${THEMES.map((item) => renderRewardCard("theme", item)).join("")}
      </div>
    `;

    const collection = Object.entries(REWARD_GROUPS).flatMap(([group, config]) =>
      config.items
        .filter((item) => rewards.unlocked.includes(rewardKey(group, item.id)))
        .map((item) => {
          const selected = rewards[config.selectedKey] === item.id;
          return `
            <li class="collection-item">
              <span class="collection-item-group">${config.label}</span>
              <span class="collection-item-name">${item.name}</span>
              <span class="collection-item-state">${selected ? "使用中" : "已拥有"}</span>
            </li>
          `;
        }),
    );

    els.rewardPanels.collection.innerHTML = `
      <h3 class="reward-section-title">我的收藏</h3>
      <p class="reward-note">已获得 ${collection.length} 项奖励，当前还有 ${rewards.stars} 颗星星。</p>
      <ul class="collection-list">${collection.join("")}</ul>
    `;
  }

  function setRewardPanel(name) {
    const panelName = els.rewardPanels[name] ? name : "colors";

    Object.entries(els.rewardPanels).forEach(([key, panel]) => {
      panel.hidden = key !== panelName;
    });

    els.rewardsDialog.querySelectorAll("[data-reward-panel]").forEach((button) => {
      const active = button.dataset.rewardPanel === panelName;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function handleRewardCard(group, id) {
    const config = REWARD_GROUPS[group];
    if (!config) {
      return;
    }

    const item = config.items.find((entry) => entry.id === id);
    if (!item) {
      return;
    }

    const key = rewardKey(group, id);
    if (!rewards.unlocked.includes(key)) {
      if (rewards.stars < item.cost) {
        return;
      }
      rewards.stars -= item.cost;
      rewards.unlocked.push(key);
    }

    rewards[config.selectedKey] = id;
    saveRewards();
    applyRewards();
    renderRewardsDialog();
  }

  function awardStar() {
    rewards.stars += 1;
    saveRewards();
    renderStarBadge();
  }

  function buildQuestions(type) {
    const training = TRAININGS[type] || TRAININGS.emotion;
    const questions = training.build();

    if (questions.length > 1 && previousItem && questions[0].id === previousItem.id) {
      const swapAt = questions.findIndex((question, index) => index > 0 && question.id !== previousItem.id);
      if (swapAt !== -1) {
        [questions[0], questions[swapAt]] = [questions[swapAt], questions[0]];
      }
    }

    return questions;
  }

  function renderProgress() {
    els.progressDots.innerHTML = "";

    for (let index = 0; index < sessionTotal; index += 1) {
      const dot = document.createElement("span");
      dot.className = "progress-dot";
      if (sessionRewarded || index < sessionIndex - 1) {
        dot.classList.add("is-done");
      } else if (index === sessionIndex - 1) {
        dot.classList.add("is-active");
      }
      els.progressDots.appendChild(dot);
    }

    els.progressLabel.textContent = `${sessionIndex}/${sessionTotal}`;
  }

  function buildNextButton(reward = false) {
    const nextButton = document.createElement("button");
    nextButton.id = "next-btn";
    nextButton.type = "button";
    nextButton.className = reward ? "next-btn next-btn--reward" : "next-btn";
    nextButton.textContent = reward ? "收集星星" : "下一题";
    nextButton.addEventListener("click", reward ? collectStar : nextQuestion);
    return nextButton;
  }

  function renderQuestion() {
    if (queue.length === 0) {
      if (sessionIndex >= sessionTotal) {
        return;
      }
      queue = buildQuestions(currentPractice);
      sessionTotal = queue.length;
      sessionIndex = 0;
    }

    const target = queue.shift();
    previousItem = target;
    currentItem = target;
    locked = false;
    sessionIndex += 1;

    const training = TRAININGS[currentPractice] || TRAININGS.emotion;
    els.practiceModule.textContent = training.name;
    els.practicePrompt.textContent = target.prompt || "这是什么？";
    els.displayArea.innerHTML = target.display;
    els.displayArea.setAttribute("aria-label", target.displayLabel || "练习图片");
    els.feedback.textContent = "";
    els.answers.innerHTML = "";
    els.answers.classList.remove("answers--two", "answers--one");

    const useTextAnswers = target.options.some((option) => option.label.length > 6);

    target.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `answer-btn${useTextAnswers ? " answer-btn--text" : ""}`;
      button.textContent = option.label;
      button.addEventListener("click", () => handleAnswer(button, option));
      els.answers.appendChild(button);
    });

    renderProgress();
  }

  function showCorrectAnswer() {
    locked = true;
    els.answers.innerHTML = "";
    els.answers.classList.remove("answers--two");
    els.answers.classList.add("answers--one");

    const isFinalQuestion = sessionIndex >= sessionTotal && !sessionRewarded;
    const nextButton = buildNextButton(isFinalQuestion);
    els.answers.appendChild(nextButton);

    els.feedback.textContent = currentItem && currentItem.success ? currentItem.success : "对了！";
    nextButton.focus({ preventScroll: true });
  }

  function collectStar() {
    if (sessionRewarded || sessionIndex < sessionTotal) {
      return;
    }

    sessionRewarded = true;
    flushResults();
    awardStar();
    renderProgress();
    els.feedback.textContent = "获得一颗星星！";
    els.answers.innerHTML = "";

    const doneButton = document.createElement("button");
    doneButton.id = "next-btn";
    doneButton.type = "button";
    doneButton.className = "next-btn";
    doneButton.textContent = "返回菜单";
    doneButton.addEventListener("click", openMenu);
    els.answers.appendChild(doneButton);
    doneButton.focus({ preventScroll: true });
  }

  function hideWrongAnswer(button) {
    button.classList.add("is-hidden");
    button.disabled = true;

    const remaining = Array.from(els.answers.children).filter((child) => !child.classList.contains("is-hidden"));
    if (remaining.length === 1) {
      els.answers.classList.remove("answers--two");
      els.answers.classList.add("answers--one");
    } else if (remaining.length === 2) {
      els.answers.classList.remove("answers--one");
      els.answers.classList.add("answers--two");
    }

    els.feedback.textContent = "没关系，再试一次";
  }

  function handleAnswer(button, option) {
    if (locked) {
      return;
    }

    if (option.correct) {
      recordPracticeResult({
        module: currentPractice,
        questionId: currentItem ? currentItem.id : "",
        answer: option.label,
        correct: true,
      });
      showCorrectAnswer();
      return;
    }

    hideWrongAnswer(button);
  }

  function focusFirstAnswer() {
    const firstAnswer = els.answers.querySelector(".answer-btn:not(.is-hidden):not(:disabled)");
    if (firstAnswer) {
      firstAnswer.focus({ preventScroll: true });
    }
  }

  function showScreen(name) {
    els.aboutScreen.hidden = name !== "about";
    els.signinScreen.hidden = name !== "signin";
    els.startScreen.hidden = name !== "start";
    els.menuScreen.hidden = name !== "menu";
    if (els.configScreen) {
      els.configScreen.hidden = name !== "config";
    }
    els.practiceScreen.hidden = name !== "practice";
    els.starBadge.hidden = name === "about" || name === "signin" || name === "config";
    document.body.classList.toggle("is-practice", name === "practice");
    window.scrollTo(0, 0);
  }

  function getObjectColorName(colorId) {
    const color = COGNITIVE_COLORS.find((entry) => entry.id === colorId);
    return color ? color.name : "";
  }

  function renderConfigList() {
    if (!els.configList) {
      return;
    }
    const rows = [];
    COGNITIVE_ITEMS.filter((item) => !item.images).forEach((item) => {
      const colors = item.colors && item.colors.length ? item.colors : ["default"];
      colors.forEach((colorId) => {
        const override = getObjectImageOverride(item.id, colorId);
        const preview = makeObject(item.id, colorId);
        const colorName = getObjectColorName(colorId);
        const label = colorName ? `${item.name}（${colorName}）` : item.name;
        const status = override ? "已使用自定义图片" : "使用默认图片";
        rows.push(`
          <article class="config-item" data-item-id="${item.id}" data-color-id="${colorId}">
            <div class="config-preview">${preview}</div>
            <div class="config-meta">
              <p class="config-name">${label}</p>
              <p class="config-status">${status}</p>
              <div class="config-actions">
                <label class="config-upload-btn">
                  <span>上传照片</span>
                  <input class="config-file-input" type="file" accept="image/*,.png,.jpg,.jpeg,.webp,.heic,.heif" data-item-id="${item.id}" data-color-id="${colorId}" />
                </label>
                <button class="config-reset-btn" type="button" data-action="reset-object-image" data-item-id="${item.id}" data-color-id="${colorId}" ${override ? "" : "disabled"}>恢复默认</button>
              </div>
              <p class="config-msg" role="status" aria-live="polite"></p>
            </div>
          </article>
        `);
      });
    });
    els.configList.innerHTML = rows.join("");
  }

  async function handleConfigFileChange(input) {
    const itemId = input.dataset.itemId;
    const colorId = input.dataset.colorId;
    const row = input.closest(".config-item");
    const msg = row ? row.querySelector(".config-msg") : null;
    const file = input.files && input.files[0];
    if (!itemId || !colorId || !file) {
      return;
    }
    const isImage = (file.type && file.type.startsWith("image/")) || /\.(png|jpe?g|webp|gif|bmp|heic|heif)$/i.test(file.name || "");
    if (!isImage) {
      if (msg) msg.textContent = "请选择图片文件（PNG/JPEG 等）。";
      input.value = "";
      return;
    }
    if (msg) msg.textContent = "正在读取图片...";
    try {
      let dataUrl = await readFileAsDataUrl(file);
      try {
        dataUrl = await compressImageDataUrl(dataUrl, file.type || "");
      } catch (error) {
        // keep original dataUrl when compression is unavailable
      }
      if (dataUrl.length > MAX_IMAGE_BYTES * 1.37) {
        if (msg) msg.textContent = "图片太大，请选择更小的图片。";
        return;
      }
      const error = setObjectImageOverride(itemId, colorId, dataUrl, file.name);
      if (error) {
        if (msg) msg.textContent = error;
      } else {
        renderConfigList();
      }
    } catch (error) {
      if (msg) msg.textContent = "读取图片失败，请重试。";
    } finally {
      input.value = "";
    }
  }

  function handleConfigListClick(event) {
    const button = event.target.closest('[data-action="reset-object-image"]');
    if (!button) {
      return;
    }
    clearObjectImageOverride(button.dataset.itemId, button.dataset.colorId);
    renderConfigList();
  }

  function openConfig() {
    renderConfigList();
    showScreen("config");
    if (els.configBackBtn) {
      els.configBackBtn.focus({ preventScroll: true });
    }
  }

  function openAbout() {
    showScreen("about");
  }

  function enterFromAbout() {
    showScreen("signin");
    setSigninMode("login");
    renderSavedAccounts();
    els.signinNickname.value = "";
    els.signinPin.value = "";
    els.signinNickname.focus({ preventScroll: true });
  }

  function enterGuest() {
    showScreen("start");
    els.startBtn.focus({ preventScroll: true });
  }

  function openMenu() {
    flushResults();
    showScreen("menu");
    const firstCard = els.menuCards[0];
    if (firstCard) {
      firstCard.focus({ preventScroll: true });
    }
  }

  function startSession(type) {
    currentPractice = TRAININGS[type] ? type : "emotion";
    queue = buildQuestions(currentPractice);
    sessionTotal = queue.length;
    sessionIndex = 0;
    previousItem = null;
    currentItem = null;
    locked = false;
    sessionRewarded = false;
    practiceSessionId = makeToken();
    renderQuestion();
    showScreen("practice");
    focusFirstAnswer();
  }

  function nextQuestion() {
    if (sessionRewarded || sessionIndex >= sessionTotal) {
      return;
    }
    renderQuestion();
    focusFirstAnswer();
  }

  function openDialog(kind) {
    if (activeDialog) {
      return;
    }

    const isSettings = kind === "settings";
    const dialog = isSettings
      ? {
          overlay: els.settingsOverlay,
          element: els.settingsDialog,
          trigger: els.settingsBtn,
          closeButton: els.closeSettingsBtn,
        }
      : {
          overlay: els.rewardsOverlay,
          element: els.rewardsDialog,
          trigger: els.starBadge,
          closeButton: els.closeRewardsBtn,
        };

    lastFocused = document.activeElement;
    activeDialog = dialog;

    if (!isSettings) {
      setRewardPanel("colors");
      renderRewardsDialog();
    }

    dialog.overlay.hidden = false;
    els.aboutScreen.inert = true;
    els.signinScreen.inert = true;
    els.startScreen.inert = true;
    els.menuScreen.inert = true;
    els.practiceScreen.inert = true;
    els.starBadge.inert = true;
    dialog.trigger.setAttribute("aria-expanded", "true");
    dialog.closeButton.focus({ preventScroll: true });
    document.addEventListener("keydown", handleDialogKeydown);
  }

  function openSettings() {
    openDialog("settings");
  }

  function openRewards() {
    openDialog("rewards");
  }

  function closeDialog(returnFocus = true) {
    if (!activeDialog) {
      return;
    }

    const dialog = activeDialog;
    dialog.overlay.hidden = true;
    els.aboutScreen.inert = false;
    els.signinScreen.inert = false;
    els.startScreen.inert = false;
    els.menuScreen.inert = false;
    els.practiceScreen.inert = false;
    els.starBadge.inert = false;
    dialog.trigger.setAttribute("aria-expanded", "false");
    document.removeEventListener("keydown", handleDialogKeydown);
    activeDialog = null;

    if (returnFocus) {
      const focusTarget = lastFocused instanceof HTMLElement ? lastFocused : dialog.trigger;
      focusTarget.focus({ preventScroll: true });
    }
  }

  function handleDialogKeydown(event) {
    if (!activeDialog) {
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeDialog();
      return;
    }

    if (event.key !== "Tab") {
      return;
    }

    const focusable = Array.from(
      activeDialog.element.querySelectorAll('button:not(:disabled):not([aria-disabled="true"])'),
    );
    if (focusable.length === 0) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function restartSession() {
    closeDialog(false);
    startSession(currentPractice);
  }

  function goHome() {
    flushResults();
    queue = [];
    previousItem = null;
    currentItem = null;
    locked = false;
    sessionTotal = 0;
    sessionIndex = 0;
    sessionRewarded = false;
    closeDialog(false);
    showScreen("start");
    els.startBtn.focus({ preventScroll: true });
  }

  restoreSession();
  rewards = loadRewards();
  objectImageConfig = loadObjectImageConfig();
  applyRewards();
  renderStarBadge();
  renderRewardsDialog();
  renderSavedAccounts();
  renderConfigList();
  setRewardPanel("colors");

  els.aboutStartBtn.addEventListener("click", enterFromAbout);
  els.signinBackBtn.addEventListener("click", openAbout);
  els.signinLoginTab.addEventListener("click", () => setSigninMode("login"));
  els.signinSignupTab.addEventListener("click", () => setSigninMode("signup"));
  els.signinForm.addEventListener("submit", handleSigninSubmit);
  els.signinGuestBtn.addEventListener("click", enterGuest);
  els.logoutBtn.addEventListener("click", logoutUser);
  els.switchAccountBtn.addEventListener("click", switchAccount);
  els.startAboutBtn.addEventListener("click", openAbout);
  els.startBtn.addEventListener("click", openMenu);
  els.menuBackBtn.addEventListener("click", goHome);
  if (els.configBackBtn) {
    els.configBackBtn.addEventListener("click", openMenu);
  }
  if (els.configList) {
    els.configList.addEventListener("change", (event) => {
      const input = event.target.closest(".config-file-input");
      if (input) {
        handleConfigFileChange(input);
      }
    });
    els.configList.addEventListener("click", handleConfigListClick);
  }
  els.menuCards.forEach((card) => {
    card.addEventListener("click", () => {
      if (card.dataset.module === "config") {
        openConfig();
        return;
      }
      startSession(card.dataset.module);
    });
  });
  els.settingsBtn.addEventListener("click", openSettings);
  els.starBadge.addEventListener("click", openRewards);
  els.quitBtn.addEventListener("click", openMenu);
  els.closeSettingsBtn.addEventListener("click", () => closeDialog());
  els.closeRewardsBtn.addEventListener("click", () => closeDialog());
  els.restartBtn.addEventListener("click", restartSession);
  els.homeBtn.addEventListener("click", goHome);

  els.rewardsDialog.addEventListener("click", (event) => {
    const navButton = event.target.closest("[data-reward-panel]");
    if (navButton) {
      setRewardPanel(navButton.dataset.rewardPanel);
      return;
    }

    const card = event.target.closest(".reward-card");
    if (card && card.getAttribute("aria-disabled") !== "true") {
      handleRewardCard(card.dataset.group, card.dataset.id);
    }
  });

  els.settingsOverlay.addEventListener("click", (event) => {
    if (event.target === els.settingsOverlay) {
      closeDialog();
    }
  });

  els.rewardsOverlay.addEventListener("click", (event) => {
    if (event.target === els.rewardsOverlay) {
      closeDialog();
    }
  });
})();
