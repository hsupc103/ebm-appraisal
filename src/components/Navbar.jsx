import React, { useEffect, useState } from "react";
import { Sun, Moon, FileText, Activity, ShieldAlert, Cpu } from "lucide-react";

export default function Navbar({ activeTab, setActiveTab, mode, setMode }) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Check local storage or defaults
    const savedTheme = localStorage.getItem("ebm_theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("ebm_theme", nextTheme);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* Brand */}
        <div className="nav-brand">
          <div className="nav-brand-mark">EBM</div>
          <div className="nav-brand-txt">
            <strong>EBM 實證醫學評析中心</strong>
            <small>Evidence-Based Medicine Hub</small>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="nav-tabs">
          <button
            onClick={() => setActiveTab("report")}
            className={`nav-tab-btn ${activeTab === "report" ? "active" : ""}`}
          >
            <FileText size={16} />
            <span>實證評析報告</span>
          </button>
          <button
            onClick={() => setActiveTab("timeline")}
            className={`nav-tab-btn ${activeTab === "timeline" ? "active" : ""}`}
          >
            <Activity size={16} />
            <span>空腹生理時序</span>
          </button>
          <button
            onClick={() => setActiveTab("calculator")}
            className={`nav-tab-btn ${activeTab === "calculator" ? "active" : ""}`}
          >
            <ShieldAlert size={16} />
            <span>肌肉保留計算機</span>
          </button>
          <button
            onClick={() => setActiveTab("compiler")}
            className={`nav-tab-btn ${activeTab === "compiler" ? "active" : ""}`}
          >
            <Cpu size={16} />
            <span>報告產生器</span>
          </button>
        </nav>

        {/* Actions & Switches */}
        <div className="nav-actions">
          {/* Mode Switch: Pro vs Public */}
          <div className="mode-switch" role="group" aria-label="閱讀版本切換">
            <button
              onClick={() => {
                setMode("pro");
                document.body.classList.remove("mode-public");
                document.body.classList.add("mode-pro");
              }}
              className={`mode-btn ${mode === "pro" ? "is-active" : ""}`}
              aria-pressed={mode === "pro"}
            >
              專業人員版
            </button>
            <button
              onClick={() => {
                setMode("public");
                document.body.classList.remove("mode-pro");
                document.body.classList.add("mode-public");
              }}
              className={`mode-btn ${mode === "public" ? "is-active" : ""}`}
              aria-pressed={mode === "public"}
            >
              民眾版
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            aria-label="切換深淺色主題"
            title="切換深淺色主題"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
