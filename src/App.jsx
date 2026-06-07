import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AppraisalViewer from "./components/AppraisalViewer";
import FastingTimeline from "./components/FastingTimeline";
import ProteinCalculator from "./components/ProteinCalculator";
import ReportCompiler from "./components/ReportCompiler";

export default function App() {
  const [activeTab, setActiveTab] = useState("report");
  const [mode, setMode] = useState("pro");

  useEffect(() => {
    // Set initial body classes
    document.body.classList.add("mode-pro");
  }, []);

  return (
    <div className="app-container">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mode={mode}
        setMode={setMode}
      />
      
      <main className="app-content">
        {activeTab === "report" && (
          <AppraisalViewer mode={mode} setMode={setMode} />
        )}
        {activeTab === "timeline" && (
          <FastingTimeline mode={mode} />
        )}
        {activeTab === "calculator" && (
          <ProteinCalculator />
        )}
        {activeTab === "compiler" && (
          <ReportCompiler />
        )}
      </main>
    </div>
  );
}
