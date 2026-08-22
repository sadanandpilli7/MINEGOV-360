/**
 * MINEGOV 360 - Alerts & Smart Escalation System Controller
 */

class AlertsController {
  constructor() {}

  init() {
    this.renderAlertsList();
    window.store.subscribe("state_changed", () => {
      this.renderAlertsList();
    });
  }

  renderAlertsList() {
    const container = document.getElementById("alerts-escalation-list");
    if (!container) return;

    const alerts = window.store.state.alerts;

    if (alerts.length === 0) {
      container.innerHTML = `
        <div class="state-empty-box">
          <div class="state-empty-title">All Escalations Resolved</div>
          <div class="state-empty-desc">No active critical alerts or SLA escalations in the current queue.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = alerts.map(alert => {
      let sevBadge = "badge-compliant";
      let sevBorder = "var(--border-subtle)";

      if (alert.severity === "CRITICAL") {
        sevBadge = "badge-critical";
        sevBorder = "var(--status-critical-border)";
      } else if (alert.severity === "HIGH") {
        sevBadge = "badge-high-risk";
        sevBorder = "var(--status-high-risk-border)";
      } else if (alert.severity === "MEDIUM") {
        sevBadge = "badge-attention";
        sevBorder = "var(--status-attention-border)";
      }

      return `
        <div class="card" style="border-left: 4px solid ${alert.severity === 'CRITICAL' ? 'var(--status-critical)' : 'var(--status-attention)'}; margin-bottom: 12px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="badge ${sevBadge}">${alert.severity}</span>
              <span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-dim);">${alert.id}</span>
              <span class="badge badge-neutral">${alert.category}</span>
            </div>
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-muted);">${alert.timestamp}</span>
          </div>

          <div style="font-size: 14px; font-weight: 700; color: var(--text-main); margin-bottom: 4px;">
            ${alert.mineName} (${alert.mineId})
          </div>
          <div style="font-size: 13px; color: var(--text-muted); line-height: 1.4; margin-bottom: 10px;">
            ${alert.message}
          </div>

          <div style="background: var(--bg-surface-elevated); padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); margin-bottom: 12px; font-size: 11px;">
            <span style="color: var(--text-dim); text-transform: uppercase; font-weight: 600;">Escalation Hierarchy:</span>
            <div style="font-family: var(--font-mono); color: var(--primary-light); font-weight: 600; margin-top: 2px;">
              ${alert.escalationChain}
            </div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--border-subtle); padding-top: 10px;">
            <span style="font-size: 12px; color: var(--text-muted);">Assigned to: <strong>${alert.assignedTo}</strong></span>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-secondary btn-sm" onclick="window.alertsController.acknowledgeAlert('${alert.id}')">
                Acknowledge
              </button>
              <button class="btn btn-danger btn-sm" onclick="window.alertsController.escalateAlertUpward('${alert.id}')">
                Escalate Upward &uarr;
              </button>
              <button class="btn btn-primary btn-sm" onclick="window.app.navigate('corrective')">
                View CAPA &rarr;
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  acknowledgeAlert(alertId) {
    const alert = window.store.state.alerts.find(a => a.id === alertId);
    if (!alert) return;

    alert.status = "ACKNOWLEDGED";
    window.store.addAuditLog({
      actor: "Mine Administrator (MINE-ADMIN-024)",
      role: "Mine Official",
      entity: alertId,
      action: "ACKNOWLEDGE_ALERT",
      prevState: "ESCALATED",
      newState: "ACKNOWLEDGED_BY_OFFICIAL"
    });

    window.store.saveState();
    window.app.showToast(`Alert ${alertId} acknowledged. Assigned task team notified.`, "info");
  }

  escalateAlertUpward(alertId) {
    const alert = window.store.state.alerts.find(a => a.id === alertId);
    if (!alert) return;

    alert.status = "ESCALATED_TIER_3";
    alert.escalationChain = "Mine Mgr &bull; Area GM &bull; Corporate DGMS Authority (EMERGENCY DISPATCH)";
    alert.assignedTo = "Executive Director (Safety) & DGMS Regional Inspectorate";

    window.store.addAuditLog({
      actor: "Mine Safety Operations Desk",
      role: "Corporate Management",
      entity: alertId,
      action: "ESCALATE_TIER_3_DIRECTIVE",
      prevState: "TIER_2",
      newState: "TIER_3_DGMS_EMERGENCY"
    });

    window.store.saveState();
    window.app.showToast(`Alert ${alertId} escalated to Corporate Executive & DGMS Authority.`, "error");
  }
}

window.alertsController = new AlertsController();
