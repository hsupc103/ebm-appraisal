import React, { useState, useEffect, useRef } from "react";
import { Search, ChevronRight, FileText, Users, ArrowUp, Printer } from "lucide-react";
import { ebmReport, statinReport } from "../data/ebmData";

export default function AppraisalViewer({ mode, setMode }) {
  const [selectedReportId, setSelectedReportId] = useState("fasting");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeChapter, setActiveChapter] = useState("ch0");
  const [hoveredCitation, setHoveredCitation] = useState(null);
  const [hoverPos, setHoverPos] = useState({ top: 0, left: 0 });
  const [flashRefId, setFlashRefId] = useState(null);
  const [flashCiteId, setFlashCiteId] = useState(null);

  const hoverTimer = useRef(null);
  const chaptersRef = useRef({});

  const report = selectedReportId === "fasting" ? ebmReport : statinReport;

  // Reset active chapter and scroll when report changes
  useEffect(() => {
    setActiveChapter("ch0");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [selectedReportId]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      let current = "ch0";

      report.chapters.forEach((ch) => {
        const el = chaptersRef.current[ch.id];
        if (el && el.offsetTop <= scrollPos) {
          current = ch.id;
        }
      });
      // check references section
      const refEl = chaptersRef.current["references"];
      if (refEl && refEl.offsetTop <= scrollPos) {
        current = "references";
      }

      setActiveChapter(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [selectedReportId]);

  const handleContainerClick = (e) => {
    // Event delegation for citations
    const citeEl = e.target.closest("a.cite");
    if (citeEl) {
      e.preventDefault();
      const refId = citeEl.getAttribute("data-ref");
      jumpToRef(refId);
      return;
    }

    // Event delegation for reference back-links
    const backEl = e.target.closest("a.ref-back-link");
    if (backEl) {
      e.preventDefault();
      const citeId = backEl.getAttribute("data-cite");
      jumpToCite(citeId);
      return;
    }
  };

  const handleContainerMouseOver = (e) => {
    const citeEl = e.target.closest("a.cite");
    if (citeEl) {
      clearTimeout(hoverTimer.current);
      const refNum = parseInt(citeEl.getAttribute("data-ref"));
      const ref = report.references.find((r) => r.n === refNum);
      if (ref) {
        const rect = citeEl.getBoundingClientRect();
        setHoveredCitation(ref);
        setHoverPos({
          top: window.scrollY + rect.bottom + 8,
          left: Math.min(
            window.scrollX + rect.left,
            window.scrollX + document.documentElement.clientWidth - 390
          )
        });
      }
    }
  };

  const handleContainerMouseOut = (e) => {
    const citeEl = e.target.closest("a.cite");
    if (citeEl) {
      hoverTimer.current = setTimeout(() => {
        setHoveredCitation(null);
      }, 200);
    }
  };

  const jumpToRef = (refId) => {
    const el = document.getElementById(`ref-${refId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setFlashRefId(parseInt(refId));
      setTimeout(() => setFlashRefId(null), 2000);
    }
  };

  const jumpToCite = (citeId) => {
    const el = document.getElementById(citeId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setFlashCiteId(citeId);
      setTimeout(() => setFlashCiteId(null), 2000);
    }
  };

  const scrollToSection = (id) => {
    const el = chaptersRef.current[id];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Helper to inject interactive links into citation tags
  // Sourced via OpenEvidence: replaces <cite class="ref" data-ref="N"></cite> with <a class="cite" data-ref="N" id="cite-N-index">N</a>
  const parseCitations = (htmlText, chId) => {
    let index = 0;
    // We use a regex to replace the <cite> tags
    return htmlText.replace(/<cite class="ref" data-ref="(\d+)"><\/cite>/g, (match, refNum) => {
      const citeId = `cite-${chId}-${refNum}-${index++}`;
      return `<a class="cite" data-ref="${refNum}" id="${citeId}" href="#ref-${refNum}">${refNum}</a>`;
    });
  };

  // Filter chapters based on search terms
  const filteredChapters = report.chapters.filter((ch) => {
    if (!searchTerm) return true;
    const s = searchTerm.toLowerCase();
    const titleMatch = ch.title.toLowerCase().includes(s);
    const leadMatch = ch.lead.toLowerCase().includes(s);
    const content = mode === "pro" ? ch.proContent : ch.publicContent;
    const contentMatch = content.toLowerCase().includes(s);
    return titleMatch || leadMatch || contentMatch;
  });

  return (
    <div className="layout">
      {/* Sidebar Table of Contents */}
      <aside className="sidebar" aria-label="章節目錄">
        <div className="sidebar-topic-selector">
          <select
            value={selectedReportId}
            onChange={(e) => setSelectedReportId(e.target.value)}
            className="topic-select-dropdown"
          >
            <option value="fasting">16:8 斷食法實證評析</option>
            <option value="statin">Statin合併治療(初級預防)</option>
          </select>
        </div>

        <div className="sidebar-search">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="搜尋文獻或主張..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="sidebar-head">目錄 Contents</div>
        <nav className="toc">
          {report.chapters.map((ch, idx) => (
            <a
              key={ch.id}
              onClick={() => scrollToSection(ch.id)}
              className={activeChapter === ch.id ? "active" : ""}
              href={`#${ch.id}`}
            >
              <span className="tnum">{idx}</span>
              <span className="ttxt">{ch.title}</span>
            </a>
          ))}
          <a
            onClick={() => scrollToSection("references")}
            className={activeChapter === "references" ? "active" : ""}
            href="#references"
          >
            <span className="tnum">§</span>
            <span className="ttxt">參考文獻</span>
          </a>
        </nav>

        <div className="sidebar-foot">
          <span className="src-badge">來源：{report.meta.sources}</span>
          <span className="src-badge">引用格式：{report.meta.citations}</span>
        </div>
      </aside>

      {/* Main Report Container */}
      <main id="main" className="main">
        {/* Claim Cards Summary (Quick overview in Ch0 style) */}
        {activeChapter === "ch0" && (
          <div className="claims-summary-grid">
            <h3 className="section-title text-brand">核心主張與實證判定一覽</h3>
            <div className="claims-table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>主張項目</th>
                    <th>宣稱內容</th>
                    <th>EBM 證據判定</th>
                    <th>一句話科學理由</th>
                  </tr>
                </thead>
                <tbody>
                  {report.claims.map((claim) => (
                    <tr key={claim.id}>
                      <td style={{ fontWeight: 800 }}>{claim.title}</td>
                      <td>{claim.statement}</td>
                      <td>
                        <span className={`verdict-chip ${claim.ratingClass}`}>
                          {claim.verdict}
                        </span>
                      </td>
                      <td>{claim.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Dynamic Chapters */}
        <article
          id="report"
          className="report"
          onClick={handleContainerClick}
          onMouseOver={handleContainerMouseOver}
          onMouseOut={handleContainerMouseOut}
        >
          {filteredChapters.map((ch) => {
            const rawContent = mode === "pro" ? ch.proContent : ch.publicContent;
            const parsedContent = parseCitations(rawContent, ch.id);

            return (
              <section
                key={ch.id}
                id={ch.id}
                className="chapter"
                ref={(el) => (chaptersRef.current[ch.id] = el)}
              >
                <h2 className="ch-title">
                  <span className="ch-num">{ch.chapterNum}</span>
                  {ch.title}
                </h2>
                <p className="lead" dangerouslySetInnerHTML={{ __html: ch.lead }}></p>
                <div
                  className="chapter-body-text"
                  dangerouslySetInnerHTML={{ __html: parsedContent }}
                ></div>
              </section>
            );
          })}

          {/* References Section */}
          <section
            id="references"
            className="chapter references-chapter"
            ref={(el) => (chaptersRef.current["references"] = el)}
          >
            <h2 className="ch-title">
              <span className="ch-num">§</span>
              參考文獻 References (AMA)
            </h2>
            <p className="ref-note">
              共 <strong>{report.references.length}</strong> 篇，均為同儕審查文獻或臨床指引，經 OpenEvidence crossref 驗證。點擊內文 <span className="cite-demo">[1]</span> 可跳至對應文獻；點擊文獻可回到內文引用處。
            </p>

            <ol className="ref-list">
              {report.references.map((ref) => {
                // Find all citations pointing to this reference to construct back-links
                const backLinks = [];
                report.chapters.forEach((ch) => {
                  const content = mode === "pro" ? ch.proContent : ch.publicContent;
                  let idx = 0;
                  content.replace(/<cite class="ref" data-ref="(\d+)"><\/cite>/g, (match, refNum) => {
                    if (parseInt(refNum) === ref.n) {
                      backLinks.push({
                        citeId: `cite-${ch.id}-${ref.n}-${idx}`,
                        label: `${ch.chapterNum}章`
                      });
                    }
                    idx++;
                  });
                });

                return (
                  <li
                    key={ref.n}
                    id={`ref-${ref.n}`}
                    className={flashRefId === ref.n ? "flash" : ""}
                  >
                    <div className="ref-body">
                      <span dangerouslySetInnerHTML={{ __html: ref.ama }}></span>
                      {ref.doi && (
                        <span className="doi">
                          <a
                            href={`https://doi.org/${ref.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            doi:{ref.doi}
                          </a>
                        </span>
                      )}
                      
                      {/* Back-links to text */}
                      <span className="ref-back">
                        {backLinks.map((bl, bIdx) => (
                          <span key={bl.citeId}>
                            {bIdx > 0 && ", "}
                            <a
                              href={`#${bl.citeId}`}
                              data-cite={bl.citeId}
                              className="ref-back-link"
                            >
                              ↩ 回到內文 ({bl.label})
                            </a>
                          </span>
                        ))}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        </article>

        {/* Footer */}
        <footer className="page-foot">
          <p>
            本報告為實證文獻評析，<strong>非個別醫療建議</strong>。{report.meta.disclaimer}
          </p>
          <p className="gen-note">
            研究與整合：{report.meta.sources} ｜ 報告最後更新日 {report.meta.lastUpdated}
          </p>
        </footer>
      </main>

      {/* Floating Hover Card */}
      {hoveredCitation && (
        <div
          className="cite-pop"
          role="tooltip"
          style={{
            top: hoverPos.top,
            left: hoverPos.left,
            position: "absolute",
            display: "block"
          }}
          onMouseEnter={() => clearTimeout(hoverTimer.current)}
          onMouseLeave={() => setHoveredCitation(null)}
        >
          <span className="cp-n">[{hoveredCitation.n}]</span>
          <span dangerouslySetInnerHTML={{ __html: hoveredCitation.ama }}></span>
          {hoveredCitation.doi && (
            <span className="doi" style={{ display: "block", marginTop: 4 }}>
              <a
                href={`https://doi.org/${hoveredCitation.doi}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                doi:{hoveredCitation.doi}
              </a>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
