/**
 * MINEGOV 360 - Digital Governance Audit Trail Controller
 */

class AuditController {
  constructor() {
    this.searchQuery = "";
  }

  init() {
    this.renderAuditLogs();

    window.store.subscribe("audit_log_added", () => {
      this.renderAuditLogs();
    });

    const searchInput = document.getElementById("audit-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchQuery = e.target.value.toLowerCase();
        this.renderAuditLogs();
      });
    }
  }

  renderAuditLogs() {
    const tbody = document.getElementById("audit-trail-tbody");
    if (!tbody) return;

    let logs = window.store.state.auditTrail;

    if (this.searchQuery) {
      logs = logs.filter(l => 
        l.id.toLowerCase().includes(this.searchQuery) ||
        l.actor.toLowerCase().includes(this.searchQuery) ||
        l.entity.toLowerCase().includes(this.searchQuery) ||
        l.action.toLowerCase().includes(this.searchQuery) ||
        l.role.toLowerCase().includes(this.searchQuery)
      );
    }

    tbody.innerHTML = logs.map(log => `
      <tr>
        <td style="font-family: var(--font-mono); font-size: 11px; color: var(--primary-light); font-weight: 700;">${log.id}</td>
        <td style="font-family: var(--font-mono); font-size: 11px; color: var(--text-dim);">${log.timestamp}</td>
        <td>
          <strong>${log.actor}</strong>
          <div style="font-size: 10px; color: var(--text-dim);">${log.role}</div>
        </td>
        <td><span class="badge badge-purple">${log.action}</span></td>
        <td style="font-family: var(--font-mono); font-size: 12px; font-weight: 600; color: var(--text-main);">${log.entity}</td>
        <td>
          <div style="font-size: 11px; color: var(--text-dim);">FROM: ${log.prevState}</div>
          <div style="font-size: 11px; color: var(--status-compliant); font-weight: 600;">TO: ${log.newState}</div>
        </td>
        <td>
          <span style="font-family: var(--font-mono); font-size: 10px; color: var(--text-dim); background: var(--bg-surface-elevated); padding: 2px 6px; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); display: inline-block; max-width: 140px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${log.hash}">
            ${log.hash}
          </span>
        </td>
      </tr>
    `).join('');
  }
}

window.auditController = new AuditController();
