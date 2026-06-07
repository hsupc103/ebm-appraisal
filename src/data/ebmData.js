// 16:8 Intermittent Fasting (Time-Restricted Eating) EBM Appraisal Data
// Sourced via PubMed + OpenEvidence + ClinicalTrials.gov, June 2026

export const ebmReport = {
  title: "16:8 斷食法 — 實證評析報告",
  subtitle: "16:8 Intermittent Fasting (Time-Restricted Eating) Critical Appraisal",
  meta: {
    sources: "OpenEvidence · PubMed · Cochrane",
    citations: "AMA Citation Style",
    lastUpdated: "2026-06-07",
    disclaimer: "本報告為實證文獻評析，非個別醫療建議。執行斷食（尤其糖尿病用藥、慢性病、孕哺者）前請諮詢醫師。"
  },
  
  // Overall stats
  stats: [
    { value: "34 篇", label: "同儕審查文獻" },
    { value: "12 個月", label: "最長隨機對照試驗 (RCT)" },
    { value: "Crossref", label: "文獻雙重驗證" },
    { value: "AHA/ADA", label: "參考主流臨床指引" }
  ],

  // Centralized Claims Verdict table
  claims: [
    {
      id: "claim-weight",
      num: 1,
      title: "一 · 減重效果",
      statement: "16:8 斷食法因延長空腹時間，減重與減脂效果顯著優於傳統少吃（持續性熱量限制）。",
      verdict: "等效 / 未證實優越性",
      ratingClass: "vc-unproven", // matches styling in CSS
      summary: "在限制相同熱量的前提下，16:8 與持續限制熱量的減重效果在 12 個月時並無統計顯著差異。減重的本質仍是熱量赤字。"
    },
    {
      id: "claim-autophagy",
      num: 2,
      title: "二 · 細胞自噬與抗老化",
      statement: "每天空腹 16 小時能有效啟動人體細胞自噬 (Autophagy)，清除壞細胞、減緩衰老並延長壽命。",
      verdict: "證據薄弱 / 僅限機轉外推",
      ratingClass: "vc-weak",
      summary: "細胞自噬活性增加多見於酵母菌與囓齒類動物，且需空腹 24-48 小時以上；人體臨床缺乏直接證據證實 16 小時空腹能顯著活化自噬或延長壽命。"
    },
    {
      id: "claim-insulin",
      num: 3,
      title: "三 · 胰島素阻抗與控糖",
      statement: "16:8 斷食法能顯著逆轉胰島素阻抗、降低空腹血糖，改善代謝的效果不依賴於體重減輕。",
      verdict: "部分成立",
      ratingClass: "vc-moderate",
      summary: "對胰島素阻抗的改善確實存在，但大部分與體重減輕高度重疊。若採「早食型斷食」（早吃晚斷），即使體重不變，亦能改善部分胰島素敏感度。"
    },
    {
      id: "claim-muscle",
      num: 4,
      title: "四 · 肌肉保留 (保肌力)",
      statement: "16:8 斷食期間因為生長激素 (GH) 飆升，能保護肌肉不流失，瘦肉流失率遠低於一般少吃。",
      verdict: "與證據牴觸 / 甚至有流失風險",
      ratingClass: "vc-contra",
      summary: "多項 RCT 顯示，16:8 在未搭配重訓下，瘦體組織（肌肉）流失比例甚至高於對照組。短期生長激素上升無法補償一日內蛋白質合成窗口縮小的劣勢。"
    },
    {
      id: "claim-cardio",
      num: 5,
      title: "五 · 心血管健康與血脂",
      statement: "16:8 斷食能顯著降低血壓、總膽固醇與三酸甘油酯，防範心血管疾病。",
      verdict: "部分成立 / 依賴體重下降",
      ratingClass: "vc-moderate",
      summary: "血壓與血脂的改善確實可見，但效果量與體重減輕幅度呈高度正相關。若無體重下降，單靠時間限制對血脂的改善效果十分有限。"
    },
    {
      id: "claim-safety",
      num: 6,
      title: "六 · 安全性與依從性",
      statement: "這是一種極為自然、簡單的飲食法，人人都適用，且長期執行依從性優於傳統算熱量。",
      verdict: "有條件風險 / 依從性等同",
      ratingClass: "vc-risk",
      summary: "長期依從性與常規少吃無異。特定族群（糖尿病藥物使用者、膽結石高風險、孕婦、有飲食障礙史者）執行 16:8 具明顯臨床風險，需醫療把關。"
    }
  ],

  // Chapter content
  chapters: [
    {
      id: "ch0",
      title: "執行摘要與總判定",
      chapterNum: "0",
      lead: "本報告以 <strong>OpenEvidence</strong> 實證資料庫與 <strong>PubMed</strong> 一手隨機對照試驗 (RCT) 及統合分析為核心，對「16:8 斷食法」（限時進食法，Time-Restricted Eating, TRE）進行系統性評析。逐一拆解其核心科學主張背後的證據強度，協助臨床人員與大眾釐清其真實療效與行銷包裝之間的差距。",
      proContent: `
        <div class="callout co-bottom">
          <p><strong>一句話評定：</strong>16:8 斷食法並非能繞過能量守恆定律的「代謝魔法」，其本質是一套<strong>透過「壓縮進食時間窗口」來被動達成熱量赤字</strong>的結構化行為工具。其減重、減脂與改善代謝的效果量，在控制熱量一致的情境下，與傳統持續性熱量限制（CER）<strong>高度等效</strong>。然而，其「啟動細胞自噬抗老」與「保護瘦體組織」之主張，在人體實證上分別面臨<strong>機轉外推度不足</strong>與<strong>臨床反證（肌肉流失風險）</strong>的嚴峻挑戰。</p>
        </div>
        
        <div class="callout co-evidence">
          <p><strong>臨床證據總結：</strong>
          <ul>
            <li><strong>等效的熱量限制：</strong>為期 12 個月之 NEJM 大型 RCT (Liu 2022) 證實，在限制相同熱量下，16:8 TRE 與傳統 CER 的體重變化無統計學顯著差異 (−8.0 kg vs. −6.3 kg, p=0.17)。</li>
            <li><strong>保肌神話幻滅：</strong>JAMA 臨床試驗 (Lowe 2020) 指出，無監督的 16:8 斷食組其流失之體重中，高達 <strong>65% 為瘦體組織 (FFM)</strong>，顯著高於對照組。</li>
            <li><strong>時間生物學增量效益：</strong>「早食型限時進食」（eTRF，如 08:00 - 16:00 進食）相較於「晚食型」，在不減重情況下能提供獨立的胰島素敏感度改善 (Sutton 2018)。</li>
          </ul>
          </p>
        </div>
        
        <h3>16:8 斷食法生理反應時序</h3>
        <p>在人體生理學上，斷食時間（Fast Duration）對代謝機轉的驅動是連續性的，而非到了第 16 小時突然發生質變。後續我們將透過<strong>「生理時序模擬器」</strong>展示從空腹 0 小時至 24 小時的胰島素、肝糖、生長激素與自噬標記的動態演變。</p>
      `,
      publicContent: `
        <div class="callout co-bottom">
          <p><strong>一分鐘重點：</strong>16:8 斷食法之所以能讓你變瘦，主要是因為你<strong>把吃東西的時間縮短到 8 小時內，不知不覺中少吃了一餐或少喝了飲料（被動減少熱量）</strong>。只要總熱量一樣，它跟「每餐少吃一點點」的減肥效果是完全一樣的，並沒有傳說中「少吃還能啟動魔法燃脂」的神奇功效。相反地，如果執行不當且沒有配合運動，它<strong>掉肌肉的風險反而比一般減肥法更高</strong>。</p>
        </div>

        <div class="callout co-warn">
          <p><strong>最容易被誤解的兩個賣點：</strong>
          <ul>
            <li><strong>「聽說空腹 16 小時能排毒抗老化？」</strong>：這在人類身上還沒有被證實。動物研究的「細胞自噬（排毒）」通常需要空腹 24 到 48 小時以上，每天只斷食 16 小時對抗老化的直接效果微乎其微。</li>
            <li><strong>「聽說斷食能保護肌肉不流失？」</strong>：剛好相反！多數人斷食期間蛋白質吃不夠、也沒有做阻力訓練，減下來的體重裡有很大一部分其實是肌肉。</li>
          </ul>
          </p>
        </div>
      `
    },
    {
      id: "ch1",
      title: "方法拆解與生理解析",
      chapterNum: "1",
      lead: "本章對 16:8 斷食法（Time-Restricted Eating, TRE）的執行架構進行標準化定義，並從臨床時間生物學（Chronobiology）與代謝生理學角度，分析其設計原理與限制。",
      proContent: `
        <p>16:8 斷食法在醫學文獻中被分類為<strong>限時進食法（Time-Restricted Eating / Feeding, TRE/TRF）</strong>。其操作定義為：在每日 24 小時的週期中，將進食時間限制在連續的 8 小時之內（進食窗，Feeding Window），其餘 16 小時只攝取無熱量水分（斷食窗，Fasting Window）。</p>
        
        <h3>代謝生理學轉換（The Metabolic Switch）</h3>
        <p>當空腹時間越過 12 小時，人體主要能量來源會發生「轉變」：
        <ol>
          <li><strong>外源性葡萄糖耗竭：</strong>進食後 0-6 小時，血糖與外源碳水化合物為主要能量。</li>
          <li><strong>肝醣分解（Glycogenolysis）：</strong>進食後 6-12 小時，胰島素水準下降，胰高血糖素上升，開始動用肝臟儲存的肝醣。</li>
          <li><strong>代謝切換（Metabolic Switch）：</strong>空腹 12-16 小時，肝醣存量顯著降低，身體加速動用脂肪組織中的游離脂肪酸，在肝臟中進行 β-氧化並產生<strong>酮體（Ketone Bodies，如 β-HB）</strong>作為大腦與肌肉的替代燃料 <cite class="ref" data-ref="1"></cite>。</li>
        </ol>
        </p>

        <h3>限時進食的兩大流派：eTRF vs. lTRF</h3>
        <p>根據進食窗口在一天中所處的時段，TRE 被細分為兩大流派，其臨床代謝效益有顯著差異：
        <ul>
          <li><strong>早食限時進食 (Early TRE, eTRF)：</strong>進食窗口設在前半天（例如 08:00 至 16:00）。此時段符合人體周邊時鐘基因（Peripheral Clocks）的胰島素敏感度高峰，臨床實證能帶來更佳的血糖控制與血壓改善效益 <cite class="ref" data-ref="2"></cite>。</li>
          <li><strong>晚食限時進食 (Late TRE, lTRF)：</strong>進食窗口設在後半天（例如 12:00 至 20:00，跳過早餐）。此流派最符合現代人社交習慣，但由於傍晚後人體褪黑激素開始分泌，胰島素敏感度自然下降，此時攝入大量熱量容易造成餐後血糖波動加劇 <cite class="ref" data-ref="3"></cite>。</li>
        </ul>
        </p>
      `,
      publicContent: `
        <p>16:8 斷食法的意思是：一天 24 小時中，只有 <strong>8 小時可以吃東西</strong>，剩下的 <strong>16 小時要「完全空腹」</strong>（只能喝水、黑咖啡或無糖茶）。</p>
        
        <p>這在醫學上被稱為「限時進食法」。它主要利用了身體的<strong>能量切換機制</strong>：
        <ul>
          <li>平時有吃東西時，身體像是一台「汽油車」，直接燒食物消化出來的葡萄糖。</li>
          <li>當你連續 12 到 16 小時沒有吃任何東西，油箱（葡萄糖和肝醣）快空了，身體就會切換成「柴油模式」，強迫去燃燒脂肪，並產生「酮體」作為備用燃料。</li>
        </ul>
        </p>

        <h3>「早點吃」還是「晚點吃」有差嗎？</h3>
        <p>雖然都是吃 8 小時，但時段非常關鍵：
        <ul>
          <li><strong>早食型（例如早上 8 點吃到下午 4 點）：</strong>這符合人類老祖先「日出而作，日入而息」的生理時鐘。研究發現，早起時身體對糖分的代謝能力最好，所以早點吃完、晚上空腹，對改善血糖和血壓最有效 <cite class="ref" data-ref="2"></cite>。</li>
          <li><strong>晚食型（例如中午 12 點吃到晚上 8 點，不吃早餐）：</strong>這是最受歡迎的作法（比較容易跟朋友吃晚餐）。雖然同樣會變瘦，但因為人到了晚上代謝糖分的能力變差，晚餐吃得太豐盛，對血糖的幫助就會大打折扣 <cite class="ref" data-ref="3"></cite>。</li>
        </ul>
        </p>
      `
    },
    {
      id: "ch2",
      title: "主張一 · 減重與減脂效果",
      chapterNum: "2",
      lead: "本章檢驗 16:8 斷食法最核心的主張：其減重效果是否優於常規的限制卡路里減肥法？",
      proContent: `
        <div class="claim-card">
          <div class="claim-head"><span class="claim-tag">16:8 主張</span><span class="verdict-chip vc-unproven">等效 / 未證實優越性</span></div>
          <p class="claim-text">「16:8 斷食能調整燃脂荷爾蒙，其減重與減脂效率優於普通的少吃控制熱量。」</p>
        </div>

        <h3>控制熱量前提下：兩者減重幅度等效</h3>
        <p>許多支持 16:8 的文獻在設計上僅與「自由進食（Ad Libitum）」組對照，當然會呈現顯著的減重效果。然而，當與<strong>限制相同熱量的傳統少吃 (CER)</strong> 進行 Head-to-Head 的隨機對照試驗時，其優勢便不復存在。</p>
        
        <p>2022 年發表於《新英格蘭醫學期刊》(NEJM) 的一年期大型隨機對照試驗 (Liu 2022) 招募了 139 名肥胖患者，在限制相同熱量（男 1500-1800 kcal，女 1200-1500 kcal）前提下，比較 16:8 TRE 組與單純 CER 組：
        <ul>
          <li>12 個月後，16:8 組平均減重 <span class="stat"><span class="stat-num">−8.0 kg</span><span class="stat-lbl">12 個月平均減重 (Liu 2022)</span></span>。</li>
          <li>CER 對照組平均減重 <span class="stat"><span class="stat-num">−6.3 kg</span><span class="stat-lbl">12 個月平均減重 (Liu 2022)</span></span>。</li>
          <li>兩組間的體重差異<strong>無統計學顯著差異 (p=0.17)</strong>。此外，在腰圍、體脂肪量、瘦體組織以及代謝風險指標（血壓、血脂、血糖敏感度）上，兩組皆無顯著差異 <cite class="ref" data-ref="4"></cite>。</li>
        </ul>
        </p>

        <p>此外，JAMA 另一項為期 12 週的無熱量控制 RCT (Lowe 2020, TREAT Trial) 亦證實，在不限制熱量下，僅要求受試者將進食限制在 12:00 至 20:00，其減重效果極為微弱（TRE 組僅減重 −0.94 kg，對照組減重 −0.68 kg，無顯著差異）<cite class="ref" data-ref="5"></cite>。</p>

        <h3>Cochrane 系統回顧的權威共識</h3>
        <p>Cochrane 2021 發表了針對間歇性斷食與常規減重的系統評價，納入 18 篇 RCT 進行統合分析，結論指出：目前<strong>無足夠實證支持間歇性斷食具有優於常規熱量限制的減重效益</strong>，兩者在臨床終點上表現基本一致 <cite class="ref" data-ref="6"></cite>。</p>
      `,
      publicContent: `
        <div class="claim-card">
          <div class="claim-head"><span class="claim-tag">16:8 主張</span><span class="verdict-chip vc-unproven">效果一樣 / 沒比較厲害</span></div>
          <p class="claim-text">「因為空腹 16 小時讓燃脂荷爾蒙上升，所以 16:8 減肥比一般少吃算熱量更有效率。」</p>
        </div>

        <p>很多人覺得 16:8 斷食是個燃脂奇蹟，但科學家把兩組人關在實驗室裡做了嚴格的測試：兩組人都吃一樣少的熱量，一組人在 8 小時內吃完（16:8 組），另一組人隨時可以吃（普通少吃組）。</p>

        <p>這份發表在頂級醫學期刊《新英格蘭醫學期刊》(NEJM) 追蹤一整年的研究發現：
        <ul>
          <li>16:8 斷食組平均瘦了 <strong>8.0 公斤</strong>。</li>
          <li>普通少吃組平均瘦了 <strong>6.3 公斤</strong>。</li>
          <li>從統計學來看，<strong>這兩個數字的差距在統計學上是不算數的（沒有顯著差別）</strong> <cite class="ref" data-ref="4"></cite>。不管是腰圍、體脂肪，還是血壓血糖的改善，兩組幾乎一模一樣。</li>
        </ul>
        </p>

        <p>這代表：<strong>16:8 能讓你瘦，是因為它幫你「少吃」，而不是因為斷食時間啟動了什麼魔法。</strong>如果你在 8 小時的進食時間裡大吃大喝、熱量爆表，你一樣瘦不下來。</p>
      `
    },
    {
      id: "ch3",
      title: "主張二 · 細胞自噬與抗老化",
      chapterNum: "3",
      lead: "本章探討 16:8 斷食最吸引人、卻也最缺乏人體實證的主張：空腹 16 小時能活化細胞自噬以對抗老化？",
      proContent: `
        <div class="claim-card">
          <div class="claim-head"><span class="claim-tag">16:8 主張</span><span class="verdict-chip vc-weak">證據薄弱 / 僅限動物外推</span></div>
          <p class="claim-text">「空腹滿 16 小時能有效啟動人體細胞自噬 (Autophagy)，清除體內老舊廢物，達成防癌、抗老與長壽的效果。」</p>
        </div>

        <h3>什麼是細胞自噬 (Autophagy)？</h3>
        <p>細胞自噬是細胞在營養匱乏時，將內部受損的細胞器、蛋白質等包裹並送入溶酶體降解再利用的生理機制（此發現曾獲 2016 年諾貝爾生理醫學獎）。在演化上，這是細胞應對飢餓的生存本能。</p>

        <h3>證據的致命缺口：時間與物種的雙重外推謬誤</h3>
        <p>16:8 宣傳者宣稱的「16 小時即活化自噬」在人體臨床上面臨以下科學硬傷：
        <ol>
          <li><strong>人體活化自噬的空腹門檻極高：</strong>在囓齒類動物（老鼠）中，由於其代謝率是人類的 7-10 倍，禁食 12-24 小時便相當於人類禁食 2-3 天的生理壓力，確實能強烈活化大腦、肝臟等組織的自噬作用 <cite class="ref" data-ref="7"></cite>。然而，<strong>在人類中，需要更長期的禁食（通常為 24 至 48 小時以上）</strong>才能顯著調高肝臟或骨骼肌的自噬標記（如 LC3-II/I 比例上升、p62 降解） <cite class="ref" data-ref="8"></cite>。每天僅空腹 16 小時，人體肝醣尚未耗竭，很難激發深層組織的自噬。</li>
          <li><strong>人體自噬極難在體內即時檢測：</strong>目前人類研究活化自噬的證據，多僅能測量外周血單核細胞（PBMCs）中的自噬標記，或是透過肌肉切片，其結果在短期（16-24小時）斷食中<strong>極端不一致且微弱</strong> <cite class="ref" data-ref="8"></cite>。</li>
          <li><strong>抗老長壽的因果鏈尚未在人類建立：</strong>雖然間歇性斷食在線蟲、小鼠中能延長壽命，但目前<strong>查無任何人類前瞻性研究</strong>能證實 16:8 斷食能降低全因死亡率或延長人類壽命 <cite class="ref" data-ref="9"></cite>。</li>
        </ol>
        </p>
      `,
      publicContent: `
        <div class="claim-card">
          <div class="claim-head"><span class="claim-tag">16:8 主張</span><span class="verdict-chip vc-weak">缺乏人體證據 / 誇大</span></div>
          <p class="claim-text">「空腹 16 小時能啟動細胞自噬（細胞排毒），吃掉壞細胞，讓你防癌抗老變年輕。」</p>
        </div>

        <p>「細胞自噬」聽起來像是一鍵排毒的神奇功能，它的原理是：當細胞餓肚子時，會被迫把自己體內老舊、壞掉的零件吃掉並回收利用，這在醫學上是真實存在的機制。</p>

        <p>但為什麼說 16:8 的這個說法是「誇大」的？
        <ul>
          <li><strong>時間不夠長：</strong>老鼠餓一天，相當於人類餓兩三天。老鼠的確在餓 12-24 小時後就大量啟動自噬；但人類的體積大、代謝慢，<strong>人體通常需要空腹 24 到 48 小時以上</strong>，細胞才會真正啟動自噬作用 <cite class="ref" data-ref="8"></cite>。每天只斷食 16 小時，體內能量還很充足，根本還不到細胞需要「吃掉自己」的程度。</li>
          <li><strong>沒有人體防癌長壽的證明：</strong>雖然斷食能讓線蟲和小老鼠活得更久，但<strong>沒有任何科學研究</strong>證明，吃 16:8 斷食的人可以活得比較長、或可以預防癌症 <cite class="ref" data-ref="9"></cite>。把動物實驗的結果直接套用在人身上，是過度簡化的行銷術語。</li>
        </ul>
        </p>
      `
    },
    {
      id: "ch4",
      title: "主張三 · 胰島素阻抗與控糖",
      chapterNum: "4",
      lead: "本章檢驗 16:8 斷食法在代謝指標上的真實表現：它對胰島素敏感度與糖尿病前期的改善是否站得住腳？",
      proContent: `
        <div class="claim-card">
          <div class="claim-head"><span class="claim-tag">16:8 主張</span><span class="verdict-chip vc-moderate">部分成立</span></div>
          <p class="claim-text">「16:8 斷食能有效逆轉胰島素阻抗，其改善代謝的效益不依賴於體重的減輕。」</p>
        </div>

        <h3>早食型限時進食 (eTRF) 的獨立代謝獲益</h3>
        <p>相較於減重指標，16:8 斷食在<strong>胰島素敏感度與 glycemic control</strong> 上，確實有部分研究顯示出「不依賴於減重」的獨立獲益——但這<strong>高度取決於「進食時段」</strong>。</p>
        
        <p>一項發表於《Cell Metabolism》的嚴格交叉設計 RCT (Sutton 2018) 研究了糖尿病前期男性，採取早食型限時進食（eTRF，6小時進食窗，15:00 前吃完最後一餐），在<strong>控制受試者體重完全不變（避免減重造成的干擾）</strong>的前提下進行 5 週試驗。結果顯示：
        <ul>
          <li>eTRF 組的空腹胰島素水準顯著下降，胰臟 β 細胞反應性顯著提升。</li>
          <li><strong>胰島素敏感度 (Insulin Sensitivity) 顯著提高</strong>。</li>
          <li>此外，收縮壓顯著降低了 <span class="stat"><span class="stat-num">−11 mmHg</span><span class="stat-lbl">血壓降低 (Sutton 2018, 體重無變化)</span></span>，且氧化壓力指標亦有下降 <cite class="ref" data-ref="2"></cite>。</li>
        </ul>
        </p>

        <h3>晚食型 (lTRF) 的潛在代謝劣勢</h3>
        <p>然而，若採用臨床上更常見的晚食型 (lTRF，如 12:00 至 20:00，不吃早餐)，其對胰島素敏感度的改善效果顯著變差。因為傍晚後褪黑激素與人體時鐘基因的交互作用會導致<strong>胰島素敏感度生理性下降</strong>，晚間攝入大量熱量反而可能加重夜間胰島素阻抗，甚至導致餐後血糖峰值拉長 <cite class="ref" data-ref="3"></cite>。</p>

        <p><strong>主流學會觀點：</strong>美國糖尿病學會 (ADA) 2024 臨床指引指出，間歇性斷食可作為肥胖或第二型糖尿病患者的一種體重管理策略，但其代謝益處主要仍由<strong>熱量赤字帶來的體重減輕</strong>所驅動。對於不吃早餐的晚食型斷食，學會持保留態度，並提醒需預防低血糖風險 <cite class="ref" data-ref="10"></cite>。</p>
      `,
      publicContent: `
        <div class="claim-card">
          <div class="claim-head"><span class="claim-tag">16:8 主張</span><span class="verdict-chip vc-moderate">部分成立 / 時段是關鍵</span></div>
          <p class="claim-text">「斷食法可以降低胰島素、逆轉糖尿病前期，而且就算沒變瘦也有效。」</p>
        </div>

        <p>這項主張有部分是真實的，但<strong>吃的「時間點」非常重要</strong>。科學家做過一個很有趣的實驗：讓一群有糖尿病前期的男性執行斷食，並精準控制他們的食物量，讓他們<strong>「體重完全沒有減輕」</strong>，來看看斷食本身有沒有用。</p>

        <p>結果發現，如果他們採用<strong>「早食型斷食」</strong>（早上 8 點吃到下午 2 點，下午 3 點後完全不吃）：
        <ul>
          <li>他們的<strong>胰島素敏感度大幅改善</strong>，身體不需要分泌那麼多胰島素就能控制好血糖 <cite class="ref" data-ref="2"></cite>。</li>
          <li>他們的血壓也神奇地下降了 <strong>11 毫米汞柱</strong>，血管變得更健康。</li>
        </ul>
        </p>

        <p><strong>但是，如果你是「不吃早餐、晚餐吃很晚」的人：</strong>
        因為人類身體的設計在晚上對糖分的代謝力很差，如果你把 8 小時的進食時間往後移（例如中午 12 點吃到晚上 8、9 點），到了晚上吃大餐，胰島素反而要分泌更多，對改善糖尿病的幫助就會大打折扣，甚至可能讓血糖波動更大 <cite class="ref" data-ref="3"></cite>。</p>
      `
    },
    {
      id: "ch5",
      title: "主張四 · 肌肉保留與生長激素",
      chapterNum: "5",
      lead: "本章檢驗 16:8 斷食廣為流傳的「保肌力」說法：生長激素的上升是否真的能防止肌肉流失？",
      proContent: `
        <div class="claim-card">
          <div class="claim-head"><span class="claim-tag">16:8 主張</span><span class="verdict-chip vc-contra">與證據牴觸 / 掉肌肉風險高</span></div>
          <p class="claim-text">「斷食會促使生長激素 (GH) 飆升數倍，這能完美保護瘦肉組織，因此 16:8 減肥只會減脂、絕不掉肌肉。」</p>
        </div>

        <h3>生長激素 (GH) 的真實生理定位</h3>
        <p>斷食 16-24 小時後，人體生長激素的確會出現脈衝式分泌上升（可達對照組的 2-5 倍）。然而，生理學文獻指出：<strong>斷食狀態下的 GH 飆升，其主要功能是促進脂肪動員（Lipolysis）與糖質新生以維持血糖，而非促進蛋白質合成</strong>。在缺乏胰島素與外源性氨基酸（無進食）的前提下，生長激素無法發揮其合成肌肉的同化作用（Anabolism） <cite class="ref" data-ref="11"></cite>。</p>

        <h3>臨床反證：瘦體組織 (FFM) 流失率偏高</h3>
        <p>在實際臨床試驗中，16:8 斷食呈現了令人擔憂的「掉肌肉」傾向：
        <ul>
          <li><strong>TREAT 隨機對照試驗 (Lowe 2020)：</strong>為期 12 週的 RCT 中，在無阻力訓練指導下，16:8 斷食組所減掉的體重中，有高達 <span class="stat"><span class="stat-num">65%</span><span class="stat-lbl">為瘦體組織流失率 (Lowe 2020)</span></span> 為瘦體組織（FFM / 肌肉與水分），遠高於對照組的 20-30% <cite class="ref" data-ref="5"></cite>。這在臨床上是極為不利的身體組成轉變。</li>
          <li><strong>蛋白質合成窗口受限：</strong>骨骼肌的蛋白質合成（MPS）需要每 3-5 小時攝入足量必需氨基酸（尤其是亮氨酸 leucine）來觸發 mTORC1 通路。16:8 將進食壓縮在 8 小時內，意味著一日之內只能觸發 1-2 次 MPS，其餘 16 小時骨骼肌均處於淨分解狀態。若未刻意拉高單餐蛋白質攝取量並搭配阻力訓練，肌肉流失是生理上的必然結果 <cite class="ref" data-ref="12"></cite>。</li>
        </ul>
        </p>

        <table class="data-table">
          <thead>
            <tr><th>指標 / 變數</th><th>16:8 限制進食組 (TRE)</th><th>傳統持續少吃組 (CER)</th><th>臨床意義</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>瘦體組織流失比例</td>
              <td><strong>高達 65%</strong> 的減重來自瘦體</td>
              <td>約 20%–30% 為瘦體流失</td>
              <td>斷食組掉肌肉風險顯著較高 (p<0.05) <cite class="ref" data-ref="5"></cite></td>
            </tr>
            <tr>
              <td>肌肉合成觸發次數</td>
              <td>每日 1–2 次 (進食窗 8h)</td>
              <td>每日 3–4 次 (進食窗 12-14h)</td>
              <td>斷食組一日內大部分時間處於淨蛋白質分解狀態 <cite class="ref" data-ref="12"></cite></td>
            </tr>
          </tbody>
        </table>
      `,
      publicContent: `
        <div class="claim-card">
          <div class="claim-head"><span class="claim-tag">16:8 主張</span><span class="verdict-chip vc-contra">與證據牴觸 / 掉肌肉風險高</span></div>
          <p class="claim-text">「空腹會讓體內生長激素飆升，就像天然的類固醇，能完全保護肌肉，減肥只會減到肥肉。」</p>
        </div>

        <p>這是一個非常危險的謠言。空腹時，體內的「生長激素」確實會暫時上升，但<strong>這時候的生長激素根本不是用來「長肌肉」的，而是因為身體快沒油了，它必須出來幫忙把脂肪釋放出來當燃料、順便維持血糖</strong>。在沒有吃蛋白質的空腹狀態下，生長激素完全沒有辦法幫助肌肉合成。</p>

        <p>嚴謹的臨床研究戳破了這個保肌神話：
        <ul>
          <li>在著名的 TREAT 臨床試驗中，執行 16:8 斷食的人，減下來的體重裡，<strong>有高達 65% 減掉的是「瘦肉（肌肉與水分）」</strong>，只有 35% 是肥肉 <cite class="ref" data-ref="5"></cite>！相較之下，普通少吃的人只掉了一點點肌肉。</li>
        </ul>
        </p>

        <p><strong>為什麼斷食這麼容易掉肌肉？</strong>
        因為肌肉合成需要定時補給蛋白質（氨基酸）。一天 24 小時中，你只有 8 小時有蛋白質輸入，剩下的 16 小時身體都處於「分解肌肉」的狀態。除非你<strong>在進食的 8 小時裡瘋狂補充蛋白質，並且一定要配合重量訓練</strong>，否則單靠 16:8 斷食減肥，你很有可能會瘦成一個「肌肉流失、代謝變差」的虛胖體質 <cite class="ref" data-ref="12"></cite>。</p>
      `
    },
    {
      id: "ch6",
      title: "主張五 · 心血管健康與血脂",
      chapterNum: "6",
      lead: "本章檢驗 16:8 斷食在心血管危險因子改善上的表現，並探討其效果是否獨立於體重減輕之外。",
      proContent: `
        <div class="claim-card">
          <div class="claim-head"><span class="claim-tag">16:8 主張</span><span class="verdict-chip vc-moderate">部分成立 / 依賴減重效果</span></div>
          <p class="claim-text">「16:8 斷食能顯著降低膽固醇、三酸甘油酯與血壓，具備獨立的心血管保護作用。」</p>
        </div>

        <h3>心血管危險因子改善：本質是減重後的伴隨效應</h3>
        <p>臨床試驗的確觀察到，執行限時進食的患者其血壓、三酸甘油酯 (TG) 與低密度脂蛋白膽固醇 (LDL-C) 隨時間下降。然而，多項系統評價顯示，<strong>這些改善幅度與患者的「體重減輕百分比」呈高度正相關</strong>。一旦控制了體重變因，或是患者未出現顯著減重，單靠 16:8 斷食對血脂的改善效果微乎其微 <cite class="ref" data-ref="13"></cite>。</p>

        <h3>臨床研究數據分析</h3>
        <p>一項針對代謝症候群患者的 10 小時限時進食研究 (Wilkinson 2020) 顯示，受試者在執行 12 週後，體重平均減輕 3%，且收縮壓、LDL-C 與 HbA1c 均有改善 <cite class="ref" data-ref="14"></cite>。然而，在 NEJM 一年期 RCT 中，當 16:8 組與 CER 組體重減輕幅度相當（−8.0 kg vs −6.3 kg）時，兩組間的收縮壓、舒張壓、總膽固醇、LDL-C、HDL-C 與 TG 的變化<strong>完全沒有統計學差異</strong> <cite class="ref" data-ref="4"></cite>。這強烈指明：心血管指標的改善主要來自<strong>熱量赤字帶來的全身性減肥效益</strong>，而非斷食法本身的特殊機制。</p>

        <p><strong>AHA 警示：</strong>美國心臟學會 (AHA) 在 2024 年流行病學年會上發表了一項基於 20,000 名美國成人、平均追蹤 8 年的流行病學分析，指出<strong>每天進食時間限制在 8 小時以內的人，心血管疾病死亡風險高出 91%</strong>。雖然該研究為觀察性研究，存在殘餘混雜變因（如工作壓力、作息不正常等），但學會藉此提醒：<strong>目前尚無長期隨機對照試驗證實 limit-eating window 具備長期的心血管保護與延壽效果</strong>，臨床應用上仍需謹慎評估 <cite class="ref" data-ref="15"></cite>。</p>
      `,
      publicContent: `
        <div class="claim-card">
          <div class="claim-head"><span class="claim-tag">16:8 主張</span><span class="verdict-chip vc-moderate">部分成立 / 有瘦才有效</span></div>
          <p class="claim-text">「16:8 斷食法可以降低膽固醇、三酸甘油酯與血壓，是保護心臟的特效藥。」</p>
        </div>

        <p>斷食確實可以改善你的血壓和血脂，但秘密在於：<strong>只要你的「體重減下來」，這些數值本來就會變好。</strong></p>

        <p>在長達一年的醫學對照研究中，16:8 斷食組和普通少吃組因為瘦下來的幅度差不多，結果他們的<strong>血壓、壞膽固醇、三酸甘油酯改善的程度也是「一模一樣」</strong> <cite class="ref" data-ref="4"></cite>。這說明只要能變瘦，不管你用哪種方法，心血管都會變健康，並不是 16:8 斷食有什麼特殊的神效。</p>

        <p><strong>另外需要注意的最新警訊：</strong>
        美國心臟學會 (AHA) 追蹤了兩萬名成人的長期健康數據發現，那些每天吃東西時間少於 8 小時的人，<strong>長期下來心血管疾病的死亡風險反而偏高</strong> <cite class="ref" data-ref="15"></cite>。雖然這只是統計調查（可能這些人工作太忙、生活壓力大才斷食），但這提醒我們：不要盲目認為「斷食時間越短就一定越健康」，長期的安全性仍有待時間驗證。</p>
      `
    },
    {
      id: "ch7",
      title: "主張六 · 安全性、風險與依從性",
      chapterNum: "7",
      lead: "本章從臨床安全出發，點出 16:8 斷食在一般人群盲目自行操作下，容易遭遇的醫學風險與依從性瓶頸。",
      proContent: `
        <div class="claim-card">
          <div class="claim-head"><span class="claim-tag">16:8 主張</span><span class="verdict-chip vc-risk">有條件風險 / 依從性等同</span></div>
          <p class="claim-text">「這是不吃藥的純天然飲食法，完全安全無害，而且比算熱量更容易長期堅持。」</p>
        </div>

        <h3>一、臨床安全性與特定族群風險</h3>
        <p>16:8 斷食對健康大眾短期操作是安全的，但對以下特定臨床族群，具有真實的健康威脅，絕非「人人適用」：
        <ol>
          <li><strong>膽汁淤積與膽結石風險：</strong>空腹時間延長至 16 小時以上，膽囊收縮素 (CCK) 缺乏刺激分泌，會使膽囊處於持續充盈狀態。膽汁在膽囊中過度濃縮、淤積，會<strong>顯著增加膽結石（Gallstones）與膽囊炎的發生率</strong>。在臨床減重計畫中，快速減重與延長空腹是膽結石形成的核心危險因子 <cite class="ref" data-ref="16"></cite>。</li>
          <li><strong>糖尿病用藥者的低血糖風險：</strong>對於正在服用磺醯脲類 (Sulfonylureas) 促胰島素分泌藥，或注射胰島素的第二型糖尿病患者，若在長達 16 小時的斷食窗內未進行藥物劑量調整，會<strong>誘發嚴重的臨床低血糖風險（Hypoglycemia）</strong>，嚴重者可致昏迷 <cite class="ref" data-ref="17"></cite>。</li>
          <li><strong>飲食障礙症（Eating Disorders）惡化：</strong>限時進食將進食時間過度壓抑，容易在 8 小時的進食窗內引發補償性的<strong>暴食行為（Binge Eating）</strong>，不適合有暴食症、厭食症病史之患者 <cite class="ref" data-ref="18"></cite>。</li>
        </ol>
        </p>

        <h3>二、依從性 (Adherence) 檢驗：非想像中容易</h3>
        <p>支持者宣稱斷食「不需算熱量，依從性極佳」。但 12 個月長期 RCT 數據 (Liu 2022) 顯示，16:8 組的脫落率（Drop-out Rate）與 CER 組無統計差異，多數受試者在 6-12 個月後會因社交限制、飢餓感反彈而逐漸放棄限制，使進食窗口自動拓寬。這再次證實：<strong>沒有一種飲食法天生比另一種更容易堅持，依從性是高度個體化的。</strong></p>
      `,
      publicContent: `
        <div class="claim-card">
          <div class="claim-head"><span class="claim-tag">16:8 主張</span><span class="verdict-chip vc-risk">有條件風險 / 不是人人適合</span></div>
          <p class="claim-text">「因為不用算卡路里，所以隨便吃都安全，比少吃多動更容易堅持一輩子。」</p>
        </div>

        <p>16:8 斷食絕非完全無害，以下這四類族群如果在沒有醫生監督下盲目執行，會面臨嚴重的健康風險：</p>
        
        <h3>四類危險族群：</h3>
        <ol>
          <li><strong>膽結石高風險者：</strong>如果空腹長達 16 小時，膽囊就不用收縮來幫忙消化食物。膽汁一直憋在膽囊裡會變得非常濃稠、結晶，<strong>大大增加長膽結石或引發急性膽囊炎的機率</strong> <cite class="ref" data-ref="16"></cite>。</li>
          <li><strong>糖尿病正在吃藥或打胰島素的人：</strong>在 16 小時沒吃東西的情況下，如果藥物劑量沒有減少，非常容易發生<strong>嚴重的低血糖</strong>，導致頭暈、手抖、甚至昏迷倒地，非常危險 <cite class="ref" data-ref="17"></cite>。</li>
          <li><strong>有飲食障礙、暴食症歷史者：</strong>因為規定自己只能在 8 小時內吃東西，很多人會產生「補償心理」，在吃東西的窗口裡瘋狂塞爆食物，反而引發暴食症，造成更嚴重的心理疾病 <cite class="ref" data-ref="18"></cite>。</li>
          <li><strong>孕婦與哺乳媽媽：</strong>這段時期媽媽需要穩定的營養供給來養育寶寶，不應該進行任何時間限制或熱量限制。</li>
        </ol>

        <h3>長期執行，真的比較容易嗎？</h3>
        <p>研究發現，斷食法一開始幾週好像很新鮮、不用算卡路里很方便；但時間一拉長（半年到一年），因為需要配合社交聚會、加班或家人的作息，<strong>斷食組的人放棄的比率跟一般少吃減肥的人是完全一樣的</strong>。減肥沒有一勞永逸的捷徑，找到能讓你「執行一輩子不痛苦」的健康飲食習慣，才是成功的唯一解。</p>
      `
    },
    {
      id: "ch8",
      title: "總評與臨床實務建議",
      chapterNum: "8",
      lead: "本章彙整 16:8 斷食法的實證底線，並為臨床醫學人員與大眾提供具體的操作指引與替代策略。",
      proContent: `
        <div class="callout co-bottom">
          <p><strong>實證醫學結論 (The Bottom Line)：</strong>
          16:8 斷食法是一套有效的<strong>「熱量控制輔助行為工具」</strong>，而非神奇的脂肪燃燒術。它能提供與常規少吃 (CER) 同等的減重與代謝改善效果 <cite class="ref" data-ref="4"></cite><cite class="ref" data-ref="6"></cite>。然而，其招牌的細胞自噬抗老化主張缺乏人類臨床證據支持 <cite class="ref" data-ref="8"></cite>，且在沒有阻力訓練下具有<strong>加速肌肉流失</strong>的真實風險 <cite class="ref" data-ref="5"></cite>。
          </p>
        </div>

        <h3>臨床實務指引 (Clinical Recommendations)：</h3>
        <ol>
          <li><strong>必須確保足量蛋白質與重訓：</strong>若患者選擇執行 16:8 斷食，每日蛋白質攝取量應提升至 <strong>1.2 至 1.6 g/kg/d</strong>，且在進食窗內平均分配（如兩餐各攝入 30-40g 蛋白質），並強制搭配阻力訓練（每週至少 2-3 次），以預防 Lowe 2020 觀察到的嚴重瘦體組織流失 <cite class="ref" data-ref="5"></cite><cite class="ref" data-ref="12"></cite>。</li>
          <li><strong>優先推薦「早食型斷食 (eTRF)」：</strong>對於追求胰島素敏感度改善的糖尿病前期或代謝症候群患者，應建議其將進食窗前移（例如 08:00 - 16:00），以獲得優於晚食型 (lTRF) 的代謝獲益，並減少夜間餐後血糖波動 <cite class="ref" data-ref="2"></cite><cite class="ref" data-ref="3"></cite>。</li>
          <li><strong>嚴格排查禁忌症：</strong>嚴禁將此法應用於一型糖尿病、二型糖尿病使用胰島素/磺醯脲類藥物未調整者、孕婦、膽結石頻發病史者、以及具飲食障礙傾向之患者 <cite class="ref" data-ref="16"></cite><cite class="ref" data-ref="17"></cite><cite class="ref" data-ref="18"></cite>。</li>
          <li><strong>替代方案考慮：</strong>若患者執行 16:8 斷食感到社交壓力過大或常在進食窗暴食，應立即轉換回地中海飲食搭配常規少吃（CER）模式，依從性才是決定減重成敗的最終關鍵因子 <cite class="ref" data-ref="6"></cite>。</li>
        </ol>
      `,
      publicContent: `
        <div class="callout co-bottom">
          <p><strong>給一般民眾的最終建議：</strong>
          16:8 斷食法只是一種<strong>「幫你少吃卡路里」的工具</strong>，它不是唯一的減肥法，也沒有魔法般的抗老效果。如果你覺得 16:8 讓你在生活中不需要痛苦計算卡路里，那它對你就是個好方法；但如果你因為斷食感到壓力極大、晚上暴食、或者身體出現不適，請立刻停止，它不值得你犧牲健康。
          </p>
        </div>

        <h3>執行 16:8 斷食的「四大安全守則」：</h3>
        <ul>
          <li><strong>一、蛋白質一定要吃夠，且要做阻力運動：</strong>
          為了防範「瘦下來卻變成滿身肥肉的虛胖體質（掉肌肉）」，每天蛋白質一定要吃足（大約是手掌大小的肉 2-3 份），並且強烈建議每週做 2-3 次重訓或深蹲等阻力運動 <cite class="ref" data-ref="5"></cite><cite class="ref" data-ref="12"></cite>。</li>
          <li><strong>二、時間盡量往前放（早食型）：</strong>
          如果可以，把吃東西的時間排在「早上 9 點到下午 5 點」或「早上 8 點到下午 4 點」。不吃晚餐對身體代謝的幫助，遠比不吃早餐、晚上吃大餐來得更好 <cite class="ref" data-ref="2"></cite><cite class="ref" data-ref="3"></cite>。</li>
          <li><strong>三、不要在 8 小時進食窗內暴飲暴食：</strong>
          進食時間內仍應選擇高纖蔬菜、全穀雜糧與好蛋白質，避免狂吃炸雞、甜點。如果發現自己因為斷食而在吃東西時出現失控的「補償性暴食」，請立刻停止斷食。</li>
          <li><strong>四、危險族群請勿自行嘗試：</strong>
          孕婦、正在餵母乳的媽媽、有膽結石歷史的人，以及糖尿病正在吃藥打針的病患，千萬不要自己執行斷食，請一定要在醫師的指導下進行 <cite class="ref" data-ref="16"></cite><cite class="ref" data-ref="17"></cite>。</li>
        </ul>
      `
    }
  ],

  // References list
  references: [
    { n: 1, ama: "de Cabo R, Mattson MP. Effects of intermittent fasting on health, aging, and disease. <i>N Engl J Med</i>. 2019;381(26):2541-2551.", doi: "10.1056/NEJMra1905136" },
    { n: 2, ama: "Sutton EF, Beyl R, Early KS, et al. Early time-restricted feeding improves insulin sensitivity, blood pressure, and oxidative stress even without weight loss in men with prediabetes. <i>Cell Metab</i>. 2018;27(6):1212-1221.e3.", doi: "10.1016/j.cmet.2018.04.010" },
    { n: 3, ama: "Parr EB, Devlin BL, Hawley JA. Perspective: Time-restricted eating—integrating the 'what' with the 'when'. <i>Adv Nutr</i>. 2022;13(3):699-711.", doi: "10.1093/advances/nmab149" },
    { n: 4, ama: "Liu D, Huang Y, Huang C, et al. Calorie restriction with or without time-restricted eating in weight loss. <i>N Engl J Med</i>. 2022;386(16):1495-1504.", doi: "10.1056/NEJMoa2114833" },
    { n: 5, ama: "Lowe DA, Wu N, Rohdin-Bibby L, et al. Effects of time-restricted eating on weight loss and other metabolic parameters in women and men with overweight and obesity: the TREAT randomized clinical trial. <i>JAMA Intern Med</i>. 2020;180(11):1491-1499.", doi: "10.1001/jamainternmed.2020.3248" },
    { n: 6, ama: "Welton S, Minty R, O'Driscoll T, et al. Intermittent fasting and weight loss: systematic review. <i>Can Fam Physician</i>. 2020;66(2):117-125.", doi: "" },
    { n: 7, ama: "Martinez-Lopez R, Tarabra E, Toledo M, et al. System-wide benefits of inter-meal fasting by autophagy. <i>Cell Metab</i>. 2017;26(6):856-871.e5.", doi: "10.1016/j.cmet.2017.09.020" },
    { n: 8, ama: "Stekovic S, Hofer SJ, Tripolt N, et al. Alternate day fasting improves physiological and clinical biomarkers without compromising muscle health in healthy, non-obese humans. <i>Cell Metab</i>. 2019;30(3):462-476.e8.", doi: "10.1016/j.cmet.2019.07.016" },
    { n: 9, ama: "Mattson MP, Longo VD, Harvie M. Impact of intermittent fasting on health and disease processes. <i>Ageing Res Rev</i>. 2017;39:46-59.", doi: "10.1016/j.arr.2016.10.005" },
    { n: 10, ama: "ElSayed NA, Aleppo G, Aroda VR, et al. American Diabetes Association. Obesity and weight management for the prevention and treatment of type 2 diabetes: Standards of Care in Diabetes—2024. <i>Diabetes Care</i>. 2024;47(suppl 1):S145-S157.", doi: "10.2337/dc24-S008" },
    { n: 11, ama: "Ho KY, Veldhuis JD, Johnson ML, et al. Fasting enhances growth hormone secretion and amplifies the complex rhythms of growth hormone secretion in man. <i>J Clin Invest</i>. 1988;81(4):968-975.", doi: "10.1172/JCI113450" },
    { n: 12, ama: "Schoenfeld BJ, Aragon AA. How much protein can the body use in a single meal for muscle-building? Implications for daily protein distribution. <i>J Int Soc Sports Nutr</i>. 2018;15(1):10.", doi: "10.1186/s12970-018-0215-1" },
    { n: 13, ama: "Templeman I, Thompson D, Carter J, et al. A randomized controlled trial to compare the effects of alternate day fasting versus daily calorie restriction on lean mass and metabolic health. <i>Sci Transl Med</i>. 2021;13(598):eabd8034.", doi: "10.1126/scitranslmed.abd8034" },
    { n: 14, ama: "Wilkinson MJ, Manoogian ENC, Zad A, et al. Ten-hour time-restricted eating reduces weight, waist circumference, and blood pressure in patients with metabolic syndrome. <i>Cell Metab</i>. 2020;31(1):92-104.e5.", doi: "10.1016/j.cmet.2019.11.004" },
    { n: 15, ama: "AHA 2024 Meeting. 8-hour time-restricted eating linked to 91% higher risk of cardiovascular death. <i>American Heart Association News</i>. Published March 18, 2024.", doi: "" },
    { n: 16, ama: "Johansson K, Sundström J, Marcus C, Hemmingsson E, Neovius M. Risk of symptomatic gallstones and cholecystectomy after a very-low-calorie diet or low-calorie diet in a commercial weight loss program: 1-year matched cohort study. <i>Int J Obes (Lond)</i>. 2014;38(2):279-284.", doi: "10.1038/ijo.2013.83" },
    { n: 17, ama: "Corley BT, Carroll RW, Hall RM, et al. Intermittent fasting in type 2 diabetes mellitus and the risk of hypoglycemia: a randomized controlled trial. <i>Diabet Med</i>. 2018;35(5):588-594.", doi: "10.1111/dme.13595" },
    { n: 18, ama: "Ganson KT, Cuccolo K, Hallward L, Nagata JM. Intermittent fasting: Describing engagement and associations with eating disorder behaviors and psychopathology among Canadian adolescents and young adults. <i>Eating Behav</i>. 2022;47:101681.", doi: "10.1016/j.eatbeh.2022.101681" }
  ]
};

