/**
 * MINEGOV 360 - MineGov AI Conversational Governance Assistant
 * Provides intelligent data-driven answers, explainability, and action shortcuts.
 */

class MineGovAssistant {
  constructor() {
    this.isOpen = false;
  }

  init() {
    this.setupEventListeners();
  }

  setupEventListeners() {
    const input = document.getElementById("ai-assistant-input");
    if (input) {
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          this.handleUserQuery(input.value);
          input.value = "";
        }
      });
    }
  }

  toggleDrawer() {
    const drawer = document.getElementById("ai-assistant-drawer");
    if (!drawer) return;

    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      drawer.classList.add("open");
    } else {
      drawer.classList.remove("open");
    }
  }

  askPreset(queryText) {
    this.handleUserQuery(queryText);
  }

  handleUserQuery(query) {
    if (!query.trim()) return;

    const chatBody = document.getElementById("ai-assistant-messages");
    if (!chatBody) return;

    // Append User Message
    chatBody.innerHTML += `
      <div style="display: flex; justify-content: flex-end; margin-bottom: 12px;">
        <div style="background: var(--primary); color: white; padding: 10px 14px; border-radius: var(--radius-lg) var(--radius-lg) 2px var(--radius-lg); font-size: 13px; max-width: 80%;">
          ${query}
        </div>
      </div>
    `;

    // Show Typing indicator
    const typingId = `typing-${Date.now()}`;
    chatBody.innerHTML += `
      <div id="${typingId}" style="display: flex; gap: 8px; align-items: center; margin-bottom: 12px; font-size: 12px; color: var(--text-dim);">
        <span class="ai-pulse-dot"></span> MineGov AI analyzing statutory database & telemetry...
      </div>
    `;
    chatBody.scrollTop = chatBody.scrollHeight;

    setTimeout(() => {
      const typingElem = document.getElementById(typingId);
      if (typingElem) typingElem.remove();

      const response = this.generateStructuredResponse(query.toLowerCase());

      chatBody.innerHTML += `
        <div style="display: flex; gap: 10px; margin-bottom: 16px;">
          <div style="width: 28px; height: 28px; border-radius: 50%; background: linear-gradient(135deg, #6366f1, #0ea5e9); display: flex; align-items: center; justify-content: center; color: white; font-size: 12px; font-weight: 700; flex-shrink: 0;">
            AI
          </div>
          <div style="background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); padding: 14px; border-radius: 2px var(--radius-lg) var(--radius-lg) var(--radius-lg); font-size: 12px; color: var(--text-main); flex: 1; display: flex; flex-direction: column; gap: 8px; line-height: 1.5;">
            ${response}
          </div>
        </div>
      `;
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 600);
  }

  generateStructuredResponse(q) {
    const state = window.store.state;

    if (q.includes("critical") || q.includes("highest risk") || q.includes("risk mines")) {
      const highRisk = state.mines.filter(m => m.aiRiskScore >= 75);
      return `
        <div><strong>📊 Statutory Risk Scan:</strong> ${highRisk.length} mines currently meet or exceed the High-Risk threshold (&ge;75/100).</div>
        <div style="background: var(--bg-surface); padding: 8px; border-radius: var(--radius-sm); margin: 4px 0;">
          ${highRisk.map(m => `<div>&bull; <strong>${m.id} (${m.name})</strong>: Risk Score <strong>${m.aiRiskScore}</strong> | Compliance ${m.complianceScore}%</div>`).join('')}
        </div>
        <div><strong>🔍 Primary Root Cause:</strong> Clustered around haul road stability non-conformances and delayed contractor certification.</div>
        <div><strong>💡 Recommendation:</strong> Issue immediate show-cause notices for overdue corrective actions.</div>
        <button class="btn btn-primary btn-sm" style="width: fit-content; margin-top: 4px;" onclick="window.app.navigate('ai-insights'); window.assistant.toggleDrawer();">
          Open AI Governance Intelligence &rarr;
        </button>
      `;
    }

    if (q.includes("overdue") || q.includes("corrective")) {
      const overdues = state.correctiveActions.filter(a => a.status !== "CLOSED");
      return `
        <div><strong>⏱️ Overdue Action Audit:</strong> Found ${overdues.length} active corrective actions across the mining network.</div>
        <div style="background: var(--bg-surface); padding: 8px; border-radius: var(--radius-sm); margin: 4px 0;">
          ${overdues.map(a => `<div>&bull; <strong>${a.id}</strong>: ${a.issue} (${a.mineId}) - <span style="color: var(--status-critical);">${a.deadline}</span></div>`).join('')}
        </div>
        <div><strong>⚠️ Escalation Status:</strong> Tier 2 Area General Manager notifications are active.</div>
        <button class="btn btn-primary btn-sm" style="width: fit-content; margin-top: 4px;" onclick="window.app.navigate('corrective'); window.assistant.toggleDrawer();">
          View CAPA Lifecycle Board &rarr;
        </button>
      `;
    }

    if (q.includes("contractor")) {
      const highRiskCon = state.contractors.sort((a, b) => b.riskScore - a.riskScore)[0];
      return `
        <div><strong>👷 Contractor Risk Intelligence:</strong> <strong>${highRiskCon.name} (${highRiskCon.id})</strong> has the highest risk profile (Score: ${highRiskCon.riskScore}/100).</div>
        <div style="background: var(--bg-surface); padding: 8px; border-radius: var(--radius-sm); margin: 4px 0;">
          <div>&bull; Active Workers: <strong>${highRiskCon.activeWorkers}</strong> across ${highRiskCon.activeMineSites.join(', ')}</div>
          <div>&bull; VTC Training: <strong>${highRiskCon.trainingStatus}</strong></div>
          <div>&bull; Open Violations: <strong>${highRiskCon.openViolations}</strong></div>
        </div>
        <div><strong>💡 Recommendation:</strong> Mandate biometric verification before allowing contract workers into active blasting zones.</div>
        <button class="btn btn-primary btn-sm" style="width: fit-content; margin-top: 4px;" onclick="window.app.navigate('contractors'); window.assistant.toggleDrawer();">
          Inspect Contractor Governance &rarr;
        </button>
      `;
    }

    if (q.includes("m-17") || q.includes("jharia")) {
      const m17 = state.mines.find(m => m.id === "M-17") || state.mines[0];
      return `
        <div><strong>⛏️ Mine Diagnostic: ${m17.name} (${m17.id})</strong></div>
        <div style="background: var(--bg-surface); padding: 8px; border-radius: var(--radius-sm); margin: 4px 0;">
          <div>&bull; AI Risk Score: <strong>${m17.aiRiskScore}/100</strong> (${m17.riskLevel})</div>
          <div>&bull; Compliance Rating: <strong>${m17.complianceScore}%</strong></div>
          <div>&bull; Open Violations: <strong>${m17.openViolations}</strong> | Overdue Actions: <strong>${m17.overdueActions}</strong></div>
        </div>
        <div><strong>🔍 Contributing Factors:</strong> ${m17.aiFactors.map(f => f.label).slice(0, 2).join('; ')}.</div>
        <button class="btn btn-primary btn-sm" style="width: fit-content; margin-top: 4px;" onclick="window.app.openMineDrawer('M-17'); window.assistant.toggleDrawer();">
          Open M-17 Deep Dive Drawer &rarr;
        </button>
      `;
    }

    return `
      <div><strong>🤖 MineGov AI Query Response:</strong></div>
      <div>Analyzing telemetry for "<em>${q}</em>"...</div>
      <div>Current overall compliance is at <strong>${state.stats.overallCompliance}%</strong> with <strong>${state.stats.minesMonitored} mines</strong> online. All DGMS statutory monitoring channels are active.</div>
      <div>You can ask for specific mine IDs (e.g. <em>"M-17"</em>), overdue CAPA actions, or contractor risk ratings.</div>
    `;
  }
}

window.assistant = new MineGovAssistant();
