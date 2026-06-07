import React, { useState } from "react";
import { Info, Play, Pause, RotateCcw } from "lucide-react";

export default function FastingTimeline({ mode }) {
  const [hours, setHours] = useState(16);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playInterval, setPlayInterval] = useState(null);

  // Physiology simulation curves based on clinical literature (cabo 2019, ho 1988)
  const getInsulin = (h) => {
    if (h <= 4) return 90 - h * 5; // slowly declines
    if (h <= 12) return 70 - (h - 4) * 7; // drops rapidly after digestion
    return Math.max(10, 14 - (h - 12) * 0.4); // flatlines at fasting baseline
  };

  const getGlycogen = (h) => {
    if (h <= 4) return 100;
    return Math.max(15, 100 - (h - 4) * 4.25); // depleting liver glycogen
  };

  const getGH = (h) => {
    if (h <= 12) return 5; // baseline
    return Math.min(100, 5 + Math.pow(h - 12, 1.8) * 4.5); // pulse spikes at late fast
  };

  const getAutophagy = (h) => {
    if (h <= 12) return 0; // inactive in fed state
    if (h <= 18) return Math.round((h - 12) * 3); // very mild activation (0 to 18%) at 16-18h
    return Math.min(100, 18 + (h - 18) * 6.5); // rises but peaks at 24-48h
  };

  const timelineInfo = [
    {
      range: [0, 4],
      stage: "飽食期 (Fed State)",
      pro: "外源性葡萄糖與氨基酸大量輸入。高血糖刺激胰臟 β 細胞分泌胰島素，抑制脂肪動員（Lipolysis）並活化 mTORC1 促進蛋白質同化合成。此階段細胞自噬完全受到抑制。",
      public: "進食後的消化吸收期。這時候血糖上升，胰島素處於高峰。身體正忙著吸收食物的營養，把能量存起來，這時體內是不會啟動任何排毒（細胞自噬）的。"
    },
    {
      range: [5, 11],
      stage: "吸收後期 (Post-absorptive State)",
      pro: "消化完成，外源葡萄糖耗竭。血糖降至正常基線，胰島素水準開始下降，胰高血糖素上升。肝醣分解（Glycogenolysis）啟動，作為大腦及周邊組織之主要能源。",
      public: "消化完畢期。食物已經消化得差不多了，血糖回歸正常。胰島素開始往下降。身體開始動用肝臟儲存的「肝醣」來充當燃料，維持日常活動。"
    },
    {
      range: [12, 15],
      stage: "空腹早期 / 代謝切換 (Early Fasting / Metabolic Switch)",
      pro: "空腹 12 小時以上，肝醣存量減半。游離脂肪酸（FFA）自脂肪細胞大量釋放，肝臟 β-氧化加速。部分脂肪酸轉化為酮體（如 β-羥基丁酸），開始進行代謝燃料切換（Metabolic Switch）。",
      public: "空腹早期（脂肪燃燒啟動）。空腹滿 12 小時後，肝醣已經消耗了一半以上。這時胰島素已經降到很低，身體開始大量分解脂肪當燃料，並產生「酮體」供給大腦，燃脂引擎正式發動！"
    },
    {
      range: [16, 20],
      stage: "限時進食臨界期 (TRE Window - 16h)",
      pro: "空腹 16 小時。生長激素出現脈衝式分泌（主要是促進脂肪分解以防低血糖），肝醣接近枯竭。外周血單核細胞（PBMC）可偵測到自噬標記的輕微活化（約 12-20%），但肝臟、骨骼肌等深層組織的自噬作用在此階段依然非常局限。若無進食，肌肉分解大於合成。",
      public: "16 小時斷食終點（微弱排毒）。這是 16:8 規定的空腹終點。此時燃脂率很高，生長激素也會升高（為了幫忙燒脂肪、防低血糖）。在排毒（細胞自噬）方面，血液中可以測到「剛開始」有一點點微弱的自噬反應，但肝臟和肌肉等身體深層器官的自噬還非常不明顯。如果此時不補充蛋白質又沒運動，肌肉很容易開始流失。"
    },
    {
      range: [21, 24],
      stage: "空腹期 / 自噬活化期 (Fasting / Autophagy Activation)",
      pro: "空腹 20 小時以上。肝醣完全枯竭，糖質新生（Gluconeogenesis）為維持血糖主幹。體內環境高度飢餓，AMPK 通路強烈活化，mTORC1 受到深度抑制，細胞自噬（Autophagy）在多個重要器官開始呈現顯著上升（LC3-II/I 比例翻倍）。生長激素達到高峰。",
      public: "深層空腹期（自噬真正啟動）。空腹超過 20 小時，肝醣已經完全用光。這時細胞真正感受到飢餓危機，開始大張旗鼓地啟動「細胞自噬」，吃掉並回收老舊廢物。生長激素也達到高峰。注意：這種深層排毒通常需要餓這麼久，16:8 是很難達到這個狀態的。"
    }
  ];

  const currentInfo = timelineInfo.find(
    (item) => hours >= item.range[0] && hours <= item.range[1]
  ) || timelineInfo[0];

  const togglePlay = () => {
    if (isPlaying) {
      clearInterval(playInterval);
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      const interval = setInterval(() => {
        setHours((prev) => {
          if (prev >= 24) {
            clearInterval(interval);
            setIsPlaying(false);
            return 24;
          }
          return prev + 1;
        });
      }, 500);
      setPlayInterval(interval);
    }
  };

  const resetTimeline = () => {
    if (playInterval) clearInterval(playInterval);
    setIsPlaying(false);
    setHours(16);
  };

  return (
    <div className="card timeline-card">
      <div className="card-header">
        <h3 className="card-title text-brand">🕒 24小時空腹生理反應時序模擬器</h3>
        <span className="badge badge-info">
          <Info size={14} style={{ marginRight: 4 }} />
          拖動滑桿，觀察人體在不同空腹時數下的生化動態。
        </span>
      </div>

      <div className="card-body">
        {/* Slider Controls */}
        <div className="controls-row">
          <div className="slider-container">
            <span className="slider-label">空腹時間：<strong>{hours}</strong> 小時</span>
            <input
              type="range"
              min="0"
              max="24"
              value={hours}
              onChange={(e) => {
                if (isPlaying) togglePlay();
                setHours(parseInt(e.target.value));
              }}
              className="timeline-slider"
            />
            <div className="slider-ticks">
              {[0, 4, 8, 12, 16, 20, 24].map((t) => (
                <span
                  key={t}
                  className={`tick-mark ${hours === t ? "active" : ""}`}
                  onClick={() => setHours(t)}
                >
                  {t}h
                </span>
              ))}
            </div>
          </div>

          <div className="action-buttons">
            <button
              onClick={togglePlay}
              className={`btn ${isPlaying ? "btn-warn" : "btn-brand"}`}
              aria-label={isPlaying ? "暫停" : "播放"}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              <span>{isPlaying ? "暫停" : "模擬播放"}</span>
            </button>
            <button
              onClick={resetTimeline}
              className="btn btn-outline"
              aria-label="重設"
            >
              <RotateCcw size={16} />
              <span>重設至16h</span>
            </button>
          </div>
        </div>

        {/* Dynamic Charts/Progress Bars */}
        <div className="metrics-grid">
          {/* Insulin */}
          <div className="metric-box">
            <div className="metric-meta">
              <span className="metric-name">🩸 血液胰島素 (Insulin)</span>
              <span className="metric-val">{Math.round(getInsulin(hours))}%</span>
            </div>
            <div className="progress-bar-bg">
              <div
                className="progress-bar-fill progress-insulin"
                style={{ width: `${getInsulin(hours)}%` }}
              ></div>
            </div>
            <span className="metric-hint">高胰島素抑制脂肪燃燒；低胰島素有利脂肪分解</span>
          </div>

          {/* Liver Glycogen */}
          <div className="metric-box">
            <div className="metric-meta">
              <span className="metric-name">🔋 肝醣存量 (Liver Glycogen)</span>
              <span className="metric-val">{Math.round(getGlycogen(hours))}%</span>
            </div>
            <div className="progress-bar-bg">
              <div
                className="progress-bar-fill progress-glycogen"
                style={{ width: `${getGlycogen(hours)}%` }}
              ></div>
            </div>
            <span className="metric-hint">主要儲備能源，耗竭後身體被迫燃脂</span>
          </div>

          {/* Growth Hormone */}
          <div className="metric-box">
            <div className="metric-meta">
              <span className="metric-name">⚡ 生長激素 (Growth Hormone)</span>
              <span className="metric-val">{Math.round(getGH(hours))}%</span>
            </div>
            <div className="progress-bar-bg">
              <div
                className="progress-bar-fill progress-gh"
                style={{ width: `${getGH(hours)}%` }}
              ></div>
            </div>
            <span className="metric-hint">空腹時上升以動員脂肪，無進食下無法增肌</span>
          </div>

          {/* Autophagy */}
          <div className="metric-box">
            <div className="metric-meta">
              <span className="metric-name">♻️ 細胞自噬活性 (Autophagy)</span>
              <span className="metric-val">{getAutophagy(hours)}%</span>
            </div>
            <div className="progress-bar-bg">
              <div
                className="progress-bar-fill progress-autophagy"
                style={{ width: `${getAutophagy(hours)}%` }}
              ></div>
            </div>
            <span className="metric-hint">細胞清除廢物機制，16h僅極微活化，24h+才顯著</span>
          </div>
        </div>

        {/* Dynamic Explanation Card */}
        <div className="timeline-explanation-card">
          <div className="explanation-header">
            <span className="stage-badge">{currentInfo.stage}</span>
            <span className="time-badge">{hours} 小時</span>
          </div>
          <div className="explanation-body">
            {mode === "pro" ? (
              <p dangerouslySetInnerHTML={{ __html: currentInfo.pro }}></p>
            ) : (
              <p>{currentInfo.public}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
