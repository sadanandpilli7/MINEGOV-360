/**
 * MINEGOV 360 - Master Application Coordinator & View Router
 */

class MineGovApp {
  constructor() {
    this.views = [
      "dashboard",
      "mines",
      "compliance",
      "inspections",
      "corrective",
      "contractors",
      "gis-intel",
      "ai-insights",
      "alerts",
      "reports",
      "audit",
      "ocr",
      "settings"
    ];
    this.gisMapFull = null;
  }

  init() {
    this.startBootLoader();
    this.initClock();
    this.populateTopMineFilter();
    this.setupNavigation();
    this.setupRoleAndLanguage();
  }

  // Startup Boot Sequence Loader
  startBootLoader() {
    const splash = document.getElementById("boot-splash-screen");
    const fill = document.getElementById("boot-progress-fill");
    const lines = document.querySelectorAll(".boot-log-line");

    if (!splash) return;

    let step = 0;
    const interval = setInterval(() => {
      if (step < lines.length) {
        lines[step].classList.add("active");
        if (step > 0) lines[step - 1].classList.add("done");
        if (fill) fill.style.width = `${((step + 1) / lines.length) * 100}%`;
        step++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          splash.classList.add("boot-hidden");
          this.initControllers();
        }, 500);
      }
    }, 350);
  }

  initControllers() {
    if (window.dashboardController) window.dashboardController.init();
    if (window.minesController) window.minesController.init();
    if (window.complianceController) window.complianceController.init();
    if (window.inspectionsController) window.inspectionsController.init();
    if (window.correctiveController) window.correctiveController.init();
    if (window.contractorsController) window.contractorsController.init();
    if (window.aiController) window.aiController.init();
    if (window.alertsController) window.alertsController.init();
    if (window.reportsController) window.reportsController.init();
    if (window.auditController) window.auditController.init();
    if (window.ocrController) window.ocrController.init();
    if (window.assistant) window.assistant.init();
    if (window.demoTour) window.demoTour.init();

    // Default view
    this.navigate(window.store.state.activeView || "dashboard");
  }

  initClock() {
    const timeElem = document.getElementById("live-time-display");
    const dateElem = document.getElementById("live-date-display");

    const update = () => {
      const now = new Date();
      if (timeElem) {
        timeElem.innerText = now.toLocaleTimeString("en-IN", { hour12: false }) + " IST";
      }
      if (dateElem) {
        dateElem.innerText = now.toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' });
      }
    };

    update();
    setInterval(update, 1000);
  }

  populateTopMineFilter() {
    const select = document.getElementById("topbar-mine-filter");
    if (!select) return;

    const mines = window.store.state.mines;
    select.innerHTML = `<option value="ALL">All Mines (42)</option>` + mines.map(m => `
      <option value="${m.id}">${m.id} - ${m.name}</option>
    `).join('');

    select.addEventListener("change", (e) => {
      window.store.setSelectedMine(e.target.value);
    });

    window.store.subscribe("mine_selected", (mineId) => {
      select.value = mineId;
    });
  }

  setupNavigation() {
    document.querySelectorAll(".nav-item").forEach(item => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const viewId = item.getAttribute("data-view");
        if (viewId) {
          this.navigate(viewId);
        }
      });
    });
  }

  navigate(viewId) {
    if (!this.views.includes(viewId)) return;

    // Update active nav items
    document.querySelectorAll(".nav-item").forEach(item => {
      if (item.getAttribute("data-view") === viewId) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    // Update active view panels
    this.views.forEach(v => {
      const el = document.getElementById(`view-${v}`);
      if (el) {
        el.style.display = (v === viewId) ? "block" : "none";
      }
    });

    window.store.setActiveView(viewId);

    // If GIS Intel View, initialize full map
    if (viewId === "gis-intel") {
      this.initFullGisMap();
    }

    // Scroll viewport to top
    const viewport = document.querySelector(".view-content-wrapper");
    if (viewport) viewport.scrollTop = 0;
  }

  initFullGisMap() {
    if (!this.gisMapFull) {
      this.gisMapFull = new MineGovMap("full-gis-viewport-map", {
        onSelectMine: (mine) => {
          this.renderGisInspectorPanel(mine);
        }
      });
      // Select M-17 by default
      const m17 = window.store.state.mines.find(m => m.id === "M-17") || window.store.state.mines[0];
      this.renderGisInspectorPanel(m17);
    } else {
      this.gisMapFull.invalidate();
    }
  }

  renderGisInspectorPanel(mine) {
    const panel = document.getElementById("gis-sidebar-inspector-content");
    if (!panel || !mine) return;

    panel.innerHTML = `
      <div class="inspector-section">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span class="badge ${mine.aiRiskScore >= 75 ? 'badge-critical' : 'badge-compliant'}">${mine.riskLevel}</span>
          <span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-dim);">${mine.id}</span>
        </div>
        <h3 style="font-size: 15px; font-weight: 700; color: var(--text-main); margin-top: 4px;">${mine.name}</h3>
        <div style="font-size: 11px; color: var(--text-muted);">${mine.district}, ${mine.state} &bull; ${mine.coalfield}</div>
      </div>

      <div class="inspector-section">
        <div class="inspector-section-title">Telemetry & Coordinates</div>
        <div style="display: flex; flex-direction: column; gap: 4px; font-size: 12px;">
          <div>GPS: <strong style="font-family: var(--font-mono); color: var(--primary-light);">${mine.coordinates[0].toFixed(4)}° N, ${mine.coordinates[1].toFixed(4)}° E</strong></div>
          <div>Capacity: <strong>${mine.capacityMTPA} MTPA</strong> (${mine.type})</div>
          <div>Mine Manager: <strong>${mine.manager}</strong></div>
        </div>
      </div>

      <div class="inspector-section">
        <div class="inspector-section-title">Risk & Compliance Metrics</div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
          <div style="background: var(--bg-surface-elevated); padding: 8px; border-radius: var(--radius-sm);">
            <div style="font-size: 10px; color: var(--text-dim);">AI Risk Score</div>
            <div style="font-size: 16px; font-weight: 800; font-family: var(--font-mono); color: ${mine.aiRiskScore >= 75 ? 'var(--status-critical)' : 'var(--status-compliant)'};">${mine.aiRiskScore} / 100</div>
          </div>
          <div style="background: var(--bg-surface-elevated); padding: 8px; border-radius: var(--radius-sm);">
            <div style="font-size: 10px; color: var(--text-dim);">Compliance Rating</div>
            <div style="font-size: 16px; font-weight: 800; font-family: var(--font-mono); color: ${mine.complianceScore >= 90 ? 'var(--status-compliant)' : 'var(--status-attention)'};">${mine.complianceScore}%</div>
          </div>
        </div>
      </div>

      <div style="display: flex; gap: 8px; margin-top: 10px;">
        <button class="btn btn-primary btn-sm" style="flex: 1;" onclick="window.app.openMineDrawer('${mine.id}')">
          Deep Dive Profile &rarr;
        </button>
      </div>
    `;
  }

  setupRoleAndLanguage() {
    const roleSelect = document.getElementById("topbar-role-select");
    const langSelect = document.getElementById("topbar-lang-select");

    if (roleSelect) {
      roleSelect.value = window.store.state.currentRole;
      roleSelect.addEventListener("change", (e) => {
        window.store.setRole(e.target.value);
        this.applyRolePermissions(e.target.value);
        this.showToast(`Role switched to: ${roleSelect.options[roleSelect.selectedIndex].text}`, "info");
      });
    }

    if (langSelect) {
      langSelect.value = window.store.state.currentLanguage;
      langSelect.addEventListener("change", (e) => {
        window.store.setLanguage(e.target.value);
        this.applyLanguage(e.target.value);
      });
    }
  }

  applyRolePermissions(role) {
    const userRoleLabel = document.getElementById("current-user-role-label");
    const userNameLabel = document.getElementById("current-user-name");

    if (role === "CORPORATE_MGMT") {
      if (userRoleLabel) userRoleLabel.innerText = "HQ-CORP-EXEC";
      if (userNameLabel) userNameLabel.innerText = "Corporate Management";
    } else if (role === "MINE_OFFICIAL") {
      if (userRoleLabel) userRoleLabel.innerText = "MINE-ADMIN-024";
      if (userNameLabel) userNameLabel.innerText = "Mine Administrator";
    } else if (role === "FIELD_INSPECTOR") {
      if (userRoleLabel) userRoleLabel.innerText = "INS-RAJ-09";
      if (userNameLabel) userNameLabel.innerText = "Raj Kumar (Inspector)";
    } else if (role === "REGULATORY_AUTH") {
      if (userRoleLabel) userRoleLabel.innerText = "DGMS-REG-01";
      if (userNameLabel) userNameLabel.innerText = "DGMS Regulatory Authority";
    }
  }

  applyLanguage(lang) {
    const dict = MINEGOV_DATA.i18n[lang] || MINEGOV_DATA.i18n.en;

    document.querySelectorAll("[data-i18n]").forEach(elem => {
      const key = elem.getAttribute("data-i18n");
      if (dict[key]) {
        elem.innerText = dict[key];
      }
    });

    this.showToast(`Language switched to: ${lang.toUpperCase()}`, "info");
  }

  // Open Detailed Mine Drawer
  openMineDrawer(mineId) {
    const mine = window.store.state.mines.find(m => m.id === mineId);
    if (!mine) return;

    const drawer = document.getElementById("general-drawer-panel");
    const drawerTitle = document.getElementById("drawer-panel-title");
    const drawerBody = document.getElementById("drawer-panel-body");

    drawerTitle.innerText = `${mine.name} (${mine.id})`;

    drawerBody.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div style="background: var(--bg-surface-elevated); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-medium);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span class="badge ${mine.aiRiskScore >= 75 ? 'badge-critical' : 'badge-compliant'}">${mine.riskLevel}</span>
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-dim);">GPS: ${mine.coordinates[0].toFixed(4)}° N, ${mine.coordinates[1].toFixed(4)}° E</span>
          </div>
          <h3 style="font-size: 16px; font-weight: 700; color: var(--text-main);">${mine.name}</h3>
          <div style="font-size: 12px; color: var(--text-muted);">${mine.district}, ${mine.state} &bull; ${mine.coalfield}</div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;">
          <div style="background: var(--bg-surface-elevated); padding: 10px; border-radius: var(--radius-sm); text-align: center;">
            <div style="font-size: 10px; color: var(--text-dim); text-transform: uppercase;">Compliance</div>
            <div style="font-size: 16px; font-weight: 800; font-family: var(--font-mono); color: ${mine.complianceScore >= 90 ? 'var(--status-compliant)' : 'var(--status-attention)'};">${mine.complianceScore}%</div>
          </div>
          <div style="background: var(--bg-surface-elevated); padding: 10px; border-radius: var(--radius-sm); text-align: center;">
            <div style="font-size: 10px; color: var(--text-dim); text-transform: uppercase;">AI Risk Score</div>
            <div style="font-size: 16px; font-weight: 800; font-family: var(--font-mono); color: ${mine.aiRiskScore >= 75 ? 'var(--status-critical)' : 'var(--status-compliant)'};">${mine.aiRiskScore} / 100</div>
          </div>
          <div style="background: var(--bg-surface-elevated); padding: 10px; border-radius: var(--radius-sm); text-align: center;">
            <div style="font-size: 10px; color: var(--text-dim); text-transform: uppercase;">Open Issues</div>
            <div style="font-size: 16px; font-weight: 800; font-family: var(--font-mono); color: var(--status-critical);">${mine.openViolations}</div>
          </div>
        </div>

        <div>
          <h4 style="font-size: 11px; text-transform: uppercase; color: var(--text-dim); margin-bottom: 6px;">Categorical Statutory Breakdown</h4>
          <div style="display: flex; flex-direction: column; gap: 6px; font-size: 12px;">
            <div style="display: flex; justify-content: space-between;"><span>Safety Compliance:</span> <strong>${mine.categories.safety}%</strong></div>
            <div style="display: flex; justify-content: space-between;"><span>Environmental Clearances:</span> <strong>${mine.categories.environment}%</strong></div>
            <div style="display: flex; justify-content: space-between;"><span>Labour & Welfare:</span> <strong>${mine.categories.labour}%</strong></div>
            <div style="display: flex; justify-content: space-between;"><span>Production Standard:</span> <strong>${mine.categories.production}%</strong></div>
            <div style="display: flex; justify-content: space-between;"><span>Contractor Safety Rating:</span> <strong>${mine.categories.contractor}%</strong></div>
          </div>
        </div>

        <div>
          <h4 style="font-size: 11px; text-transform: uppercase; color: var(--text-dim); margin-bottom: 6px;">AI Risk Contributing Factors (XAI)</h4>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            ${(mine.aiFactors || []).map(f => `
              <div style="display: flex; justify-content: space-between; background: var(--bg-surface-elevated); padding: 8px 10px; border-radius: var(--radius-sm); font-size: 11px;">
                <span style="color: var(--text-main);">${f.label}</span>
                <span style="font-family: var(--font-mono); font-weight: 700; color: ${f.weight.includes('+') ? 'var(--status-critical)' : 'var(--status-compliant)'}">${f.weight}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div style="display: flex; gap: 8px; margin-top: 10px;">
          <button class="btn btn-primary" style="flex: 1;" onclick="window.app.navigate('ai-insights'); window.aiController.renderMineRiskProfile('${mine.id}'); window.app.closeDrawer();">
            AI Deep Diagnostic &rarr;
          </button>
          <button class="btn btn-secondary" onclick="window.app.closeDrawer()">
            Close
          </button>
        </div>
      </div>
    `;

    drawer.classList.add("open");
  }

  closeDrawer() {
    const drawer = document.getElementById("general-drawer-panel");
    if (drawer) drawer.classList.remove("open");
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove("open");
  }

  showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let icon = "ℹ️";
    if (type === "success") icon = "✅";
    else if (type === "warning") icon = "⚠️";
    else if (type === "error") icon = "🛑";

    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <div class="toast-content">
        <div class="toast-title">${type.toUpperCase()} NOTIFICATION</div>
        <div class="toast-message">${message}</div>
      </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(100%)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
}

window.app = new MineGovApp();

// Initialize when DOM ready
document.addEventListener("DOMContentLoaded", () => {
  window.app.init();
});
