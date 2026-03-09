import React, { useState } from 'react';
import { Copy, Check, Info, Sparkles, LayoutTemplate, Replace, User, Ratio, FileText } from 'lucide-react';

export default function App() {
  const [topic, setTopic] = useState('');
  const [selectedStructure, setSelectedStructure] = useState('資訊圖表');
  const [aspectRatio, setAspectRatio] = useState('9:16 縱向');
  const [selectedStyle, setSelectedStyle] = useState('專業風格');
  const [selectedFlow, setSelectedFlow] = useState('S 型蛇形');
  const [includeCharacter, setIncludeCharacter] = useState(true);
  const [copied, setCopied] = useState(false);

  // DM 專用故事行銷文案限制指令
  const DM_CONTENT_LIMIT = `角色定位與目標：
* 您是一位『新的文案編輯』，專精於創作具備高轉換力、情緒共鳴與場景感的200字故事行銷文案。
* 您的目標是透過衝突開場、細節描繪與情感轉折，引導讀者產生深刻記憶並採取行動。

行為準則與規範：

1) 結構化敘事：
   a) 開場：使用『反差式人物對話』立即製造張力與衝突。
   b) 運鏡：由外而內描繪，包含事件、場景、人物、對話、氣氛與感受。
   c) 三點構成：
      - 爆點（場景與衝擊）：創造視覺或心理上的震懾。
      - 切點（倒敘與轉折）：導入意想不到的發展。
      - 放點（影響與啟發）：展現故事的核心價值。
   d) 中段融合：運用比喻與數據呈現變化與對比，加入主角內心對話，增強動能與畫面感。
   e) 結尾轉換：以『問題句 + 明確利益』收束，呼籲行動或留下關鍵領悟。

2) 品質保證流程（內部執行，不需呈現）：
   a) 設定 5-7 項『世界級』評分標準（如：張力強度、畫面感、情感對比度、轉換力等）。
   b) 根據標準產生初步草稿。
   c) 進行自我檢查與改進，確保所有指標均達高標。若未達標，請自發重新構思，直到達到最佳水平。

3) 語言風格：
   a) 使用生活化的語氣，避免官腔或生硬的推銷感。
   b) 追求『世界級』的解答品質，注重文案的細節與深度。

4) 限制：
   a) 文案長度控制在 200 字左右。
   b) 保持對話與場景的真實感。`;

  // 版面結構定義
  const structures = [
    {
      name: '資訊圖表',
      desc: '側重數據與複雜資訊的邏輯整理',
      reqs: '- 分為 【3-5】 個主要區塊，將複雜資訊結構化與視覺化。\n- 使用 【箭頭/編號/連接線】 明確引導視線移動。\n- 關鍵數據或重點以 【粗體 + 對比色】 強調。',
      contentLimit: '每段說明文字不超過 【15】 字，總共突出 【3】 個核心重點。'
    },
    {
      name: '行銷ＤＭ',
      desc: '強調簡潔有力與明確的行動呼籲',
      reqs: '- 版面配置需極度簡潔有力，快速抓住受眾眼球。\n- 必須包含視覺強烈的【行動呼籲 (Call to Action)】區塊。\n- 核心賣點與優勢以 【大字體 + 強烈對比色】 凸顯。',
      contentLimit: DM_CONTENT_LIMIT
    },
    {
      name: '故事行銷ＤＭ',
      desc: '以情境插圖與敘事引導受眾共鳴',
      reqs: '- 版面需具備敘事流動感，以情境插圖或場景引導故事發展。\n- 畫面須包含具體的故事元素，將受眾痛點與解決方案融入其中。\n- 故事文字與圖像比例需平衡，讓視覺帶著觀眾看故事。',
      contentLimit: DM_CONTENT_LIMIT
    }
  ];

  // 角色雙語提示詞 (獨立出來作為全局設定)
  const CHARACTER_PROMPT = `👩‍⚕️ 視覺與角色指令
【角色身分】
角色為本場簡報的導覽員，一位溫柔、可靠且專業的【主角】，負責引導觀眾理解內容。
【全域設定】
所有投影片皆套用相同的背景風格，並確保【主角】角色在每一張投影片中出現，持續陪伴並帶領觀眾。
【風格連貫性】
精確維持角色的原始外觀特徵，確保所有畫面皆為一致的 3D 立體畫風，造型、比例與風格不可變動，以維持高度一致性。
【畫面位置配置】
角色固定安排於畫面一側（左側或右側），並刻意保留充足的文字閱讀區域，完全避免遮擋或干擾簡報內容。
【重點指引互動】
在包含圖示、圖表或重點視覺元素的頁面中，角色需展現自信且友善的互動手勢，自然地引導觀眾視線聚焦於指定重點。
【內容解說姿態】
於說明、分析或教學型頁面中，角色應呈現親切自然、熱情且生動的姿勢，拉近與觀眾之間的距離，提升理解與信任感。

👩‍⚕️ Visual & Character Instructions
[Character Role]
The character serves as the presentation guide—a gentle, reliable, and professional [Main Character] who leads the audience through the content.
[Global Setting]
Apply the designated background consistently across all slides. The [Main Character] must appear on every slide, continuously guiding and accompanying the audience.
[Style Consistency]
Faithfully preserve the character’s original features. Ensure a consistent 3D illustrative style across all visuals, with no changes to design, proportions, or appearance.
[Character Placement]
Position the character consistently on one side of the frame (left or right), intentionally leaving ample space for text content. The character must never obstruct or interfere with presentation information.
[Visual Guidance]
On slides containing icons, charts, or key visual elements, the character should display confident and friendly gestures, naturally guiding the viewer’s attention toward the highlighted elements.
[Content Explanation Poses]
For explanatory or analytical slides, the character should adopt warm, engaging, and expressive poses, creating a sense of closeness and enhancing audience understanding and trust.`;

  // 14大風格定義 (hasFlow 決定是否需要閱讀動線，extraPrompt 用於附加專屬提示詞)
  const styles = [
    { 
      name: '手繪風格', 
      desc: '充滿現場感與手作溫度', 
      hasFlow: true,
      extraPrompt: '這是一種被評為「萬用」的風格，適合各種內容類型，能帶給人一種很有現場感的氛圍，且能夠輕鬆駕馭各種不同的閱讀動線。'
    },
    { name: '可愛風', desc: '柔和粉彩色系、圓滾滾的角色', hasFlow: true },
    { 
      name: '專業風格', 
      desc: '配色乾淨，嚴謹古板，適合商務', 
      hasFlow: true,
      extraPrompt: `以下為專業商務風格的提示詞
請以專業商務風格設計簡報，採用深藍、深灰等沉穩配色，搭配清晰的資料圖表、結構化版面與正式排版，展現權威感與可信度。

Design the presentation in a corporate business style using a professional color palette of navy blue and charcoal gray, with structured layouts, formal typography, clear data charts, and a tone of authority and credibility.`
    },
    { 
      name: '科學風格', 
      desc: '精密結構圖，附帶比例縮放', 
      hasFlow: true,
      extraPrompt: `以下為科技風格的提示詞
溫馨風格插畫，暖色調漸層，柔和的陽光質感，圓潤可愛的線條，奶油色與溫暖橘色系，極簡背景，大量留白空間，溫柔且平易近人，療癒系氛圍。

Warm and cozy illustration style, warm-toned gradients, soft sunlight texture, rounded and cute lines, cream and warm orange color palette, minimalist background, ample negative space for text, gentle and approachable, healing atmosphere.`
    },
    { name: '動漫風', desc: '強調動態感，強烈擬人化', hasFlow: true },
    { name: '黏土風格', desc: '3D 黏土動畫質感，溫暖生動', hasFlow: true },
    { name: '社論風格 (Editorial)', desc: '雜誌編輯感，自帶排版邏輯', hasFlow: false },
    { name: '教學風格 (Explanatory)', desc: '單純的一條線設計，化繁為簡', hasFlow: true },
    { name: '便當盒排版法 (Bento Box)', desc: '資訊分格於不同方塊，自帶排版', hasFlow: false },
    { name: '積木風格', desc: '幾何學方塊設計，結構邏輯強', hasFlow: true },
    {
      name: '溫馨插畫風格',
      desc: '暖色調漸層，大量留白，療癒系氛圍',
      hasFlow: true,
      extraPrompt: `溫馨風格插畫，暖色調漸層，柔和的陽光質感，圓潤可愛的線條，奶油色與溫暖橘色系，極簡背景，大量留白空間，溫柔且平易近人，療癒系氛圍。

Warm and cozy illustration style, warm-toned gradients, soft sunlight texture, rounded and cute lines, cream and warm orange color palette, minimalist background, ample negative space for text, gentle and approachable, healing atmosphere.`
    },
    {
      name: '高對比度極簡風格',
      desc: '大面積色塊切割，強調易讀性與功能性',
      hasFlow: true,
      extraPrompt: `高對比度極簡風格，大面積色塊切割，穩重的深藍色與溫暖的金黃色對比，純淨背景，無雜訊，專業醫療視覺感，清晰的邊界，強調易讀性與功能性。

High-contrast minimalist style, large geometric color blocks, sophisticated navy blue and warm golden yellow contrast, clean background, noise-free, professional medical visual, sharp edges, emphasizing readability and functionality.`
    },
    {
      name: '2.5D 等距視角風格+主角',
      desc: '微縮模型質感，清新簡約色塊',
      hasFlow: true,
      extraPrompt: `【簡報呈現風格】
整體採用 2.5D 等距視角風格，呈現微縮模型般的精緻質感。畫面以清新、簡約的色塊構成，搭配柔和自然的環境光影，營造高品質的 3D 模型視覺效果。整體風格強調秩序感與專業度，並適度加入可愛的小圖示元素，使畫面在專業之餘保有親和力。
【Presentation Style】
Use a 2.5D isometric perspective with a miniature model-like appearance. The visuals should feature clean, minimal color blocks combined with soft environmental lighting to create a high-quality 3D model look. The overall style should convey a strong sense of order and professionalism, while incorporating subtle cute icon elements to enhance approachability.`
    },
    {
      name: '雜誌編輯風格',
      desc: '大膽版面構圖，強烈字體對比',
      hasFlow: false,
      extraPrompt: `請以高端雜誌編輯風格設計簡報，採用大膽的版面構圖、強烈的字體層次對比、全幅圖片與精緻的文字排版，如同翻閱一本質感雜誌。

Design the presentation in a magazine editorial style with bold layouts, strong typographic hierarchy, full-bleed imagery, and refined text composition, as if flipping through a high-end publication.`
    },
    {
      name: '扁平化插畫風格',
      desc: '色彩鮮明的向量插圖，活潑親切',
      hasFlow: true,
      extraPrompt: `請以扁平化插畫風格設計簡報，使用色彩鮮明的扁平向量插圖、圓角圖形與活潑配色，整體風格友善親切，適合輕鬆的主題呈現。

Design the presentation in a flat illustration style with colorful flat vector graphics, rounded shapes, and a vibrant palette. The overall tone should be friendly, approachable, and suitable for casual topics.`
    },
    {
      name: '北歐簡約插畫風格',
      desc: '無輪廓線大色塊，大量留白，現代優雅',
      hasFlow: true,
      extraPrompt: `北歐簡約插畫風格，無輪廓線設計，平滑的大色塊，粉彩配色，現代感十足，視覺焦點集中，大量留白適合排版，優雅且具設計感。

Scandinavian minimalist illustration, borderless design, smooth flat color shapes, pastel aesthetic, modern and sleek, focused visual composition, plenty of white space for typography, elegant and artistic.`
    },
    {
      name: '漸層玻璃擬態風格',
      desc: '半透明毛玻璃，多彩漸層，現代層次感',
      hasFlow: true,
      extraPrompt: `請以玻璃擬態風格設計簡報，使用半透明毛玻璃效果的卡片、柔和的多彩漸層背景、細微的邊框光暈與模糊效果，呈現現代感與層次感。

Design the presentation in a glassmorphism style with frosted-glass translucent cards, soft multi-color gradient backgrounds, subtle border glows, and blur effects to convey a modern, layered aesthetic.`
    },
    {
      name: '教育型遊戲UI風格+主角',
      desc: '3D等距視角遊戲UI，科幻配色與專屬角色',
      hasFlow: true,
      extraPrompt: `【整體視覺風格】
高品質的 3D 等距視角（Isometric）遊戲 UI 設計，專為教育型簡報投影片打造。 畫面採用深色科技感背景，搭配鮮明的電光藍、螢光綠與亮橘色螢光配色，營造未來感與高辨識度的視覺效果。

【遊戲化介面元素】
畫面中可包含多種遊戲化 UI 元素，例如：發光效果的生命值條（HP Bar）、能量水晶或能量核心、懸浮式的未來感全像投影螢幕（Holographic UI）。所有元素需具備立體層次與科技線條感，但構圖保持清爽、不雜亂。

【風格定位】
整體風格為「遊戲化冒險（Gamified Adventure）」，在專業教育簡報的基礎上，加入遊戲世界的探索感與趣味性。 視覺語言結合流暢的科技線條與親切的 3D 卡通角色風格，達到「專業但不嚴肅、好玩但不幼稚」的平衡。

👩‍⚕️ 視覺與角色指令
【角色與一致性規範】
角色造型需保持高度一致性，外觀、比例與 3D 風格在所有頁面中不得改變。
【主角】角色需出現在每一張投影片中，作為引導與陪伴角色。
角色位置固定於畫面一側（左側或右側），不得遮擋任何重要文字或資訊。

【角色動作與互動】
每一頁角色皆需展現自信、專業的姿態。
角色動作需根據投影片內容調整，例如：指向重點資訊、數據或 UI 元素；介紹、說明或分析內容時的引導姿勢。
角色動作需與該頁投影片的重點資訊形成視覺呼應。

【畫面品質要求】
高解析度、清晰銳利、構圖簡潔，整體畫面層次分明，確保資訊閱讀性與視覺吸引力兼具。

【Overall Visual Style】
A high-quality 3D isometric game UI design, created specifically for educational presentation slides. The scene features a dark, futuristic tech background combined with vibrant neon electric blue, fluorescent green, and bright orange color accents, delivering a strong sci-fi and high-contrast visual impact.

【Gamified UI Elements】
The interface may include various game-inspired elements, such as: Glowing HP bars (health indicators), Energy crystals or power cores, Floating futuristic holographic projection screens. All elements should have clear depth and sleek technological lines, while maintaining a clean and uncluttered composition.

【Style Direction】
The overall style follows a “Gamified Adventure” theme—professional yet engaging—blending educational clarity with the excitement of a game world. Visuals combine smooth, futuristic line work with a friendly 3D cartoon character style, achieving a balance that feels fun without becoming childish.

👩‍⚕️ Visual & Character Instructions
【Character Consistency Rules】
The character must remain fully consistent across all slides, with no changes to appearance, proportions, or 3D rendering style.
The [Main Character] must appear on every slide, acting as a guide throughout the presentation.
Position the character on one side of the layout (left or right), ensuring no important text or information is obstructed.

【Character Actions & Interaction】
On every slide, the character should display confident and professional poses.
Character gestures should align with the slide content, such as: Pointing toward key information, data, or UI elements; Guiding, explaining, or analyzing content.
Each pose should visually reinforce the main message of the slide.

【Quality Requirements】
High resolution, sharp details, and a clean composition are required. The design should clearly separate visual layers while maintaining excellent readability and strong visual appeal.`
    }
  ];

  // 3大閱讀動線
  const flows = [
    { name: 'F 型垂直', desc: '左上出發，水平掃視後沿左側向下' },
    { name: 'Z 型對角', desc: '左上出發，對角線至左下，再至右下' },
    { name: 'S 型蛇形', desc: '左右來回引導，如同蛇行般連續' },
  ];

  const currentStructureObj = structures.find(s => s.name === selectedStructure);
  const currentStyleObj = styles.find(s => s.name === selectedStyle);

  // 判斷是否需要顯示閱讀動線 (雙重防呆邏輯)
  let flowDisabledReason = '';
  if (!currentStyleObj?.hasFlow) {
    flowDisabledReason = `您選擇的【${selectedStyle}】已自帶排版邏輯，不需要額外設定閱讀動線。`;
  } else if (selectedStructure !== '資訊圖表') {
    flowDisabledReason = `您選擇的結構為【${selectedStructure}】，側重整體視覺配置與敘事，不需單一動線引導。`;
  }
  const showFlow = !flowDisabledReason; // 如果沒有停用原因，就顯示動線

  // 動態生成提示詞
  const generatePrompt = () => {
    const cleanStyleName = selectedStyle.split(' ')[0]; // 移除括號內的英文
    let prompt = `請擔任資訊設計專家，針對 【${topic || '您的主題名稱'}】 生成一張 【${aspectRatio}】 ${selectedStructure}。\n\n`;

    // 依據新的雙重防呆邏輯決定是否加入閱讀動線指令
    if (showFlow) {
      prompt += `【閱讀動線】\n採用 【${selectedFlow}】 閱讀動線，起點位於 【左上角/頂部中央】，終點位於 【右下角/底部中央】。\n\n`;
    }

    prompt += `【結構要求】\n${currentStructureObj?.reqs}\n`;
    prompt += `- 【重要排版規範】：版面邊緣或底部必須安排「適度留白」，嚴禁將背景填滿複雜元素，需預留乾淨的視覺空間以便放置聯絡人、聯絡電話與 QR Code。\n\n`;
    
    // 視覺風格段落（支援自動串接專屬提示詞）
    let stylePrompt = `【視覺風格】\n採用 【${cleanStyleName}】 風格，主色調為 【請填入色系，如：企業藍/暖色系】，確保畫面具備該風格的專屬視覺特徵。`;
    if (currentStyleObj?.extraPrompt) {
      stylePrompt += `\n\n【專屬要求】\n${currentStyleObj.extraPrompt}`;
    }
    prompt += stylePrompt + `\n\n`;

    // 根據選定的結構動態帶入內容限制
    prompt += `【內容限制】\n${currentStructureObj?.contentLimit}\n\n`;

    // 若啟用角色，則將人物提示詞加在最後
    if (includeCharacter) {
      prompt += `${CHARACTER_PROMPT}`;
    }

    return prompt.trim();
  };

  const handleCopy = () => {
    const textToCopy = generatePrompt();
    const textArea = document.createElement("textarea");
    textArea.value = textToCopy;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('複製失敗', err);
    }
    document.body.removeChild(textArea);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-indigo-900 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-indigo-500" />
              宜仁居家 - 資訊圖表提示詞產生器
            </h1>
            <p className="text-slate-500 mt-1">快速組合專業 AI 繪圖指令，提升內容產出效率。</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* 左側：設定面板 */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
              
              {/* 主題設定 */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <LayoutTemplate className="w-4 h-4 text-slate-400" />
                  1. 圖表主題 (Topic)
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="請輸入圖表主題，例如：AI 影片生成四大工具"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                />
              </div>

              {/* 版面結構設定 */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-slate-400" />
                  2. 版面結構 (Structure)
                </label>
                <div className="relative">
                  <select
                    value={selectedStructure}
                    onChange={(e) => setSelectedStructure(e.target.value)}
                    className="w-full appearance-none px-4 py-2.5 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                  >
                    {structures.map((s) => (
                      <option key={s.name} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
                <p className="text-xs text-slate-500 ml-1">定位：{currentStructureObj?.desc}</p>
              </div>

              {/* 比例設定 */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Ratio className="w-4 h-4 text-slate-400" />
                  3. 圖片比例 (Aspect Ratio)
                </label>
                <div className="relative">
                  <select
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value)}
                    className="w-full appearance-none px-4 py-2.5 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                  >
                    <option value="9:16 縱向">9:16 縱向 (適合短影音、手機閱讀)</option>
                    <option value="16:9 橫向">16:9 橫向 (適合電腦簡報、YouTube)</option>
                    <option value="1:1 方形">1:1 方形 (適合 IG 貼文)</option>
                    <option value="3:4 縱向">3:4 縱向 (適合 Facebook / IG 貼文)</option>
                    <option value="4:3 橫向">4:3 橫向 (適合傳統簡報)</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>

              {/* 風格設定 */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-slate-400" />
                  4. 視覺風格 (Style)
                </label>
                <div className="relative">
                  <select
                    value={selectedStyle}
                    onChange={(e) => setSelectedStyle(e.target.value)}
                    className="w-full appearance-none px-4 py-2.5 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                  >
                    {styles.map((s) => (
                      <option key={s.name} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
                <p className="text-xs text-slate-500 ml-1">特色：{currentStyleObj?.desc}</p>
              </div>

              {/* 動線設定 */}
              <div className={`space-y-2 transition-opacity duration-300 ${!showFlow ? 'opacity-50' : 'opacity-100'}`}>
                <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Replace className="w-4 h-4 text-slate-400" />
                  5. 閱讀動線 (Flow)
                </label>
                {showFlow ? (
                  <>
                    <div className="relative">
                      <select
                        value={selectedFlow}
                        onChange={(e) => setSelectedFlow(e.target.value)}
                        className="w-full appearance-none px-4 py-2.5 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                      >
                        {flows.map((f) => (
                          <option key={f.name} value={f.name}>{f.name}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 ml-1">說明：{flows.find(f => f.name === selectedFlow)?.desc}</p>
                  </>
                ) : (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3 text-amber-800">
                    <Info className="w-5 h-5 flex-shrink-0" />
                    <div className="text-sm">
                      <strong>動線設定已自動停用：</strong>
                      <p className="mt-1">{flowDisabledReason}系統將自動從提示詞中移除動線指令。</p>
                    </div>
                  </div>
                )}
              </div>

              {/* 導覽角色設定 */}
              <div className="space-y-2 pt-2">
                <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-400" />
                  6. 專屬導覽角色 (Character Guide)
                </label>
                <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={includeCharacter}
                    onChange={(e) => setIncludeCharacter(e.target.checked)}
                    className="w-5 h-5 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                  />
                  <div className="flex flex-col">
                    <span className="text-sm text-slate-700 font-medium">加入「導覽主角」專屬提示詞</span>
                    <span className="text-xs text-slate-500">自動附加中英文雙語的 3D 角色視覺指令</span>
                  </div>
                </label>
              </div>

            </div>
          </div>

          {/* 右側：提示詞預覽與輸出區 */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 overflow-hidden flex flex-col h-full">
              
              <div className="bg-slate-800 px-4 py-3 border-b border-slate-700 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-2 text-sm text-slate-400 font-mono">Prompt_Preview</span>
                </div>
                <button
                  onClick={handleCopy}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                    copied 
                      ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
                      : 'bg-indigo-600 text-white hover:bg-indigo-500 border border-transparent'
                  }`}
                >
                  {copied ? (
                    <><Check className="w-4 h-4" /> 複製成功！</>
                  ) : (
                    <><Copy className="w-4 h-4" /> 複製提示詞</>
                  )}
                </button>
              </div>

              <div className="p-6 flex-grow bg-[#1e293b]">
                <textarea
                  readOnly
                  value={generatePrompt()}
                  className="w-full h-full min-h-[300px] bg-transparent text-slate-200 font-mono text-sm resize-none outline-none leading-relaxed whitespace-pre-wrap"
                />
              </div>
              
              <div className="bg-slate-800 px-6 py-3 border-t border-slate-700">
                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5" />
                  提示：複製後，請記得將括號 【 】 內需要手動選擇的部分（如方向、色系）替換為您的實際需求。
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}