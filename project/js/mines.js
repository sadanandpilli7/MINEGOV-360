/**
 * MINEGOV 360 - Mine Network Directory Controller
 */

class MinesController {
  constructor() {
    this.searchQuery = "";
    this.selectedState = "ALL";
    this.selectedRisk = "ALL";
  }

  init() {
    this.renderStateFilterOptions();
    this.renderMinesDirectory();

    window.store.subscribe("state_changed", () => {
      this.renderMinesDirectory();
    });

    const searchInput = document.getElementById("mines-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchQuery = e.target.value.toLowerCase();
        this.renderMinesDirectory();
      });
    }
  }

  renderStateFilterOptions() {
    const select = document.getElementById("mines-state-filter");
    if (!select) return;

    const states = [...new Set(window.store.state.mines.map(m => m.state))];
    select.innerHTML = `<option value="ALL">All States</option>` + states.map(s => `
      <option value="${s}">${s}</option>
    `).join('');

    select.addEventListener("change", (e) => {
      this.selectedState = e.target.value;
      this.renderMinesDirectory();
    });
  }

  setRiskFilter(riskLevel) {
    this.selectedRisk = riskLevel;
    this.renderMinesDirectory();
  }

  renderMinesDirectory() {
    const grid = document.getElementById("mines-directory-grid");
    if (!grid) return;

    let mines = window.store.state.mines;

    if (this.selectedState !== "ALL") {
      mines = mines.filter(m => m.state === this.selectedState);
    }

    if (this.selectedRisk !== "ALL") {
      mines = mines.filter(m => m.riskLevel === this.selectedRisk);
    }

    if (this.searchQuery) {
      mines = mines.filter(m => 
        m.id.toLowerCase().includes(this.searchQuery) ||
        m.name.toLowerCase().includes(this.searchQuery) ||
        m.district.toLowerCase().includes(this.searchQuery) ||
        m.state.toLowerCase().includes(this.searchQuery) ||
        m.coalfield.toLowerCase().includes(this.searchQuery)
      );
    }

    if (mines.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1;">
          <div class="state-empty-box">
            <div class="state-empty-title">No Mining Sites Found</div>
            <div class="state-empty-desc">No mines match your selected filter criteria.</div>
          </div>
        </div>
      `;
      return;
    }

    grid.innerHTML = mines.map(mine => {
      let riskBadge = "badge-compliant";
      if (mine.aiRiskScore >= 75) riskBadge = "badge-critical";
      else if (mine.aiRiskScore >= 50) riskBadge = "badge-attention";

      return `
        <div class="card" style="display: flex; flex-direction: column; justify-content: space-between; cursor: pointer;" onclick="window.app.openMineDrawer('${mine.id}')">
          <div>
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
              <span class="badge ${riskBadge}">${mine.riskLevel}</span>
              <span style="font-family: var(--font-mono); font-size: 11px; font-weight: 700; color: var(--primary-light);">${mine.id}</span>
            </div>

            <h3 style="font-size: 14px; font-weight: 700; color: var(--text-main); margin-bottom: 4px;">${mine.name}</h3>
            <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 12px;">${mine.district}, ${mine.state} &bull; ${mine.coalfield}</div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px;">
              <div style="background: var(--bg-surface-elevated); padding: 8px; border-radius: var(--radius-sm);">
                <div style="font-size: 10px; color: var(--text-dim); text-transform: uppercase;">Compliance</div>
                <div style="font-size: 14px; font-weight: 800; font-family: var(--font-mono); color: ${mine.complianceScore >= 90 ? 'var(--status-compliant)' : 'var(--status-attention)'};">${mine.complianceScore}%</div>
              </div>
              <div style="background: var(--bg-surface-elevated); padding: 8px; border-radius: var(--radius-sm);">
                <div style="font-size: 10px; color: var(--text-dim); text-transform: uppercase;">AI Risk Score</div>
                <div style="font-size: 14px; font-weight: 800; font-family: var(--font-mono); color: ${mine.aiRiskScore >= 75 ? 'var(--status-critical)' : 'var(--status-compliant)'};">${mine.aiRiskScore} / 100</div>
              </div>
            </div>

            <div style="font-size: 11px; color: var(--text-dim); display: flex; flex-direction: column; gap: 3px;">
              <div>Type: <strong>${mine.type}</strong> (${mine.capacityMTPA} MTPA)</div>
              <div>Manager: <strong>${mine.manager}</strong></div>
              <div>Open Violations: <strong style="color: ${mine.openViolations > 0 ? 'var(--status-critical)' : 'var(--text-main)'}">${mine.openViolations}</strong></div>
            </div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--border-subtle); padding-top: 10px; margin-top: 12px;">
            <span style="font-size: 10px; font-family: var(--font-mono); color: var(--text-dim);">Last Insp: ${mine.lastInspectionDate}</span>
            <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); window.app.openMineDrawer('${mine.id}')">
              Inspect &rarr;
            </button>
          </div>
        </div>
      `;
    }).join('');
  }
}

window.minesController = new MinesController();