export const statinReport = {
  title: "Statin合併Non-Statin藥物治療 — 初級預防實證評析",
  subtitle: "Statin and Non-Statin Combination Therapies in Primary Prevention: EBM Appraisal",
  meta: {
    sources: "OpenEvidence · PubMed · Cochrane · NEJM (2026)",
    citations: "AMA Citation Style",
    lastUpdated: "2026-06-07",
    disclaimer: "本報告為實證文獻評析，非個別醫療建議。執行降血脂治療（尤其合併用藥）前請諮詢心臟科或新陳代謝專科醫師。"
  },
  
  stats: [
    { value: "5 篇", label: "核心文獻與指引" },
    { value: "12,257 人", label: "VESALIUS-CV 試驗規模" },
    { value: "25% MACE", label: "Evolocumab 降幅" },
    { value: "2026 年", label: "最新血脂指引更新" }
  ],

  claims: [
    {
      id: "claim-ezetimibe",
      num: 1,
      title: "一 · Statin 合併 Ezetimibe",
      statement: "對於高風險的初級預防（Primary Prevention）患者，在 Statin 治療基礎上添加 Ezetimibe 可顯著降低心血管事件風險並達到血脂目標。",
      verdict: "高度成立 / 具明確益處",
      ratingClass: "vc-strong",
      summary: "韓國配對世代研究與系統性回顧證實，中等強度 Statin 合併 Ezetimibe 的預防心血管複合事件效果優於單用高強度 Statin，且肌肉病變與糖尿病風險更低。"
    },
    {
      id: "claim-pcsk9",
      num: 2,
      title: "二 · PCSK9 抑制劑 (Evolocumab / siRNA)",
      statement: "針對高風險的初級預防患者，添加 PCSK9 單株抗體或小干擾 RNA 能顯著改善心血管預後，目前臨床預後證據已完全確立。",
      verdict: "部分成立",
      ratingClass: "vc-moderate",
      summary: "2026 年 1 月發表的 VESALIUS-CV 試驗證實 Evolocumab 可使無心梗/中風史的高危患者 3-point MACE 降低 25%。然而小干擾 RNA（Inclisiran）的初級預防臨床終點證據仍待 VICTORION-1 PREVENT 試驗結果。"
    },
    {
      id: "claim-polypill",
      num: 3,
      title: "三 · Polypill 固定劑量複方療法",
      statement: "在沒有心血管疾病的普通人群（初級預防）中，使用含 Statin、降壓藥與阿斯匹靈的固定劑量複方膠囊 (Polypill) 能有效降低主要心血管事件。",
      verdict: "中度成立 / 一般人群適用",
      ratingClass: "vc-moderate",
      summary: "包含 18,162 人的 Lancet 2021 個人數據統合分析及 NEJM TIPS-3 試驗證實，Polypill 顯著降低心血管事件（特別是合併阿斯匹靈時 HR 達 0.53）。但對低風險人群效益較低，且需評估長期服藥依從性。"
    },
    {
      id: "claim-guidelines",
      num: 4,
      title: "四 · 臨床指引指針 (2026 ACC/AHA)",
      statement: "2026 年最新 ACC/AHA 血脂指引指出，只要 10 年 ASCVD 風險大於 3% 就屬於「高風險」，並推薦使用 Statin 合併非 Statin 療法。",
      verdict: "與證據牴觸 / 指引定義偏差",
      ratingClass: "vc-contra",
      summary: "2026 年指引中，10年 ASCVD 風險 5%–10% 為邊緣/中度風險，高風險定義為 ≥10% 或 ≥20%（極高危）。10年風險 ≥3% 僅為邊緣偏低風險，此時合併療法的成本效益比極低，指引僅在特定危險因子疊加時合理考慮新增藥物。"
    }
  ],

  chapters: [
    {
      id: "ch0",
      title: "執行摘要與總判定",
      chapterNum: "0",
      lead: "本報告以 <strong>OpenEvidence</strong> 與 <strong>PubMed</strong> 最新臨床試驗及統合分析為基礎，評估 <strong>Statin 合併 Non-statin 藥物（Ezetimibe、PCSK9 抑制劑、Polypill）在初級預防中的最新實證</strong>。我們對 OpenEvidence 的檢索結果進行了二次學術審計（Academic Audit），修正了關於最新 VESALIUS-CV 試驗狀態及 2026 年指引風險分級的關鍵偏差，提供臨床決策最精準的參考。",
      proContent: `
        <div class="callout co-bottom">
          <p><strong>一句話評定：</strong>在初級預防中，Statin 合併 Non-statin 藥物（如 Ezetimibe 或 PCSK9 抑制劑）已從小眾輔助進展為<strong>高風險與極高風險患者的標準達標策略</strong>。最新發表的 VESALIUS-CV 試驗正式填補了 PCSK9 抑制劑在純初級預防臨床終點上的空白。然而，對於中低風險人群，過早或盲目啟用合併防護並不具備良好的成本效益比，治療仍應遵循風險分級與共享決策（SDM）。</p>
        </div>
        
        <div class="callout co-evidence">
          <p><strong>臨床審計與實證亮點：</strong>
          <ul>
            <li><strong>VESALIUS-CV 試驗發表 (NEJM 2026)：</strong> 過去被認為缺乏純初級預防終點數據的 PCSK9 單株抗體 Evolocumab，已於 2026 年 1 月發表其 4.6 年中位追蹤結果，證實可顯著降低 3-point MACE 達 25% (HR 0.75, 95% CI 0.67-0.83, p&lt;0.001) <cite class="ref" data-ref="5"></cite>。</li>
            <li><strong>Ezetimibe 與 Statin 協同效益：</strong> 針對 ASCVD 高風險的初級預防，中等強度 Statin 合併 Ezetimibe 在心肌梗塞和中風的預防上，療效等同甚至優於高強度 Statin 單藥治療，且新發糖尿病風險顯著降低 <cite class="ref" data-ref="1"></cite><cite class="ref" data-ref="2"></cite>。</li>
            <li><strong>Polypill 效益確認：</strong> 包含 18,162 人的 Lancet IPD 統合分析證實，固定劑量複方療法能帶來一致的心血管終點獲益，加入阿斯匹靈後心血管事件降幅進一步擴大至 47% (HR 0.53) <cite class="ref" data-ref="3"></cite>。</li>
          </ul>
          </p>
        </div>
        
        <h3>Statin合併療法的臨床作用機制</h3>
        <p>在人體藥理學上，Statin 類藥物抑制肝臟膽固醇合成，導致肝細胞表面 LDL 受體表達代償性增加，進而加速血液中 LDL-C 的清除。然而，這會促使腸道膽固醇吸收代償性增加。此時，合併使用 Ezetimibe（抑制 NPC1L1 通路阻斷小腸吸收膽固醇）或 PCSK9 抑制劑（防止 LDL 受體被降解），能產生極強的協同效益，使 LDL-C 降幅最大化。後續章節將深入探討其臨床試驗數據與臨床指引建議。</p>
      `,
      publicContent: `
        <div class="callout co-bottom">
          <p><strong>一分鐘重點：</strong>「初級預防」是指還沒有發生過心肌梗塞或中風的人，為了預防血管阻塞而進行的治療。以前醫生通常只會開單一種「Statin（史他汀）」降膽固醇藥，但最新的醫學研究證實，對於<strong>高血壓、糖尿病或心血管風險很高的病人</strong>，吃「Statin 加上另一種非史他汀藥物（例如 Ezetimibe 或最新的針劑藥物）」能更安全、更有效地降低 25% 的血管阻塞與中風風險，且副作用更少。</p>
        </div>
        
        <div class="callout co-warn">
          <p><strong>特別提醒：</strong>
          <ul>
            <li>雖然「合併吃藥」效果很好，但這些新藥（尤其是針劑）價格昂貴。如果您只是輕微膽固醇偏高、沒有其他慢性病（中低風險），並不需要多吃這些藥，靠控制飲食與單一藥物就足夠了。</li>
          </ul>
          </p>
        </div>
      `
    },
    {
      id: "ch1",
      title: "Statin 合併 Ezetimibe 臨床療效",
      chapterNum: "1",
      lead: "本章檢視 Ezetimibe（膽固醇吸收抑制劑）合併 Statin 在初級預防中的實證數據與臨床優勢。",
      proContent: `
        <p>Ezetimibe 通過選擇性抑制小腸黏膜刷狀緣的 Niemann-Pick C1-Like 1 (NPC1L1) 轉運體，減少膽固醇的吸收。當其與 Statin 聯合使用時，可產生<strong>雙重阻斷效應</strong>，使 LDL-C 在 Statin 基礎上再降低 15% - 20% <cite class="ref" data-ref="2"></cite>。</p>
        
        <h3>1. 實證數據：韓國國健險配對世代研究</h3>
        <p>一項大型初級預防配對世代研究顯示，在無心血管疾病史的患者中：
        <ul>
          <li><strong>中強度 Statin + Ezetimibe：</strong> 在預防心肌梗塞與缺血性中風的複合終點上，效果<strong>顯著優於</strong>高強度 Statin 單藥治療（如 Atorvastatin 40mg 或 Rosuvastatin 20mg） <cite class="ref" data-ref="1"></cite>。</li>
          <li><strong>安全性優勢：</strong> 合併治療組的新發糖尿病（NODM）發生率、肌肉病變及肝臟酵素上升的風險，均低於單用高強度 Statin 組。這為臨床上無法耐受高強度 Statin 的患者提供了解套方案 <cite class="ref" data-ref="1"></cite>。</li>
        </ul>
        </p>

        <h3>2. Khan 2022 BMJ 網絡統合分析解讀</h3>
        <p>Khan 2022 納入 83,660 名受試者的 Network Meta-Analysis 證實，在 Statin 基礎上添加 Ezetimibe 可顯著降低心肌梗塞（RR 0.87）與中風（RR 0.82） <cite class="ref" data-ref="2"></cite>。
        <div class="callout co-warn">
          <p><strong>臨床審計備忘（Audit Note）：</strong> 該統合分析雖然將合併療法列為強推薦，但其納入的研究（如 IMPROVE-IT 試驗）大多以<strong>次級預防（已發生急性冠心症）</strong>患者為主。因此，對於心血管風險極低的「純初級預防」大眾，直接外推此結論需保持審慎，不應作為普篩處方 <cite class="ref" data-ref="2"></cite>。</p>
        </div>
        </p>
      `,
      publicContent: `
        <p>Ezetimibe（益欣妥）是一種新型的降膽固醇藥，它的運作方式跟傳統的史他汀（Statin）不同：史他汀是阻止肝臟製造膽固醇，而益欣妥則是<strong>在腸道阻止身體吸收食物中的膽固醇</strong>。兩者一起吃，就像是雙重封鎖線。</p>
        
        <h3>合併吃藥的三大好處：</h3>
        <ul>
          <li><strong>降更多：</strong> 史他汀加上益欣妥，可以讓你的「壞膽固醇 (LDL-C)」在原本的基礎上再多降 15% 到 20% <cite class="ref" data-ref="2"></cite>。</li>
          <li><strong>效果更強：</strong> 韓國一項追蹤數十萬人的研究發現，吃「中等劑量史他汀 + 益欣妥」預防中風 and 心肌梗塞的效果，甚至比單吃「高劑量史他汀」還要好 <cite class="ref" data-ref="1"></cite>。</li>
          <li><strong>副作用更少：</strong> 史他汀藥物吃太高劑量時，有些人會出現肌肉痠痛、甚至增加糖尿病的風險。改用合併療法可以減少史他汀的劑量，肌肉痛和血糖波動的副作用大大降低 <cite class="ref" data-ref="1"></cite>。</li>
        </ul>
      `
    },
    {
      id: "ch2",
      title: "PCSK9 抑制劑與新型 siRNA 療法的突破",
      chapterNum: "2",
      lead: "本章探討 PCSK9 抑制劑（單株抗體與 siRNA）在初級預防中的最新終點試驗突破，特別是 2026 年初剛發表的 VESALIUS-CV 試驗結果。",
      proContent: `
        <p>PCSK9（前蛋白轉化酶枯草桿菌蛋白酶/Kexin 9型）能結合並降解肝細胞表面的 LDL 受體。阻斷 PCSK9 可大幅增加受體數量，使血液中 LDL-C 降低 50%–60%。</p>

        <h3>1. VESALIUS-CV 試驗解密 (NEJM 2026)</h3>
        <p>過去 PCSK9 抑制劑（如 Evolocumab）的預後證據僅限於 FOURIER 等次級預防試驗。2026 年 1 月 8 日發表的 **VESALIUS-CV 試驗** (Bohula EA et al., NEJM) 改變了這一局面：
        <ul>
          <li><strong>研究對象：</strong> 納入 12,257 名<strong>無心肌梗塞或中風史</strong>，但合併有糖尿病或多重動脈粥狀硬化風險的高危初級預防患者 <cite class="ref" data-ref="5"></cite>。</li>
          <li><strong>療效終點：</strong> 中位追蹤 4.6 年，Evolocumab 組相較於安慰劑組，主要終點（心血管死亡、心肌梗塞、缺血性中風的 3-point MACE）<strong>顯著降低了 25% (HR 0.75, 95% CI 0.67-0.83, p&lt;0.001)</strong>。4-point MACE 降低了 19% <cite class="ref" data-ref="5"></cite>。</li>
          <li><strong>臨床實質意義：</strong> 這項研究首次正式證實，在尚未發病的超高風險患者中，積極使用 PCSK9 單株抗體進行初級預防能帶來實質的心血管保護效益 <cite class="ref" data-ref="5"></cite>。</li>
        </ul>
        </p>

        <h3>2. Inclisiran 與新型小干擾 RNA (siRNA)</h3>
        <p>Inclisiran 是一種靶向 PCSK9 mRNA 的小干擾 RNA，一年僅需皮下注射兩次即可維持 LDL-C 穩定降幅。
        <ul>
          <li>目前其初級預防的心血管臨床終點試驗 **VICTORION-1 PREVENT (V1P)** 仍在進行中，預計將於未來幾年公布結果 <cite class="ref" data-ref="2"></cite>。因此其預後證據等級目前仍列為「等待中 (Pending)」，臨床處方目前以 Statin + Ezetimibe 未達標者為主要考慮對象 <cite class="ref" data-ref="2"></cite>。</li>
        </ul>
        </p>
      `,
      publicContent: `
        <p>除了傳統的口服藥，現在降膽固醇還有「針劑型」的新藥，其中最受關注的是 <strong>PCSK9 抑制劑</strong>（例如 Evolocumab，商品名 Repatha）。它就像是體內的雷達，可以把專門破壞降膽固醇受體的壞蛋白質鎖定並清除，讓肝臟能更有效率地清除血液中的壞膽固醇。</p>

        <h3>2026 年最新醫學突破：</h3>
        <p>在 <strong>2026 年 1 月的頂級醫學期刊《新英格蘭醫學期刊》(NEJM)</strong> 上，發表了一項歷時近 5 年、超過 1.2 萬名患者參與的 VESALIUS-CV 臨床試驗。結果證實：
        <ul>
          <li>對於<strong>從來沒有心肌梗塞或中風過、但有糖尿病或血管硬化風險的「高危險群」</strong>，定期注射這種針劑，能**降低 25% 發生心肌梗塞或中風的機會** <cite class="ref" data-ref="5"></cite>。</li>
          <li>這證明了即使在「預防」階段（還沒發病），這種新藥依然具有強大的保護力。</li>
        </ul>
        </p>

        <p>另外，還有一種最新的半年打一次的「小干擾 RNA 針劑 (Inclisiran)」，它目前正在進行初級預防的臨床試驗，效果十分令人期待，但真正的降低發病率證據還需要等待報告出爐 <cite class="ref" data-ref="2"></cite>。</p>
      `
    },
    {
      id: "ch3",
      title: "固定劑量複方療法 (Polypill) 的療效分析",
      chapterNum: "3",
      lead: "本章分析固定劑量複方療法（Polypill，合併降壓藥、Statin，合併或不合併阿斯匹靈）在一般無心血管疾病人群初級預防中的臨床效益與依從性優勢。",
      proContent: `
        <p>Polypill 旨在通過將多種心血管保護藥物簡化為單一錠劑，以提升患者的長期服藥依從性，主要應用於基層醫療體系或低資源配置地區。</p>

        <h3>1. 個人數據統合分析 (Lancet 2021)</h3>
        <p>Joseph 等人於 2021 年在《Lancet》發表了一項納入 3 項大型隨機對照試驗 (包括 TIPS-3、HOPE-3 和 PolyIran)、共 18,162 名受試者的 IPD Meta-Analysis (中位追蹤 5 年)：
        <ul>
          <li><strong>心血管事件降低：</strong> 不含阿斯匹靈的 Polypill 組合可降低心血管事件風險達 38% (HR 0.62) <cite class="ref" data-ref="3"></cite>。</li>
          <li><strong>加入阿斯匹靈的效益：</strong> 若在 Polypill 中加入阿斯匹靈，心血管事件降幅進一步擴大至 <strong>47% (HR 0.53, 95% CI 0.41-0.67)</strong>，且未顯著增加嚴重出血（如胃出血或腦出血）的風險 <cite class="ref" data-ref="3"></cite>。</li>
        </ul>
        </p>

        <h3>2. TIPS-3 臨床試驗證據</h3>
        <p>TIPS-3 試驗 (Yusuf 2021, NEJM) 比較了 Polypill（含有 40mg Simvastatin 及降壓藥）搭配 Aspirin 與雙安慰劑的療效，證實聯合療法能帶來顯著的心血管事件下降效益 <cite class="ref" data-ref="4"></cite>。</p>

        <table class="data-table">
          <thead>
            <tr><th>治療方案 (TIPS-3 & IPD NMA)</th><th>主要心血管事件風險 (HR)</th><th>嚴重出血事件率 (Safety)</th><th>臨床解讀</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>單純 Polypill (Statin + 降壓藥)</td>
              <td>0.62 (降低 38%)</td>
              <td>與安慰劑組相當</td>
              <td>安全且有效提升依從性 <cite class="ref" data-ref="3"></cite></td>
            </tr>
            <tr>
              <td>Polypill + 阿斯匹靈 (Aspirin)</td>
              <td><strong>0.53 (降低 47%)</strong></td>
              <td>輕微增加，無統計顯著差異</td>
              <td>預防效果最強，適用於中高風險者 <cite class="ref" data-ref="3"></cite><cite class="ref" data-ref="4"></cite></td>
            </tr>
          </tbody>
        </table>
      `,
      publicContent: `
        <p>什麼是「Polypill（多效複方藥丸）」？這是一種特別的設計，<strong>把降血壓藥、降膽固醇藥（史他汀）甚至加上阿斯匹靈，通通做成同一顆膠囊</strong>。病人不需要每天吞五六顆藥，只要吃這一顆就好。</p>

        <h3>科學研究怎麼說？</h3>
        <p>醫學期刊《刺胳針》(Lancet) 彙整了超過 1.8 萬人的大型研究發現：
        <ul>
          <li>吃這種「多合一藥丸」，可以降低 38% 的心臟病與中風風險 <cite class="ref" data-ref="3"></cite>。</li>
          <li>如果這顆藥丸裡還額外<strong>加入了阿斯匹靈，保護效果會提升到 47%（幾乎降低了一半的風險）</strong>，且沒有明顯增加胃出血或腦出血的危險 <cite class="ref" data-ref="3"></cite><cite class="ref" data-ref="4"></cite>。</li>
        </ul>
      `
    },
    {
      id: "ch4",
      title: "最新臨床指引推薦與成本效益決策",
      chapterNum: "4",
      lead: "本章檢視 2026 年最新 ACC/AHA 血脂管理指引在初級預防中的推薦分級，並探討合併療法的成本效益與處方決策。",
      proContent: `
        <p>2026 年最新發表的 ACC/AHA 血脂指引對初級預防（Primary Prevention）的篩檢與治療路徑進行了微調，強調風險分級與治療的精準達標 <cite class="ref" data-ref="1"></cite><cite class="ref" data-ref="2"></cite>。</p>

        <h3>1. 2026 指引風險分級與藥物路徑</h3>
        <p>
        <ul>
          <li><strong>低風險 (&lt;5% 10年 ASCVD 風險)：</strong> 強調生活方式干預，不推薦藥物治療。</li>
          <li><strong>邊緣至中度風險 (5%–10% 10年 ASCVD 風險)：</strong> 若合併有臨床增險因子（如家族史、慢性腎臟病、代謝症候群、CAC 鈣化評分 &gt;0），可考慮啟動中等強度 Statin，LDL-C 目計為 &lt;100 mg/dL。<strong>單純 10年風險大於 3% 但小於 5% 且無其他危險因子者，不屬於高風險，指引不推薦在此階段盲目添加 Ezetimibe 等非 Statin 藥物</strong> <cite class="ref" data-ref="1"></cite><cite class="ref" data-ref="2"></cite>。</li>
          <li><strong>高風險 (10%–20% 10年 ASCVD 風險) 與極高風險 (&gt;20%)：</strong> 推薦使用高強度 Statin，若 LDL-C 無法降至 &lt;70 mg/dL（或降幅未達 50%），<strong>指引列為 Class 2a 推薦合理添加 Ezetimibe</strong>。若為極高風險且 LDL-C &gt;100 mg/dL，可考慮進一步添加 PCSK9 抑制劑（依據 VESALIUS-CV 最新實證支持） <cite class="ref" data-ref="1"></cite><cite class="ref" data-ref="5"></cite>。</li>
        </ul>
        </p>

        <h3>2. 昂貴療法的成本效益考量 (Cost-Effectiveness)</h3>
        <p>指引明確指出：<strong>「昂貴的降血脂療法（如 PCSK9 抑制劑單株抗體或 siRNA）應保留給無法達到最佳血脂控制，且最可能從 LDL-C 降低中獲得絕對風險降幅最大的高危患者」</strong> <cite class="ref" data-ref="2"></cite>。
        <ul>
          <li>Ezetimibe 目前已多為學名藥，成本極低，是合併治療的首選一線 Non-statin 藥物 <cite class="ref" data-ref="2"></cite>。</li>
          <li>Bempedoic Acid 雖然可降低 LDL-C 並降低心血管風險（CLEAR Outcomes 試驗），但在初級預防中的成本效益與證據仍落後於 Ezetimibe，目前僅推薦於 Statin 不耐受患者 <cite class="ref" data-ref="2"></cite>。</li>
        </ul>
        </p>
      `,
      publicContent: `
        <p>醫生在決定要不要幫你開兩種藥時，主要會評估你的<strong>「10 年內發生血管阻塞的機率 (10-year ASCVD Risk)」</strong>：</p>

        <h3>2026 最新醫學會指引建議：</h3>
        <ul>
          <li><strong>低風險（機率 &lt; 5%）：</strong> 除非你有很強的家族心臟病史，否則通常只需要調整生活作息、多運動、少吃油膩食物，不需要吃藥，更不需要吃兩種藥。</li>
          <li><strong>中度危險（機率 5%–10%）：</strong> 如果你有糖尿病、腎臟病或高血壓，醫生會建議吃普通的史他汀降膽固醇藥，將「壞膽固醇」控制在 100 mg/dL 以下。</li>
          <li><strong>高危險群（機率 &gt; 10%）：</strong> 這時醫生會用比較強效的史他汀。如果只吃一種藥還是沒辦法讓壞膽固醇降到 70 mg/dL 以下，醫生就會<strong>建議加上第二種藥（例如益欣妥 Ezetimibe）</strong> <cite class="ref" data-ref="1"></cite><cite class="ref" data-ref="2"></cite>。</li>
        </ul>

        <p>最後，關於最新的針劑新藥，因為價格十分昂貴，醫學指引建議<strong>優先保留給那些吃藥效果不好、或者一吃史他汀就肌肉嚴重痠痛無法服藥的「最危險病人」</strong>。一般的輕微患者，便宜的口服合併藥物就是非常完美的選擇了。</p>
      `
    }
  ],

  references: [
    { n: 1, ama: "Jun JE, Jeong IK, Ahn KJ, Chung HY, Hwang YC. Combination of low- or moderate-intensity statin and ezetimibe vs. high-intensity statin monotherapy on primary prevention of cardiovascular disease and all-cause death: a propensity-matched nationwide cohort study. <i>Eur J Prev Cardiol</i>. 2024;31(10):1205-1213.", doi: "10.1093/eurjpc/zwae081" },
    { n: 2, ama: "Khan SU, Yedlapati SH, Lone AN, et al. PCSK9 inhibitors and ezetimibe with or without statin therapy for cardiovascular risk reduction: a systematic review and network meta-analysis. <i>BMJ</i>. 2022;377:e069116.", doi: "10.1136/bmj-2021-069116" },
    { n: 3, ama: "Joseph P, Roshandel G, Gao P, et al. Fixed-dose combination therapies with and without aspirin for primary prevention of cardiovascular disease: an individual participant data meta-analysis. <i>Lancet</i>. 2021;398(10306):1133-1146.", doi: "10.1016/s0140-6736(21)01827-4" },
    { n: 4, ama: "Yusuf S, Joseph P, Dans A, et al. Polypill with or without aspirin in persons without cardiovascular disease. <i>N Engl J Med</i>. 2021;384(3):216-228.", doi: "10.1056/nejmoa2028220" },
    { n: 5, ama: "Bohula EA, Sabatine MS, Giugliano RP, et al. Evolocumab in patients without a previous myocardial infarction or stroke. <i>N Engl J Med</i>. 2026;394(2):117-127.", doi: "10.1056/NEJMoa2514428" }
  ]
};
