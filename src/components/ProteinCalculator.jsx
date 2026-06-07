import React, { useState } from "react";
import { Scale, Award, AlertTriangle, ShieldCheck } from "lucide-react";

export default function ProteinCalculator() {
  const [weight, setWeight] = useState(70);
  const [proteinRatio, setProteinRatio] = useState(1.0); // g/kg/day
  const [deficit, setDeficit] = useState(500); // kcal/day
  const [hasTraining, setHasTraining] = useState(false);

  // Estimates based on meta-analysis data (Wycherley 2012, Lowe 2020, Longland 2016, Ogilvie 2022)
  const calculateResults = () => {
    // 30 days weight loss projection based on energy balance
    // 7700 kcal = 1 kg fat/muscle mix.
    const totalDeficit = deficit * 30;
    const estimatedWeightLoss = totalDeficit / 7200; // ~7200 kcal deficit leads to ~1kg fat-muscle loss

    // Determine muscle loss percentage based on inputs
    let muscleLossPercentage = 0.25; // baseline standard restriction (25%)
    let resultType = "standard";

    if (proteinRatio < 0.8) {
      // Low protein
      muscleLossPercentage = hasTraining ? 0.35 : 0.50;
      resultType = "low_protein";
    } else if (proteinRatio >= 1.2 && proteinRatio <= 1.6) {
      // High protein range (Ogilvie 2022 / Wycherley 2012)
      muscleLossPercentage = hasTraining ? 0.10 : 0.20;
      resultType = "high_protein";
    } else if (proteinRatio > 1.6) {
      // Very high protein (Longland 2016 / Schoenfeld 2018)
      muscleLossPercentage = hasTraining ? -0.05 : 0.15; // negative means muscle gain (recomposition)
      resultType = "extreme_protein";
    } else {
      // Moderate protein (0.8 - 1.2)
      muscleLossPercentage = hasTraining ? 0.20 : 0.30;
      resultType = "moderate_protein";
    }

    // Apply 16:8 specific risk weighting if not doing resistance training & protein is low
    // Lowe 2020 observed 65% FFM loss in 16:8 without protein control
    let customTREMuscleLoss = estimatedWeightLoss * (hasTraining ? Math.max(0.10, muscleLossPercentage - 0.05) : Math.max(0.40, muscleLossPercentage * 1.5));
    let customTREFatLoss = estimatedWeightLoss - customTREMuscleLoss;

    // Standard Caloric Restriction (CER) baseline (Wycherley 2012)
    let standardMuscleLoss = estimatedWeightLoss * (hasTraining ? 0.15 : 0.25);
    let standardFatLoss = estimatedWeightLoss - standardMuscleLoss;

    // Optimized high-protein + resistance training EBM recommended pathway
    let optimizedMuscleLoss = estimatedWeightLoss * (hasTraining ? -0.08 : 0.10); // muscle gain if training
    let optimizedFatLoss = estimatedWeightLoss - optimizedMuscleLoss;

    return {
      weightLoss: estimatedWeightLoss,
      tre: {
        fat: Math.max(0, customTREFatLoss),
        muscle: customTREMuscleLoss
      },
      cer: {
        fat: Math.max(0, standardFatLoss),
        muscle: standardMuscleLoss
      },
      opt: {
        fat: Math.max(0, optimizedFatLoss),
        muscle: optimizedMuscleLoss
      },
      type: resultType
    };
  };

  const res = calculateResults();

  const getEBMFeedback = () => {
    switch (res.type) {
      case "low_protein":
        return {
          icon: <AlertTriangle className="text-error" size={24} />,
          title: "⚠️ 肌肉流失高危警訊 (High Risk of Muscle Wasting)",
          text: "您的蛋白質攝取量低於世界衛生組織最低標準（0.8 g/kg/d）。在此狀態下執行 16:8 斷食，極易觸發大量骨骼肌分解以提供糖質新生燃料。預估減去的體重中將有近一半是肌肉，這會顯著降低您的基礎代謝率，極易在停止斷食後迅速復胖 (Lowe 2020, Wycherley 2012)。",
          colorClass: "card-error"
        };
      case "moderate_protein":
      case "standard":
        return {
          icon: <AlertTriangle className="text-warning" size={24} />,
          title: "⚠️ 中度肌肉流失風險 (Moderate Muscle Sparing)",
          text: "您的蛋白質攝取量處於一般日常維持標準。在熱量赤字下，身體仍會分解約 25%-30% 的瘦肉組織。若要最大化保護肌肉，建議提高蛋白質攝取至 1.2 g/kg/d 以上，並配合每週至少兩次的阻力運動 (Ogilvie 2022)。",
          colorClass: "card-warning"
        };
      case "high_protein":
        return {
          icon: <ShieldCheck className="text-success" size={24} />,
          title: "✅ 理想保肌配置 (Excellent Muscle Sparing)",
          text: "您的蛋白質攝取量落於實證醫學推薦黃金區間 (1.2-1.6 g/kg/d)。配合熱量限制，能顯著減緩瘦體組織流失（僅約 10-20%）。若能加入規律阻力訓練（重訓），肌肉流失率可降至最低，達成健康減脂 (Wycherley 2012, Yao 2025)。",
          colorClass: "card-success"
        };
      case "extreme_protein":
        return {
          icon: <Award className="text-brand" size={24} />,
          title: "🏆 運動增肌減脂配置 (Recomposition Potential)",
          text: "高強度蛋白質攝取 (1.6 g/kg/d 以上)。若您同時進行中高強度阻力訓練，身體有極高機率達成「身體重組（Recomposition）」—— 即體脂下降的同時肌肉量上升 (Longland 2016)。請確保腎功能正常，並補充足夠水分。",
          colorClass: "card-brand"
        };
      default:
        return null;
    }
  };

  const feedback = getEBMFeedback();

  return (
    <div className="card calculator-card">
      <div className="card-header">
        <h3 className="card-title text-brand">⚖️ 減重身體組成模擬器（蛋白質與重訓增量效益）</h3>
        <span className="badge badge-info">
          基於 Wycherley 2012 與 Lowe 2020 臨床模型，預估 30 天內減肥流失之脂肪與肌肉比例。
        </span>
      </div>

      <div className="card-body">
        <div className="calc-grid">
          {/* Inputs */}
          <div className="calc-inputs">
            {/* Input 1: Weight */}
            <div className="input-group">
              <label className="input-label">體重 (Weight)：<strong>{weight}</strong> kg</label>
              <input
                type="range"
                min="40"
                max="150"
                value={weight}
                onChange={(e) => setWeight(parseInt(e.target.value))}
                className="calc-range"
              />
            </div>

            {/* Input 2: Protein */}
            <div className="input-group">
              <label className="input-label">
                每日蛋白質攝取量：<strong>{(proteinRatio * weight).toFixed(0)}</strong> 克 
                <span className="sub-label">({proteinRatio.toFixed(1)} g / kg 體重 / 天)</span>
              </label>
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.1"
                value={proteinRatio}
                onChange={(e) => setProteinRatio(parseFloat(e.target.value))}
                className="calc-range"
              />
              <div className="ratio-indicators">
                <span className="ratio-badge badge-err">低蛋白 (&lt;0.8)</span>
                <span className="ratio-badge badge-warn">一般維持 (0.8-1.2)</span>
                <span className="ratio-badge badge-success">醫學推薦 (1.2-1.6)</span>
                <span className="ratio-badge badge-brand">高強度 (&gt;1.6)</span>
              </div>
            </div>

            {/* Input 3: Deficit */}
            <div className="input-group">
              <label className="input-label">每日熱量赤字 (Calorie Deficit)：<strong>{deficit}</strong> kcal</label>
              <input
                type="range"
                min="200"
                max="1000"
                step="50"
                value={deficit}
                onChange={(e) => setDeficit(parseInt(e.target.value))}
                className="calc-range"
              />
              <span className="input-hint">30天累計熱量缺口：{(deficit * 30).toLocaleString()} kcal (預估減重 {res.weightLoss.toFixed(2)} kg)</span>
            </div>

            {/* Input 4: Resistance Training Toggle */}
            <div className="input-checkbox-group">
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  checked={hasTraining}
                  onChange={(e) => setHasTraining(e.target.checked)}
                />
                <span className="checkmark"></span>
                <span className="checkbox-text">規律進行阻力運動/重量訓練 (每週 &ge; 2次)</span>
              </label>
            </div>
          </div>

          {/* Results Comparison Chart */}
          <div className="calc-results">
            <h4 className="chart-title">三種減肥路徑下的「脂肪 vs 肌肉」流失比例對比</h4>
            
            <div className="bar-chart-container">
              {/* Path 1: Blind 16:8 TRE */}
              <div className="chart-row">
                <span className="row-label">⚠️ 盲目執行 16:8 斷食<br/><small>(未管理飲食/無重訓)</small></span>
                <div className="row-bars">
                  <div className="bar-wrapper">
                    <div className="bar fat-bar" style={{ width: `${Math.max(5, (res.tre.fat / res.weightLoss) * 100)}%` }}>
                      {(res.tre.fat).toFixed(2)} kg ({(res.tre.fat / res.weightLoss * 100).toFixed(0)}%)
                    </div>
                    <span className="bar-legend">減去脂肪</span>
                  </div>
                  <div className="bar-wrapper">
                    <div className="bar muscle-bar" style={{ width: `${Math.max(5, (res.tre.muscle / res.weightLoss) * 100)}%` }}>
                      {res.tre.muscle.toFixed(2)} kg ({(res.tre.muscle / res.weightLoss * 100).toFixed(0)}%)
                    </div>
                    <span className="bar-legend">流失肌肉</span>
                  </div>
                </div>
              </div>

              {/* Path 2: Standard Caloric Restriction */}
              <div className="chart-row">
                <span className="row-label">⚖️ 傳統卡路里控制<br/><small>(一般蛋白/無重訓)</small></span>
                <div className="row-bars">
                  <div className="bar-wrapper">
                    <div className="bar fat-bar" style={{ width: `${(res.cer.fat / res.weightLoss) * 100}%` }}>
                      {res.cer.fat.toFixed(2)} kg ({(res.cer.fat / res.weightLoss * 100).toFixed(0)}%)
                    </div>
                  </div>
                  <div className="bar-wrapper">
                    <div className="bar muscle-bar" style={{ width: `${(res.cer.muscle / res.weightLoss) * 100}%` }}>
                      {res.cer.muscle.toFixed(2)} kg ({(res.cer.muscle / res.weightLoss * 100).toFixed(0)}%)
                    </div>
                  </div>
                </div>
              </div>

              {/* Path 3: EBM Optimized Pathway */}
              <div className="chart-row">
                <span className="row-label">💎 EBM 實證黃金方案<br/><small>(高蛋白 + 規律重訓)</small></span>
                <div className="row-bars">
                  {res.opt.muscle < 0 ? (
                    // Muscle gain scenario
                    <>
                      <div className="bar-wrapper">
                        <div className="bar fat-bar" style={{ width: "100%" }}>
                          {res.opt.fat.toFixed(2)} kg (100% 減脂)
                        </div>
                      </div>
                      <div className="bar-wrapper">
                        <div className="bar muscle-gain-bar" style={{ width: `${Math.min(100, (Math.abs(res.opt.muscle) / res.weightLoss) * 100)}%` }}>
                          +{Math.abs(res.opt.muscle).toFixed(2)} kg (增肌)
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="bar-wrapper">
                        <div className="bar fat-bar" style={{ width: `${(res.opt.fat / res.weightLoss) * 100}%` }}>
                          {res.opt.fat.toFixed(2)} kg ({(res.opt.fat / res.weightLoss * 100).toFixed(0)}%)
                        </div>
                      </div>
                      <div className="bar-wrapper">
                        <div className="bar muscle-bar" style={{ width: `${(res.opt.muscle / res.weightLoss) * 100}%` }}>
                          {res.opt.muscle.toFixed(2)} kg ({(res.opt.muscle / res.weightLoss * 100).toFixed(0)}%)
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* EBM Feedback Alert Box */}
        {feedback && (
          <div className={`feedback-alert ${feedback.colorClass}`}>
            <div className="feedback-icon">{feedback.icon}</div>
            <div className="feedback-content">
              <h4 className="feedback-title">{feedback.title}</h4>
              <p className="feedback-text">{feedback.text}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
