import React, { useState } from "react";
import { Download, Plus, Trash2, Edit, Save, Eye, FileCode, Check } from "lucide-react";
import { ebmReport, statinReport } from "../data/ebmData";

export default function ReportCompiler() {
  const [selectedReportId, setSelectedReportId] = useState("fasting");
  const [reportData, setReportData] = useState(ebmDataClone("fasting"));
  const [activeTab, setActiveTab] = useState("edit-claims");
  const [editingClaimIndex, setEditingClaimIndex] = useState(null);
  const [showExportSuccess, setShowExportSuccess] = useState(false);

  function ebmDataClone(reportId) {
    const target = reportId === "fasting" ? ebmReport : statinReport;
    return JSON.parse(JSON.stringify(target));
  }

  const handleReportChange = (reportId) => {
    setSelectedReportId(reportId);
    setReportData(ebmDataClone(reportId));
    setEditingClaimIndex(null);
  };

  const handleSaveClaim = (index, updatedClaim) => {
    const updated = { ...reportData };
    updated.claims[index] = updatedClaim;
    setReportData(updated);
    setEditingClaimIndex(null);
  };

  const handleAddClaim = () => {
    const updated = { ...reportData };
    const newNum = updated.claims.length + 1;
    updated.claims.push({
      id: `claim-new-${Date.now()}`,
      num: newNum,
      title: `新主張 ${newNum}`,
      statement: "請輸入此飲食法宣稱的主張內容...",
      verdict: "評估中",
      ratingClass: "vc-unproven",
      summary: "請輸入一句話科學理由..."
    });
    setReportData(updated);
    setEditingClaimIndex(updated.claims.length - 1);
  };

  const handleDeleteClaim = (index) => {
    const updated = { ...reportData };
    updated.claims.splice(index, 1);
    // Re-number
    updated.claims = updated.claims.map((c, idx) => ({
      ...c,
      num: idx + 1,
      title: c.title.replace(/\d+/, idx + 1)
    }));
    setReportData(updated);
    if (editingClaimIndex === index) setEditingClaimIndex(null);
  };

  const handleChapterTextChange = (idx, field, value) => {
    const updated = { ...reportData };
    updated.chapters[idx][field] = value;
    setReportData(updated);
  };

  // Compile the entire data into a single standalone HTML file.
  // It embeds a highly polished version of the expert's CSS and Javascript.
  const handleExportHTML = () => {
    const compiledHTML = generateStandaloneHTML(reportData);
    const blob = new Blob([compiledHTML], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ebm-appraisal-${reportData.title.toLowerCase().replace(/[^a-z0-9]/g, "-") || "report"}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setShowExportSuccess(true);
    setTimeout(() => setShowExportSuccess(false), 3000);
  };

  return (
    <div className="card compiler-card">
      <div className="card-header">
        <h3 className="card-title text-brand">🛠️ EBM 實證報告自建與單頁網頁導出工具</h3>
        <span className="badge badge-info">
          編輯以下報告內容與文獻，並直接導出成如專家網站一般排版優美的**單一 HTML 檔案**，方便您部署至 GitHub/Cloudflare Pages。
        </span>
      </div>

      <div className="card-body">
        {/* Report Selector Dropdown */}
        <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontWeight: 700, fontSize: 14.5 }}>選擇編輯的報告主題：</span>
          <select
            value={selectedReportId}
            onChange={(e) => handleReportChange(e.target.value)}
            className="topic-select-dropdown"
            style={{ width: "auto", minWidth: 260 }}
          >
            <option value="fasting">16:8 斷食法實證評析</option>
            <option value="statin">Statin合併治療(初級預防)</option>
          </select>
        </div>

        {/* Compiler Navigation tabs */}
        <div className="compiler-tabs">
          <button
            onClick={() => setActiveTab("edit-claims")}
            className={`comp-tab-btn ${activeTab === "edit-claims" ? "active" : ""}`}
          >
            <Edit size={16} /> 編輯核心主張與判定
          </button>
          <button
            onClick={() => setActiveTab("edit-chapters")}
            className={`comp-tab-btn ${activeTab === "edit-chapters" ? "active" : ""}`}
          >
            <FileCode size={16} /> 編輯章節內文
          </button>
          <button
            onClick={() => handleExportHTML()}
            className="comp-tab-btn btn-success-tab"
            style={{ marginLeft: "auto" }}
          >
            {showExportSuccess ? <Check size={16} className="text-success" /> : <Download size={16} />}
            <span>{showExportSuccess ? "導出成功！" : "導出單一 HTML 網頁"}</span>
          </button>
        </div>

        {/* Tab 1: Edit Claims Verdict Matrix */}
        {activeTab === "edit-claims" && (
          <div className="comp-section">
            <h4 className="comp-sec-title">編輯六大主張判定矩陣</h4>
            <div className="claims-editor-list">
              {reportData.claims.map((claim, idx) => (
                <div key={claim.id} className="claim-editor-row">
                  {editingClaimIndex === idx ? (
                    // Edit Mode Form
                    <div className="claim-edit-form">
                      <div className="form-row">
                        <div className="form-group flex-1">
                          <label>主張標題 (Title)</label>
                          <input
                            type="text"
                            value={claim.title}
                            onChange={(e) => {
                              const updated = { ...claim, title: e.target.value };
                              const next = { ...reportData };
                              next.claims[idx] = updated;
                              setReportData(next);
                            }}
                          />
                        </div>
                        <div className="form-group flex-1">
                          <label>判定結論 (Verdict Chip)</label>
                          <input
                            type="text"
                            value={claim.verdict}
                            onChange={(e) => {
                              const updated = { ...claim, verdict: e.target.value };
                              const next = { ...reportData };
                              next.claims[idx] = updated;
                              setReportData(next);
                            }}
                          />
                        </div>
                        <div className="form-group">
                          <label>結論分類樣式 (Rating Class)</label>
                          <select
                            value={claim.ratingClass}
                            onChange={(e) => {
                              const updated = { ...claim, ratingClass: e.target.value };
                              const next = { ...reportData };
                              next.claims[idx] = updated;
                              setReportData(next);
                            }}
                          >
                            <option value="vc-strong">證據充分 (Strong)</option>
                            <option value="vc-moderate">部分成立 (Moderate)</option>
                            <option value="vc-weak">證據薄弱 (Weak)</option>
                            <option value="vc-contra">與證據牴觸 (Contra)</option>
                            <option value="vc-risk">有條件風險 (Risk)</option>
                            <option value="vc-unproven">未證實 / 等效 (Unproven)</option>
                          </select>
                        </div>
                      </div>

                      <div className="form-group">
                        <label>主張宣稱內容 (Claim Statement)</label>
                        <textarea
                          rows="2"
                          value={claim.statement}
                          onChange={(e) => {
                            const updated = { ...claim, statement: e.target.value };
                            const next = { ...reportData };
                            next.claims[idx] = updated;
                            setReportData(next);
                          }}
                        />
                      </div>

                      <div className="form-group">
                        <label>一句話科學理由與限制 (Scientific Summary)</label>
                        <textarea
                          rows="2"
                          value={claim.summary}
                          onChange={(e) => {
                            const updated = { ...claim, summary: e.target.value };
                            const next = { ...reportData };
                            next.claims[idx] = updated;
                            setReportData(next);
                          }}
                        />
                      </div>

                      <div className="form-actions">
                        <button
                          onClick={() => setEditingClaimIndex(null)}
                          className="btn btn-brand"
                        >
                          <Save size={14} /> 確定
                        </button>
                      </div>
                    </div>
                  ) : (
                    // Display Mode Row
                    <div className="claim-display-row">
                      <span className="claim-disp-num">{claim.num}</span>
                      <div className="claim-disp-main">
                        <div className="claim-disp-meta">
                          <span className="claim-disp-title">{claim.title}</span>
                          <span className={`verdict-chip ${claim.ratingClass}`}>{claim.verdict}</span>
                        </div>
                        <p className="claim-disp-text">宣稱：{claim.statement}</p>
                        <p className="claim-disp-summary">理由：{claim.summary}</p>
                      </div>
                      <div className="claim-disp-actions">
                        <button
                          onClick={() => setEditingClaimIndex(idx)}
                          className="btn btn-icon-only"
                          title="編輯"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteClaim(idx)}
                          className="btn btn-icon-only text-error"
                          title="刪除"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <button onClick={handleAddClaim} className="btn btn-outline" style={{ marginTop: 16 }}>
              <Plus size={16} /> 新增主張項目
            </button>
          </div>
        )}

        {/* Tab 2: Edit Chapters */}
        {activeTab === "edit-chapters" && (
          <div className="comp-section">
            <h4 className="comp-sec-title">編輯各章節內文 (支援 HTML 與 &lt;cite class="ref" data-ref="N"&gt; 標籤)</h4>
            <div className="chapters-editor-list">
              {reportData.chapters.map((ch, idx) => (
                <div key={ch.id} className="chapter-editor-box">
                  <h5 className="chapter-box-title">§ 第 {ch.chapterNum} 章：{ch.title}</h5>
                  <div className="form-group">
                    <label>前導導讀段落 (Lead text)</label>
                    <input
                      type="text"
                      className="input-full"
                      value={ch.lead}
                      onChange={(e) => handleChapterTextChange(idx, "lead", e.target.value)}
                    />
                  </div>

                  <div className="dual-textbox-grid">
                    <div className="form-group">
                      <label>專業人員版內容 (Pro Version Content - HTML)</label>
                      <textarea
                        rows="8"
                        className="textarea-mono"
                        value={ch.proContent}
                        onChange={(e) => handleChapterTextChange(idx, "proContent", e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label>一般大眾版內容 (Public Version Content - HTML)</label>
                      <textarea
                        rows="8"
                        className="textarea-mono"
                        value={ch.publicContent}
                        onChange={(e) => handleChapterTextChange(idx, "publicContent", e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Subroutine to generate a completely self-contained, single-file HTML version of the report,
// embedding the custom style sheet and the app logic!
function generateStandaloneHTML(data) {
  const serializedClaims = JSON.stringify(data.claims, null, 2);
  const serializedReferences = JSON.stringify(data.references, null, 2);
  
  // Format chapters into an inline fallback object
  const chaptersMap = {};
  data.chapters.forEach((ch) => {
    chaptersMap[ch.id] = `
      <section class="chapter" id="${ch.id}" data-title="${ch.title}">
        <h2 class="ch-title"><span class="ch-num">${ch.chapterNum}</span> ${ch.title}</h2>
        <p class="lead">${ch.lead}</p>
        <div class="pro-only">${ch.proContent}</div>
        <div class="public-only">${ch.publicContent}</div>
      </section>
    `.trim();
  });

  const serializedChapters = JSON.stringify(chaptersMap, null, 2);

  return `<!doctype html>
<html lang="zh-Hant-TW">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${data.title}</title>
  <meta name="description" content="${data.subtitle} - 實證醫學關鍵評析報告" />
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%230e7c86'/%3E%3Ctext x='32' y='42' font-family='Arial,sans-serif' font-size='26' font-weight='900' fill='white' text-anchor='middle'%3EEBM%3C/text%3E%3C/svg%3E" />
  
  <style>
    /* Premium Clinical CSS System */
    :root {
      --bg: #f6f7f9; --surface: #ffffff; --ink: #1c2530; --ink-soft: #48566b; --muted: #8593a6;
      --line: #e3e8ef; --line-strong: #cfd8e3;
      --brand: #0e7c86; --brand-d: #0a5e66; --brand-l: #e3f4f5;
      --pro: #0e7c86; --public: #6b3fa0;
      /* rating colors */
      --vc-strong: #197a45; --vc-strong-bg: #e6f5ec;
      --vc-moderate: #1f6f9e; --vc-moderate-bg: #e6f1f8;
      --vc-weak: #a8761b; --vc-weak-bg: #fbf1dd;
      --vc-contra: #b13636; --vc-contra-bg: #fbe9e9;
      --vc-risk: #b4530a; --vc-risk-bg: #fbeede;
      --vc-unproven: #5a6675; --vc-unproven-bg: #eef1f5;
      --radius: 12px; --radius-s: 8px;
      --font: "Noto Sans TC",-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;
    }
    
    * { box-sizing: border-box; border-radius: 0 !important; } /* Sharp corners as directive */
    body {
      margin: 0; background: var(--bg); color: var(--ink); font-family: var(--font);
      font-size: 16.5px; line-height: 1.78; -webkit-font-smoothing: antialiased;
    }
    
    .topbar {
      position: sticky; top: 0; z-index: 40; background: rgba(255,255,255,.92);
      backdrop-filter: saturate(160%) blur(8px); border-bottom: 1px solid var(--line);
    }
    .topbar-inner {
      max-width: 1240px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; padding: 10px 18px;
    }
    .brand { display: flex; align-items: center; gap: 11px; }
    .brand-mark {
      display: grid; place-items: center; width: 38px; height: 38px;
      background: linear-gradient(135deg,var(--brand),var(--brand-d)); color: #fff; font-weight: 900; font-size: 13px;
    }
    .brand-txt { display: flex; flex-direction: column; line-height: 1.25; }
    .brand-txt strong { font-size: 15px; }
    .brand-txt small { color: var(--muted); font-size: 11px; }
    
    .mode-switch { display: inline-flex; background: #eef1f5; border: 1px solid var(--line); border-radius: 999px !important; padding: 3px; }
    .mode-btn {
      border: 0; background: transparent; padding: 7px 14px; border-radius: 999px !important; cursor: pointer;
      font-size: 13.5px; font-weight: 600; color: var(--ink-soft); transition: .18s;
    }
    .mode-btn.is-active { background: #fff; color: var(--brand-d); box-shadow: 0 1px 3px rgba(16,33,54,.16); }
    body.mode-public .mode-btn.is-active { color: var(--public); }
    
    .layout { max-width: 1240px; margin: 0 auto; display: grid; grid-template-columns: 264px minmax(0,1fr); gap: 30px; padding: 0 18px; }
    .sidebar { position: sticky; top: 62px; align-self: start; height: calc(100vh - 78px); overflow-y: auto; padding: 18px 6px 18px 0; }
    .sidebar-head { font-size: 12px; font-weight: 700; color: var(--muted); padding: 6px 10px; text-transform: uppercase; }
    .toc { display: flex; flex-direction: column; gap: 1px; margin-top: 6px; }
    .toc a {
      display: flex; gap: 9px; align-items: baseline; padding: 8px 11px; color: var(--ink-soft);
      text-decoration: none; font-size: 14px; border-left: 2px solid transparent; transition: .15s;
    }
    .toc a:hover { background: #eef1f5; }
    .toc a.active { background: var(--brand-l); color: var(--brand-d); border-left-color: var(--brand); font-weight: 600; }
    body.mode-public .toc a.active { background: #f0eafa; color: var(--public); border-left-color: var(--public); }
    
    .main { padding: 26px 0 60px; min-width: 0; }
    .chapter {
      background: var(--surface); border: 1px solid var(--line);
      padding: 30px 34px; margin: 0 0 26px; box-shadow: 0 1px 2px rgba(16,33,54,.06); scroll-margin-top: 74px;
    }
    .ch-title { font-size: 25px; line-height: 1.35; margin: 0 0 18px; font-weight: 800; display: flex; gap: 12px; align-items: baseline; }
    .ch-num {
      display: inline-grid; place-items: center; min-width: 30px; height: 30px; padding: 0 8px;
      background: var(--brand-l); color: var(--brand-d); font-size: 15px; font-weight: 800;
    }
    body.mode-public .ch-num { background: #f0eafa; color: var(--public); }
    
    .chapter h3 { font-size: 18px; margin: 26px 0 8px; padding-bottom: 5px; border-bottom: 1px solid var(--line); }
    .chapter p { margin: 10px 0; }
    .chapter ul, .chapter ol { padding-left: 1.4em; }
    
    /* Dual audience classes */
    body.mode-pro .public-only { display: none; }
    body.mode-public .pro-only { display: none; }
    .pro-only, .public-only { border-left: 3px solid var(--brand-l); padding-left: 14px; margin: 14px 0; }
    .public-only { border-left-color: #f0eafa; }
    
    .claim-card { border: 1px solid var(--line-strong); margin: 18px 0; background: #fcfdfe; }
    .claim-head { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #f1f4f8; }
    .claim-tag { font-size: 11.5px; font-weight: 800; color: var(--ink-soft); background: #fff; border: 1px solid var(--line-strong); padding: 2px 9px; }
    .claim-text { margin: 0; padding: 13px 16px; font-style: normal; font-size: 16px; }
    
    .verdict-chip {
      display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 800;
      padding: 4px 11px; border-radius: 999px !important; white-space: nowrap;
    }
    .vc-strong { color: var(--vc-strong); background: var(--vc-strong-bg); }
    .vc-moderate { color: var(--vc-moderate); background: var(--vc-moderate-bg); }
    .vc-weak { color: var(--vc-weak); background: var(--vc-weak-bg); }
    .vc-contra { color: var(--vc-contra); background: var(--vc-contra-bg); }
    .vc-risk { color: var(--vc-risk); background: var(--vc-risk-bg); }
    .vc-unproven { color: var(--vc-unproven); background: var(--vc-unproven-bg); }
    
    .callout { padding: 14px 16px; margin: 16px 0; border: 1px solid var(--line); border-left: 4px solid var(--brand); background: var(--brand-l); }
    .co-evidence { border-left-color: var(--vc-moderate); background: var(--vc-moderate-bg); }
    .co-warn { border-left-color: var(--vc-risk); background: var(--vc-risk-bg); }
    .co-bottom { border-left-color: var(--ink); background: #eef1f5; }
    
    .data-table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14.5px; border: 1px solid var(--line); }
    .data-table th, .data-table td { padding: 9px 12px; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }
    .data-table thead th { background: #f1f4f8; font-weight: 700; color: var(--ink-soft); }
    
    a.cite { font-weight: 700; font-size: .82em; color: var(--brand-d); text-decoration: none; vertical-align: super; }
    a.cite::before { content: "["; } a.cite::after { content: "]"; }
    
    .ref-list { list-style: none; padding: 0; }
    .ref-list li { display: grid; grid-template-columns: 34px 1fr; gap: 10px; padding: 11px 8px; border-bottom: 1px solid var(--line); font-size: 14px; }
    .ref-list li::before { content: counter(r) "."; counter-increment: r; font-weight: 800; color: var(--brand-d); text-align: right; }
    .ref-list { counter-reset: r; }
    .ref-back { margin-left: 8px; font-size: 12px; }
    .ref-back a { color: var(--muted); text-decoration: none; }
    
    .cite-pop {
      position: absolute; z-index: 55; max-width: 380px; background: #fff; border: 1px solid var(--line-strong);
      box-shadow: 0 10px 30px rgba(16,33,54,.18); padding: 12px 14px; font-size: 13px; line-height: 1.6; display: none;
    }
    .cite-pop .cp-n { font-weight: 800; color: var(--brand-d); margin-right: 5px; }
    
    .page-foot { margin-top: 10px; color: var(--muted); font-size: 13px; border-top: 1px dashed var(--line-strong); padding-top: 16px; }
    
    @media (max-width: 880px) {
      .layout { grid-template-columns: 1fr; }
      .sidebar { display: none; } /* Simplified for export mobile layout */
    }
    
    @media print {
      .topbar, .sidebar { display: none !important; }
      .layout { display: block; }
      .chapter { border: 0; border-bottom: 1px solid #ccc; box-shadow: none; }
      .pro-only, .public-only { display: block !important; border: 0; padding-left: 0; }
    }
  </style>
</head>
<body class="mode-pro">

  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <span class="brand-mark">EBM</span>
        <div class="brand-txt">
          <strong>${data.title}</strong>
          <small>${data.subtitle}</small>
        </div>
      </div>
      <div class="mode-switch">
        <button class="mode-btn is-active" id="btn-pro">專業人員版</button>
        <button class="mode-btn" id="btn-public">民眾版</button>
      </div>
    </div>
  </header>

  <div class="layout">
    <aside class="sidebar">
      <div class="sidebar-head">目錄 Contents</div>
      <nav class="toc" id="toc-nav"></nav>
    </aside>

    <main class="main">
      <!-- Summary Table -->
      <div style="margin-bottom: 30px;">
        <h3 style="color: var(--brand); margin-bottom: 15px;">核心主張與實證判定一覽</h3>
        <table class="data-table">
          <thead>
            <tr><th>主張</th><th>飲食法宣稱</th><th>EBM 判定</th><th>科學理由</th></tr>
          </thead>
          <tbody id="claims-tbody"></tbody>
        </table>
      </div>

      <div id="chapters-container"></div>
      
      <section class="chapter" id="references" data-title="參考文獻">
        <h2 class="ch-title"><span class="ch-num">§</span> 參考文獻 References (AMA)</h2>
        <ol class="ref-list" id="refs-ol"></ol>
      </section>

      <footer class="page-foot">
        <p>${data.meta.disclaimer}</p>
        <p>研究與整合：OpenEvidence (Crossref 驗證) + PubMed | 導出時間: ${new Date().toLocaleDateString()}</p>
      </footer>
    </main>
  </div>

  <div id="citePop" class="cite-pop"></div>

  <script>
    // Embedded App Script
    const CLAIMS = ${serializedClaims};
    const REFS = ${serializedReferences};
    const CHAPTERS = ${serializedChapters};

    const $ = (s) => document.querySelector(s);
    
    // Switch Reader Mode
    function setMode(mode) {
      document.body.className = "mode-" + mode;
      document.querySelectorAll(".mode-btn").forEach(btn => {
        btn.classList.toggle("is-active", btn.id === "btn-" + mode);
      });
    }
    
    $("#btn-pro").addEventListener("click", () => setMode("pro"));
    $("#btn-public").addEventListener("click", () => setMode("public"));

    // Render claims table
    const tbody = $("#claims-tbody");
    CLAIMS.forEach(c => {
      tbody.innerHTML += \`<tr>
        <td style="font-weight:700;">\${c.title}</td>
        <td>\${c.statement}</td>
        <td><span class="verdict-chip \${c.ratingClass}">\${c.verdict}</span></td>
        <td>\${c.summary}</td>
      </tr>\`;
    });

    // Render chapters
    const container = $("#chapters-container");
    const toc = $("#toc-nav");
    let chIdx = 0;
    
    for (const [id, html] of Object.entries(CHAPTERS)) {
      // Parse citations
      let parsed = html;
      let citIdx = 0;
      parsed = parsed.replace(/<cite class="ref" data-ref="(\\d+)"><\\/cite>/g, (m, num) => {
        return \`<a href="#ref-\${num}" class="cite" data-ref="\${num}" id="cite-\${id}-\${num}-\${citIdx++}">\${num}</a>\`;
      });
      
      container.innerHTML += parsed;
      
      const title = $( "#" + id ).getAttribute("data-title");
      toc.innerHTML += \`<a href="#\${id}" class="toc-link" id="toc-link-\${id}">
        <span class="tnum">\${chIdx++}</span>
        <span class="ttxt">\${title}</span>
      </a>\`;
    }
    
    toc.innerHTML += \`<a href="#references" class="toc-link" id="toc-link-references">
      <span class="tnum">§</span>
      <span class="ttxt">參考文獻</span>
    </a>\`;

    // Render references
    const refsOl = $("#refs-ol");
    REFS.forEach(r => {
      let backHtml = "";
      // Construct simple back-links
      document.querySelectorAll(\`a.cite[data-ref="\${r.n}"]\`).forEach(citeLink => {
        const id = citeLink.id;
        const chName = id.split("-")[1].toUpperCase();
        backHtml += \` <span class="ref-back"><a href="#\${id}">↩ \${chName}</a></span>\`;
      });
      
      refsOl.innerHTML += \`<li id="ref-\${r.n}">
        <div class="ref-body">
          \${r.ama} \${r.doi ? \`<a href="https://doi.org/\${r.doi}" target="_blank">doi:\${r.doi}</a>\` : ""}
          \${backHtml}
        </div>
      </li>\`;
    });

    // Citation Popover card
    const pop = $("#citePop");
    let timer;
    
    document.addEventListener("mouseover", (e) => {
      const cite = e.target.closest("a.cite");
      if (cite) {
        clearTimeout(timer);
        const refNum = parseInt(cite.getAttribute("data-ref"));
        const ref = REFS.find(r => r.n === refNum);
        if (ref) {
          pop.innerHTML = \`<span class="cp-n">[\${ref.n}]</span> \${ref.ama}\`;
          pop.style.display = "block";
          const rect = cite.getBoundingClientRect();
          pop.style.top = (window.scrollY + rect.bottom + 8) + "px";
          pop.style.left = Math.min(window.scrollX + rect.left, window.scrollX + document.documentElement.clientWidth - pop.offsetWidth - 14) + "px";
        }
      }
    });

    document.addEventListener("mouseout", (e) => {
      if (e.target.closest("a.cite")) {
        timer = setTimeout(() => pop.style.display = "none", 200);
      }
    });

    pop.addEventListener("mouseenter", () => clearTimeout(timer));
    pop.addEventListener("mouseleave", () => pop.style.display = "none");

    // TOC Active Scroll-spy
    window.addEventListener("scroll", () => {
      const pos = window.scrollY + 120;
      let current = "ch0";
      
      for (const id of Object.keys(CHAPTERS)) {
        if ($("#" + id).offsetTop <= pos) current = id;
      }
      if ($("#references").offsetTop <= pos) current = "references";
      
      document.querySelectorAll(".toc-link").forEach(link => {
        link.classList.toggle("active", link.id === "toc-link-" + current);
      });
    }, { passive: true });
  </script>
</body>
</html>`;
}
