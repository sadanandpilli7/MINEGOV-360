/**
 * MINEGOV 360 - Statutory Compliance Management Controller
 */

class ComplianceController {
  constructor() {
    this.currentCategory = "ALL";
    this.currentStatus = "ALL";
    this.searchQuery = "";
  }

  init() {
    this.renderRequirementsList();
    this.setupEventListeners();

    window.store.subscribe("state_changed", () => {
      this.renderRequirementsList();
    });
  }

  setupEventListeners() {
    const searchInput = document.getElementById("compliance-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchQuery = e.target.value.toLowerCase();
        this.renderRequirementsList();
      });
    }
  }

  setCategoryFilter(category, btnElem) {
    this.currentCategory = category;
    document.querySelectorAll(".comp-cat-tab").forEach(tab => tab.classList.remove("active"));
    if (btnElem) btnElem.classList.add("active");
    this.renderRequirementsList();
  }

  setStatusFilter(status) {
    this.currentStatus = status;
    this.renderRequirementsList();
  }

  renderRequirementsList() {
    const tbody = document.getElementById("compliance-matrix-tbody");
    if (!tbody) return;

    let items = window.store.state.complianceRequirements;

    // Category filter
    if (this.currentCategory !== "ALL") {
      items = items.filter(item => item.category.toUpperCase() === this.currentCategory.toUpperCase());
    }

    // Status filter
    if (this.currentStatus !== "ALL") {
      items = items.filter(item => item.status.toUpperCase() === this.currentStatus.toUpperCase());
    }

    // Search filter
    if (this.searchQuery) {
      items = items.filter(item => 
        item.id.toLowerCase().includes(this.searchQuery) ||
        item.requirement.toLowerCase().includes(this.searchQuery) ||
        item.mineName.toLowerCase().includes(this.searchQuery) ||
        item.statutoryAct.toLowerCase().includes(this.searchQuery)
      );
    }

    if (items.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8">
            <div class="state-empty-box">
              <div class="state-empty-title">No Compliance Records Found</div>
              <div class="state-empty-desc">No statutory items match your current filter or search criteria.</div>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = items.map(item => {
      let statusBadge = "badge-compliant";
      if (item.status === "Non-Compliant") statusBadge = "badge-critical";
      else if (item.status === "At Risk") statusBadge = "badge-high-risk";
      else if (item.status === "Due Soon") statusBadge = "badge-attention";

      return `
        <tr onclick="window.complianceController.openRequirementDetail('${item.id}')">
          <td style="font-family: var(--font-mono); font-weight: 700; color: var(--primary-light)">${item.id}</td>
          <td><span class="badge badge-neutral">${item.category}</span></td>
          <td>
            <strong>${item.requirement}</strong>
            <div style="font-size: 11px; color: var(--text-dim);">${item.statutoryAct}</div>
          </td>
          <td><strong>${item.mineId}</strong> &bull; <span style="font-size: 11px; color: var(--text-muted)">${item.mineName}</span></td>
          <td>${item.responsibleOfficer}</td>
          <td style="font-family: var(--font-mono); font-size: 12px;">${item.dueDate}</td>
          <td><span class="badge ${statusBadge}">${item.status}</span></td>
          <td style="text-align: right;">
            <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); window.complianceController.openRequirementDetail('${item.id}')">
              Inspect &rarr;
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  openRequirementDetail(reqId) {
    const item = window.store.state.complianceRequirements.find(r => r.id === reqId);
    if (!item) return;

    const drawer = document.getElementById("general-drawer-panel");
    const drawerTitle = document.getElementById("drawer-panel-title");
    const drawerBody = document.getElementById("drawer-panel-body");

    drawerTitle.innerText = `Statutory Requirement: ${item.id}`;

    let statusBadge = "badge-compliant";
    if (item.status === "Non-Compliant") statusBadge = "badge-critical";
    else if (item.status === "At Risk") statusBadge = "badge-high-risk";
    else if (item.status === "Due Soon") statusBadge = "badge-attention";

    drawerBody.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 18px;">
        <div style="background: var(--bg-surface-elevated); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-medium)">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
            <span class="badge badge-purple">${item.category} Compliance</span>
            <span class="badge ${statusBadge}">${item.status}</span>
          </div>
          <h3 style="font-size: 15px; font-weight: 700; color: var(--text-main); margin-bottom: 6px;">${item.requirement}</h3>
          <div style="font-size: 12px; color: var(--text-muted); line-height: 1.5;">${item.description}</div>
        </div>

        <div class="table-container">
          <table class="data-table">
            <tbody>
              <tr>
                <td style="width: 40%; color: var(--text-muted);">Statutory Framework</td>
                <td><strong>${item.statutoryAct}</strong></td>
              </tr>
              <tr>
                <td style="color: var(--text-muted);">Mine Site</td>
                <td><strong>${item.mineName} (${item.mineId})</strong></td>
              </tr>
              <tr>
                <td style="color: var(--text-muted);">Responsible Officer</td>
                <td>${item.responsibleOfficer} (${item.department})</td>
              </tr>
              <tr>
                <td style="color: var(--text-muted);">Statutory Due Date</td>
                <td style="font-family: var(--font-mono); color: var(--status-critical); font-weight: 700;">${item.dueDate}</td>
              </tr>
              <tr>
                <td style="color: var(--text-muted);">Last DGMS Verification</td>
                <td style="font-family: var(--font-mono);">${item.lastVerified}</td>
              </tr>
              <tr>
                <td style="color: var(--text-muted);">Linked CAPA Action</td>
                <td>
                  ${item.correctiveActionId ? 
                    `<a href="javascript:void(0)" onclick="window.app.navigate('corrective'); window.app.closeDrawer();" style="color: var(--primary); font-family: var(--font-mono); font-weight: 700;">${item.correctiveActionId} &rarr;</a>` 
                    : '<span style="color: var(--text-dim)">None (Compliant)</span>'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div>
          <h4 style="font-size: 12px; text-transform: uppercase; color: var(--text-dim); margin-bottom: 8px;">Evidence & Field Verification</h4>
          <div style="background: var(--bg-surface-elevated); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); font-size: 12px; color: var(--text-muted);">
            📎 ${item.evidence}
          </div>
        </div>

        <div style="display: flex; gap: 10px; margin-top: 10px;">
          <button class="btn btn-primary" style="flex: 1;" onclick="window.app.navigate('corrective'); window.app.closeDrawer();">
            View Corrective Actions
          </button>
          <button class="btn btn-secondary" onclick="window.app.closeDrawer()">
            Close
          </button>
        </div>
      </div>
    `;

    drawer.classList.add("open");
  }
}

window.complianceController = new ComplianceController();
