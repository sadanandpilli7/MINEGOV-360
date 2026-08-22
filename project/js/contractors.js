/**
 * MINEGOV 360 - Contractor Governance & Safety Compliance Controller
 */

class ContractorsController {
  constructor() {}

  init() {
    this.renderContractorsGrid();
    window.store.subscribe("state_changed", () => {
      this.renderContractorsGrid();
    });
  }

  renderContractorsGrid() {
    const grid = document.getElementById("contractors-cards-grid");
    if (!grid) return;

    const contractors = window.store.state.contractors;

    grid.innerHTML = contractors.map(con => `
      <div class="card" style="display: flex; flex-direction: column; justify-content: space-between; cursor: pointer;" onclick="window.contractorsController.openContractorProfile('${con.id}')">
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
            <span class="badge ${con.riskScore >= 70 ? 'badge-critical' : (con.riskScore >= 50 ? 'badge-attention' : 'badge-compliant')}">
              ${con.safetyRating}
            </span>
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-dim);">${con.id}</span>
          </div>

          <h3 style="font-size: 15px; font-weight: 700; color: var(--text-main); margin-bottom: 4px;">${con.name}</h3>
          <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 12px;">Active in Mines: <strong>${con.activeMineSites.join(', ')}</strong></div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px;">
            <div style="background: var(--bg-surface-elevated); padding: 8px; border-radius: var(--radius-sm);">
              <div style="font-size: 10px; color: var(--text-dim); text-transform: uppercase;">Active Workforce</div>
              <div style="font-size: 14px; font-weight: 700; font-family: var(--font-mono); color: var(--text-main);">${con.activeWorkers} Workers</div>
            </div>
            <div style="background: var(--bg-surface-elevated); padding: 8px; border-radius: var(--radius-sm);">
              <div style="font-size: 10px; color: var(--text-dim); text-transform: uppercase;">Compliance Score</div>
              <div style="font-size: 14px; font-weight: 700; font-family: var(--font-mono); color: ${con.complianceScore >= 85 ? 'var(--status-compliant)' : 'var(--status-critical)'};">${con.complianceScore}%</div>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 4px; font-size: 11px; color: var(--text-muted);">
            <div><strong>Training Status:</strong> ${con.trainingStatus}</div>
            <div><strong>Document Validity:</strong> ${con.docStatus}</div>
            <div><strong>Open Violations:</strong> <span style="color: ${con.openViolations > 0 ? 'var(--status-critical)' : 'var(--text-main)'}">${con.openViolations}</span></div>
          </div>
        </div>

        <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--border-subtle); padding-top: 10px; margin-top: 14px;">
          <span style="font-size: 11px; color: ${con.riskScore >= 70 ? 'var(--status-critical)' : 'var(--status-compliant)'}; font-weight: 600;">
            Risk: ${con.riskScore} / 100
          </span>
          <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); window.contractorsController.openContractorProfile('${con.id}')">
            Profile &rarr;
          </button>
        </div>
      </div>
    `).join('');
  }

  openContractorProfile(conId) {
    const con = window.store.state.contractors.find(c => c.id === conId);
    if (!con) return;

    const drawer = document.getElementById("general-drawer-panel");
    const drawerTitle = document.getElementById("drawer-panel-title");
    const drawerBody = document.getElementById("drawer-panel-body");

    drawerTitle.innerText = `Contractor Profile: ${con.name}`;

    drawerBody.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div style="background: var(--bg-surface-elevated); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-medium)">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span class="badge ${con.riskScore >= 70 ? 'badge-critical' : 'badge-compliant'}">Risk Score: ${con.riskScore} / 100</span>
            <span style="font-size: 11px; color: var(--text-dim);">${con.id}</span>
          </div>
          <h3 style="font-size: 16px; font-weight: 700; color: var(--text-main);">${con.name}</h3>
          <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">Trend: ${con.trend}</div>
        </div>

        <div>
          <h4 style="font-size: 12px; text-transform: uppercase; color: var(--text-dim); margin-bottom: 8px;">Expiring Documents & Statutory Licenses</h4>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            ${con.expiringDocuments.length === 0 ? 
              '<div style="font-size: 12px; color: var(--status-compliant);">All statutory documents are fully valid and certified.</div>' :
              con.expiringDocuments.map(doc => `
                <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px; background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm);">
                  <div>
                    <div style="font-size: 12px; font-weight: 600; color: var(--text-main);">${doc.title}</div>
                    <div style="font-size: 10px; color: var(--text-dim); font-family: var(--font-mono);">Expires: ${doc.expiryDate}</div>
                  </div>
                  <span class="badge ${doc.status === 'CRITICAL' || doc.status === 'EXPIRED' ? 'badge-critical' : 'badge-attention'}" style="font-size: 9px;">
                    ${doc.status}
                  </span>
                </div>
              `).join('')}
          </div>
        </div>

        <div>
          <h4 style="font-size: 12px; text-transform: uppercase; color: var(--text-dim); margin-bottom: 8px;">Audit History</h4>
          <div style="background: var(--bg-surface-elevated); padding: 10px; border-radius: var(--radius-sm); font-size: 12px; color: var(--text-muted);">
            📋 ${con.auditHistory}
          </div>
        </div>

        <button class="btn btn-secondary" onclick="window.app.closeDrawer()">
          Close
        </button>
      </div>
    `;

    drawer.classList.add("open");
  }
}

window.contractorsController = new ContractorsController();
