const BANK = [
  {
    "id": "6-1",
    "set": 6,
    "n": 1,
    "topic": "CH6 · BJT 特性及應用",
    "short": "老師例 4",
    "html": "<details style=\"margin:12px 0\"><summary style=\"cursor:pointer;color:#0676cf\">圖解推演 · PNP 偏壓：兩組電阻下的集極電壓</summary><p>從左到右比較試算值與實際值，兩條線使用相同刻度。</p><input aria-label=\"圖解步驟\" type=\"range\" style=\"width:100%\" min=\"0\" max=\"3\" value=\"0\" oninput=\"Array.from(this.nextElementSibling.children).forEach((e,i)=>e.hidden=i!==this.valueAsNumber)\"><div><div ><svg role=\"img\" aria-label=\"試算 4.65 V\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/></svg>試算 4.65 V</div><div hidden><svg role=\"img\" aria-label=\"試算 4.65 V → 實際 4.65 V\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/><line x1=\"14\" y1=\"75\" x2=\"299\" y2=\"75\" stroke=\"#00887a\" stroke-width=\"2\"/></svg>試算 4.65 V → 實際 4.65 V</div><div hidden><svg role=\"img\" aria-label=\"試算 37.2 V\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/></svg>試算 37.2 V</div><div hidden><svg role=\"img\" aria-label=\"試算 37.2 V → 實際 9.8 V\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/><line x1=\"14\" y1=\"75\" x2=\"89.08064516129032\" y2=\"75\" stroke=\"#00887a\" stroke-width=\"2\"/></svg>試算 37.2 V → 實際 9.8 V</div></div></details><p>老師課程講義 · CH6 例 4。題幹與圖 E6.5 在預覽第 47 頁，解題在第 48–52 頁。</p><p>依課程解答取 β = 100、Vₑᵦ = 0.7 V、Vₑ꜀(sat) = 0.2 V。</p><p>PNP 晶體管的射極接 +10 V，基極與集極各透過電阻接地。求 (1) Rᵦ = 200 kΩ、R꜀ = 1 kΩ，以及 (2) Rᵦ = 100 kΩ、R꜀ = 4 kΩ 時的 V꜀。</p><details><summary>提示 1</summary>導通時 Vᵦ = Vₑ − Vₑᵦ。Iᵦ 由基極電阻流向地。</details><details><summary>提示 2</summary>第二組試算的 V꜀ = I꜀R꜀。先檢查它是否高於 10 V，再決定採用哪個模型。</details>",
    "sol": "<p>看到 PNP，先確認 Vₑᵦ、Vₑ꜀ 的電壓方向。 先以主動區找 Vᵦ、Iᵦ，再用 β 算試算的 I꜀。</p><p>兩組皆取 Vᵦ = 9.3 V。第一組 Iᵦ = 0.0465 mA，主動區給 I꜀ = 4.65 mA、V꜀ = 4.65 V。此時基極電位高於集極，符合 PNP 主動區。</p><p>第二組主動區會算出 V꜀ = 37.2 V，導致 Vₑ꜀ 為負。改用 Vₑ꜀(sat) = 0.2 V 得 V꜀ = 9.8 V。此時 I꜀ = 2.45 mA，小於主動區的估值 9.3 mA。</p>",
    "deep": "<p>V꜀ 試算超過 Vₑ 代表主動區假設失效，回到飽和模型。</p>"
  },
  {
    "id": "6-2",
    "set": 6,
    "n": 2,
    "topic": "CH6 · BJT 特性及應用",
    "short": "老師例 4",
    "html": "<details style=\"margin:12px 0\"><summary style=\"cursor:pointer;color:#0676cf\">圖解推演 · PNP 偏壓：兩組電阻下的集極電壓｜同型變化</summary><p>從左到右比較試算值與實際值，兩條線使用相同刻度。</p><input aria-label=\"圖解步驟\" type=\"range\" style=\"width:100%\" min=\"0\" max=\"3\" value=\"0\" oninput=\"Array.from(this.nextElementSibling.children).forEach((e,i)=>e.hidden=i!==this.valueAsNumber)\"><div><div ><svg role=\"img\" aria-label=\"試算 4.65 V\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/></svg>試算 4.65 V</div><div hidden><svg role=\"img\" aria-label=\"試算 4.65 V → 實際 4.65 V\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/><line x1=\"14\" y1=\"75\" x2=\"299\" y2=\"75\" stroke=\"#00887a\" stroke-width=\"2\"/></svg>試算 4.65 V → 實際 4.65 V</div><div hidden><svg role=\"img\" aria-label=\"試算 7.44 V\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/></svg>試算 7.44 V</div><div hidden><svg role=\"img\" aria-label=\"試算 7.44 V → 實際 7.44 V\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/><line x1=\"14\" y1=\"75\" x2=\"299\" y2=\"75\" stroke=\"#00887a\" stroke-width=\"2\"/></svg>試算 7.44 V → 實際 7.44 V</div></div></details><p>同型練習 · 改自 老師課程講義 · CH6 例 4。題幹與圖 E6.5 在預覽第 47 頁，解題在第 48–52 頁。</p><p>依課程解答取 β = 100、Vₑᵦ = 0.7 V、Vₑ꜀(sat) = 0.2 V。</p><p>PNP 晶體管的射極接 +10 V，基極與集極各透過電阻接地。求 (1) Rᵦ = 200 kΩ、R꜀ = 1 kΩ，以及 (2) Rᵦ = 100 kΩ、R꜀ = 0.8 kΩ 時的 V꜀。</p><details><summary>提示 1</summary>Vᵦ = 9.3 V。第二組 Rᵦ 沒改，所以主動區試算的 I꜀ 仍是 9.3 mA。</details><details><summary>提示 2</summary>第二組試算時把 9.3 mA 乘上新的 R꜀，再比較 V꜀、Vᵦ 和 Vₑ。</details>",
    "sol": "<p>看到 PNP，先確認 Vₑᵦ、Vₑ꜀ 的電壓方向。 每組都先以主動區估 Iᵦ 與 I꜀，再用該組 R꜀ 算 V꜀。</p><p>第一組依原條件得到 V꜀ = 4.65 V。</p><p>第二組 V꜀ = 9.3 mA × 0.8 kΩ = 7.44 V，低於 Vᵦ = 9.3 V。PNP 的集極—基極接面反偏，主動區假設成立。</p>",
    "deep": "<p>別沿用上一題的工作區。算新的 V꜀ 後，要檢查集極與基極的相對電位。</p>"
  },
  {
    "id": "6-3",
    "set": 6,
    "n": 3,
    "topic": "CH6 · BJT 特性及應用",
    "short": "老師例 5",
    "html": "<details style=\"margin:12px 0\"><summary style=\"cursor:pointer;color:#0676cf\">圖解推演 · PNP 分壓偏壓：先試算、再檢查飽和</summary><p>從左到右比較試算值與實際值，兩條線使用相同刻度。</p><input aria-label=\"圖解步驟\" type=\"range\" style=\"width:100%\" min=\"0\" max=\"1\" value=\"0\" oninput=\"Array.from(this.nextElementSibling.children).forEach((e,i)=>e.hidden=i!==this.valueAsNumber)\"><div><div ><svg role=\"img\" aria-label=\"試算 10.291 V\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/></svg>試算 10.291 V</div><div hidden><svg role=\"img\" aria-label=\"試算 10.291 V → 實際 7.525 V\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/><line x1=\"14\" y1=\"75\" x2=\"222.39811485764258\" y2=\"75\" stroke=\"#00887a\" stroke-width=\"2\"/></svg>試算 10.291 V → 實際 7.525 V</div></div></details><p>老師課程講義 · CH6 例 5。圖 E6.6 在預覽第 53 頁，頁面標有「進四甲」，解題在第 54–57 頁。</p><p>依課程解答取 β = 100、Vₑᵦ = 0.7 V、Vₑ꜀(sat) = 0.2 V。</p><p>圖 E6.6 的 PNP：V꜀꜀ = 12 V，基極由上下各 20 kΩ 分壓。射極透過 5 kΩ 接到 12 V，集極透過 10 kΩ 接地。求 I꜀、V꜀、Vₑ。</p><details><summary>提示 1</summary>PNP 基極電流朝分壓等效電源流，故 Vᵦ = 6 + 10Iᵦ（電流用 mA）。</details><details><summary>提示 2</summary>飽和下 Vₑ = V꜀ + 0.2，並保留 Iₑ = Iᵦ + I꜀。用基極與集極兩條 KVL 聯立。</details>",
    "sol": "<p>基極有分壓網路，先化成戴維寧等效。 從基極端看入得 Vₜₕ = 6 V，Rₜₕ = 10 kΩ，再列 PNP 基極迴路。</p><p>主動區先列 12 = 5×101Iᵦ + 0.7 + 10Iᵦ + 6，再以 I꜀ = 100Iᵦ 試算。會得到 V꜀ ≈ 10.29 V、Vₑ ≈ 6.80 V，主動區假設不成立。</p><p>飽和時用 12 = 5(Iᵦ+I꜀)+0.7+10Iᵦ+6，以及 12 = 5(Iᵦ+I꜀)+0.2+10I꜀。解得 Iᵦ = 0.1025 mA、I꜀ = 0.7525 mA，因此 V꜀ = 7.525 V，Vₑ = 7.725 V。</p>",
    "deep": "<p>主動區試算若使 V꜀ 超過 Vₑ，改用飽和重算。飽和重算後可比對 I꜀ 與 βIᵦ。</p>"
  },
  {
    "id": "6-4",
    "set": 6,
    "n": 4,
    "topic": "CH6 · BJT 特性及應用",
    "short": "老師例 5",
    "html": "<details style=\"margin:12px 0\"><summary style=\"cursor:pointer;color:#0676cf\">圖解推演 · PNP 分壓偏壓：先試算、再檢查飽和｜同型變化</summary><p>從左到右比較試算值與實際值，兩條線使用相同刻度。</p><input aria-label=\"圖解步驟\" type=\"range\" style=\"width:100%\" min=\"0\" max=\"1\" value=\"0\" oninput=\"Array.from(this.nextElementSibling.children).forEach((e,i)=>e.hidden=i!==this.valueAsNumber)\"><div><div ><svg role=\"img\" aria-label=\"試算 5.146 V\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/></svg>試算 5.146 V</div><div hidden><svg role=\"img\" aria-label=\"試算 5.146 V → 實際 5.1456 V\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/><line x1=\"14\" y1=\"75\" x2=\"298.97956750270737\" y2=\"75\" stroke=\"#00887a\" stroke-width=\"2\"/></svg>試算 5.146 V → 實際 5.1456 V</div></div></details><p>同型練習 · 改自 老師課程講義 · CH6 例 5。圖 E6.6 在預覽第 53 頁，頁面標有「進四甲」，解題在第 54–57 頁。</p><p>依課程解答取 β = 100、Vₑᵦ = 0.7 V、Vₑ꜀(sat) = 0.2 V。</p><p>PNP 的 V꜀꜀ = 12 V，基極由上下各 20 kΩ 分壓。射極透過 5 kΩ 接到 12 V，集極透過 5 kΩ 接地。求 I꜀、V꜀、Vₑ。</p><details><summary>提示 1</summary>主動區的基極迴路不含 R꜀，所以可先沿用主動區試算的 Iᵦ。</details><details><summary>提示 2</summary>只在 V꜀ = I꜀R꜀ 代入新值，再檢查工作區。</details>",
    "sol": "<p>基極有分壓網路，先化成戴維寧等效。 基極等效仍是 6 V 和 10 kΩ，先重新驗證主動區。</p><p>主動區令 Iₑ = 101Iᵦ，解得 Iᵦ = 5.3/515 mA，故 I꜀ ≈ 1.029 mA。</p><p>V꜀ ≈ 5.146 V，Vₑ ≈ 6.803 V，Vᵦ ≈ 6.103 V。集極低於基極，主動區假設成立。</p>",
    "deep": "<p>用新的 V꜀ 與 Vᵦ 比較，確認集極—基極接面有沒有反偏。</p>"
  },
  {
    "id": "6-5",
    "set": 6,
    "n": 5,
    "topic": "CH6 · BJT 特性及應用",
    "short": "NPN 的偏壓與工作區",
    "html": "<details style=\"margin:12px 0\"><summary style=\"cursor:pointer;color:#0676cf\">圖解推演 · NPN 的偏壓與工作區</summary><p>從左到右比較試算值與實際值，兩條線使用相同刻度。</p><input aria-label=\"圖解步驟\" type=\"range\" style=\"width:100%\" min=\"0\" max=\"3\" value=\"0\" oninput=\"Array.from(this.nextElementSibling.children).forEach((e,i)=>e.hidden=i!==this.valueAsNumber)\"><div><div ><svg role=\"img\" aria-label=\"試算 2 mA\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/></svg>試算 2 mA</div><div hidden><svg role=\"img\" aria-label=\"試算 2 mA → 實際 2 mA\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/><line x1=\"14\" y1=\"75\" x2=\"299\" y2=\"75\" stroke=\"#00887a\" stroke-width=\"2\"/></svg>試算 2 mA → 實際 2 mA</div><div hidden><svg role=\"img\" aria-label=\"試算 6 mA\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/></svg>試算 6 mA</div><div hidden><svg role=\"img\" aria-label=\"試算 6 mA → 實際 4.9 mA\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/><line x1=\"14\" y1=\"75\" x2=\"246.75\" y2=\"75\" stroke=\"#00887a\" stroke-width=\"2\"/></svg>試算 6 mA → 實際 4.9 mA</div></div></details><p>自編練習 · 用 NPN 練習主動區與飽和區判斷。教師版 CH6 例 4 的原電路為 PNP。</p><p>V꜀꜀ = 10 V　·　R꜀ = 2 kΩ　·　β = 100</p><p>NPN 射極接地，基極給定 Iᵦ = 20 μA。求集極電流 I꜀、V꜀ₑ 與工作區。若 Iᵦ 增為 60 μA，取 V꜀ₑ(sat) = 0.2 V，重算集極電流並判斷工作區。</p><details><summary>提示 1</summary>先假設主動區，以 I꜀ = βIᵦ 求集極電流。記得將 μA 換成 mA。</details><details><summary>提示 2</summary>沿集極迴路列 V꜀ₑ = V꜀꜀ − I꜀R꜀。若主動區估算的 I꜀ 超過負載所能供應的電流，改用飽和模型。</details>",
    "sol": "<p>20 μA × 100 = 2 mA，V꜀ₑ = 10 − 2 × 2 = 6 V，屬主動區。</p><p>60 μA 會預測 6 mA，但負載在飽和時只供 (10 − 0.2)/2 = 4.9 mA，因此落在飽和區。</p>",
    "deep": "<p>沿集極迴路列 V꜀ₑ = V꜀꜀ − I꜀R꜀。若主動區估算的 I꜀ 超過負載所能供應的電流，改用飽和模型。</p>"
  },
  {
    "id": "6-6",
    "set": 6,
    "n": 6,
    "topic": "CH6 · 戴維寧等效",
    "short": "比較基極負載",
    "html": "<details style=\"margin:12px 0\"><summary style=\"cursor:pointer;color:#0676cf\">圖解推演 · 忽略基極電流會差多少？</summary><p>從左到右比較試算值與實際值，兩條線使用相同刻度。</p><input aria-label=\"圖解步驟\" type=\"range\" style=\"width:100%\" min=\"0\" max=\"1\" value=\"0\" oninput=\"Array.from(this.nextElementSibling.children).forEach((e,i)=>e.hidden=i!==this.valueAsNumber)\"><div><div ><svg role=\"img\" aria-label=\"試算 1.3 mA\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/></svg>試算 1.3 mA</div><div hidden><svg role=\"img\" aria-label=\"試算 1.3 mA → 計入負載 1.0833 mA\" viewBox=\"0 0 320 110\" style=\"display:block;width:100%;max-width:520px\"><line x1=\"14\" y1=\"35\" x2=\"299\" y2=\"35\" stroke=\"#007aff\" stroke-width=\"2\"/><line x1=\"14\" y1=\"75\" x2=\"251.50000000000003\" y2=\"75\" stroke=\"#00887a\" stroke-width=\"2\"/></svg>試算 1.3 mA → 計入負載 1.0833 mA</div></div></details><p>自編題 · 期末題型與變化練習 §2 第 2 題。對照 CH6 預覽第 58 頁的忽略基極電流假設。</p><p>Vₜₕ = 2 V，Rₜₕ = 20 kΩ，Rₑ = 1 kΩ，Vᵦₑ = 0.7 V，β = 99</p><p>假設 NPN 在主動區。比較計入基極負載與忽略基極網路壓降時的射極電流。</p><details><summary>提示 1</summary>基極迴路列 Vₜₕ = IᵦRₜₕ + Vᵦₑ + IₑRₑ。</details><details><summary>提示 2</summary>用 Iᵦ = Iₑ/(β+1) 先解一次；再把 IᵦRₜₕ 設為零解一次。</details>",
    "sol": "<p>計入基極負載時，Iₑ = (2 − 0.7)/(1 + 20/100) ≈ 1.083 mA。</p><p>忽略基極網路壓降時，Iₑ ≈ (2 − 0.7)/1 = 1.3 mA，比計入負載的結果高 20%。</p>",
    "deep": "<p>用 Iᵦ = Iₑ/(β+1) 先解一次；再把 IᵦRₜₕ 設為零解一次。</p>"
  }
];
const GEN = {};
QUIZ.register({ ...{
  "id": "electronics-final",
  "title": "應用電子學期末考",
  "eyebrow": "115-1 · 期末習題室",
  "sets": [
    {
      "id": 6,
      "label": "第 6 章"
    }
  ],
  "formulas": [
    [
      "I꜀ = βIᵦ",
      "主動區試算",
      "CH6"
    ],
    [
      "Iₑ = I꜀ + Iᵦ",
      "電流守恆",
      "CH6"
    ],
    [
      "V꜀ = Vₑ − Vₑ꜀(sat)",
      "PNP 飽和",
      "CH6"
    ],
    [
      "Iₑ = (Vₜₕ − Vᵦₑ)/(Rₑ + Rₜₕ/(β+1))",
      "NPN 主動區",
      "CH6"
    ]
  ]
}, bank:BANK, gen:GEN });
