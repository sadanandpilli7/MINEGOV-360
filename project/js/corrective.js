/**
 * MINEGOV 360 - Corrective & Preventive Action (CAPA) Lifecycle Controller
 */

class CorrectiveController {
  constructor() {
    this.selectedActionId = null;
  }

  init() {
    this.renderCapaBoard();
    this.renderCapaTable();

    window.store.subscribe("state_changed", () => {
      this.renderCapaBoard();
      this.renderCapaTable();
    });
  }

  renderCapaBoard() {
    const board = document.getElementById("capa-lifecycle-pipeline");
    if (!board) return;

    const stages = [
      { key: "Violation Detected", label: "1. Violation Detected", color: "#ef4444" },
      { key: "Risk Classified", label: "2. Risk Classified", color: "#f97316" },
      { key: "Action Created", label: "3. Action Created", color: "#f59e0b" },
      { key: "Officer Assigned", label: "4. Officer Assigned", color: "#0ea5e9" },
      { key: "Action In Progress", label: "5. In Progress", color: "#38bdf8" },
      { key: "Evidence Submitted", label: "6. Verification Req.", color: "#a855f7" },
      { key: "Closed", label: "7. Closed / Certified", color: "#10b981" }
    ];

    const actions = window.store.state.correctiveActions;

    board.innerHTML = stages.map(stage => {
      const stageActions = actions.filter(a => {
        if (stage.key === "Evidence Submitted") {
          return a.lifecycleStage === "Evidence Submitted" || a.lifecycleStage === "Verification";
        }
        return a.lifecycleStage === stage.key;
      });

      return `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 12px; display: flex; flex-direction: column; min-height: 240px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; border-bottom: 2px solid ${stage.color}; padding-bottom: 6px;">
            <span style="font-size: 11px; font-weight: 700; color: var(--text-main);">${stage.label}</span>
            <span class="badge badge-neutral" style="font-size: 10px;">${stageActions.length}</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; flex: 1;">
            ${stageActions.length === 0 ? 
              '<div style="font-size: 11px; color: var(--text-dim); text-align: center; margin-top: 30px;">No items</div>' : 
              stageActions.map(a => `
                <div style="background: var(--bg-surface-elevated); border: 1px solid var(--border-medium); border-radius: var(--radius-sm); padding: 10px; cursor: pointer; transition: transform var(--transition-fast);" onclick="window.correctiveController.openActionDetails('${a.id}')">
                  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
                    <span style="font-family: var(--font-mono); font-size: 10px; font-weight: 700; color: var(--primary-light);">${a.id}</span>
                    <span class="badge ${a.priority === 'CRITICAL' ? 'badge-critical' : 'badge-attention'}" style="font-size: 8px;">${a.priority}</span>
                  </div>
                  <div style="font-size: 11px; font-weight: 600; color: var(--text-main); line-height: 1.3; margin-bottom: 6px;">${a.issue}</div>
                  <div style="font-size: 10px; color: var(--text-dim);">${a.mineId} &bull; ${a.responsibleOfficer}</div>
                </div>
              `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  renderCapaTable() {
    const tbody = document.getElementById("capa-table-tbody");
    if (!tbody) return;

    const actions = window.store.state.correctiveActions;

    tbody.innerHTML = actions.map(a => `
      <tr onclick="window.correctiveController.openActionDetails('${a.id}')">
        <td style="font-family: var(--font-mono); font-weight: 700; color: var(--primary-light)">${a.id}</td>
        <td>
          <strong>${a.issue}</strong>
          <div style="font-size: 11px; color: var(--text-dim);">${a.evidenceRequired}</div>
        </td>
        <td><strong>${a.mineId}</strong> &bull; <span style="font-size: 11px; color: var(--text-muted)">${a.mineName}</span></td>
        <td>${a.responsibleOfficer}</td>
        <td><span class="badge ${a.priority === 'CRITICAL' ? 'badge-critical' : 'badge-attention'}">${a.priority}</span></td>
        <td style="font-family: var(--font-mono); font-size: 11px; color: var(--status-critical)">${a.deadline}</td>
        <td>
          <span class="badge ${a.status === 'CLOSED' ? 'badge-compliant' : (a.status === 'VERIFICATION_REQUIRED' ? 'badge-purple' : 'badge-attention')}">
            ${a.status}
          </span>
        </td>
        <td style="text-align: right;">
          <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); window.correctiveController.openActionDetails('${a.id}')">
            Action &rarr;
          </button>
        </td>
      </tr>
    `).join('');
  }

  openActionDetails(actionId) {
    this.selectedActionId = actionId;
    const action = window.store.state.correctiveActions.find(a => a.id === actionId);
    if (!action) return;

    const modal = document.getElementById("capa-detail-modal");
    if (!modal) return;

    document.getElementById("capa-modal-title").innerText = `Corrective Action: ${action.id}`;
    document.getElementById("capa-modal-issue").innerText = action.issue;
    document.getElementById("capa-modal-mine").innerText = `${action.mineName} (${action.mineId})`;
    document.getElementById("capa-modal-officer").innerText = action.responsibleOfficer;
    document.getElementById("capa-modal-deadline").innerText = action.deadline;
    document.getElementById("capa-modal-stage").innerText = action.lifecycleStage;
    document.getElementById("capa-modal-escalation").innerText = action.escalationLevel;

    // Render Evidence Files
    const evidenceBox = document.getElementById("capa-modal-evidence-list");
    if (action.evidenceFiles && action.evidenceFiles.length > 0) {
      evidenceBox.innerHTML = action.evidenceFiles.map(f => `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm);">
          <span style="font-size: 12px; color: var(--text-main);">📎 ${f.name}</span>
          <span class="badge badge-compliant" style="font-size: 9px;">Verified</span>
        </div>
      `).join('');
    } else {
      evidenceBox.innerHTML = `<span style="font-size: 11px; color: var(--text-dim);">No remediation evidence uploaded yet.</span>`;
    }

    // Render Audit logs
    const auditLogsBox = document.getElementById("capa-modal-audit-timeline");
    if (action.auditLogs) {
      auditLogsBox.innerHTML = action.auditLogs.map(l => `
        <div style="display: flex; gap: 10px; font-size: 11px; border-left: 2px solid var(--primary); padding-left: 10px; margin-bottom: 8px;">
          <span style="font-family: var(--font-mono); color: var(--text-dim);">${l.time}</span>
          <span style="color: var(--text-main);"><strong>${l.actor}:</strong> ${l.event}</span>
        </div>
      `).join('');
    }

    // Configure Action Buttons depending on state
    const btnUpload = document.getElementById("capa-btn-upload-evidence");
    const btnVerify = document.getElementById("capa-btn-verify-close");

    if (action.status === "CLOSED") {
      btnUpload.style.display = "none";
      btnVerify.style.display = "none";
    } else if (action.status === "VERIFICATION_REQUIRED") {
      btnUpload.style.display = "none";
      btnVerify.style.display = "inline-flex";
    } else {
      btnUpload.style.display = "inline-flex";
      btnVerify.style.display = "none";
    }

    modal.classList.add("open");
  }

  // Simulate Evidence Upload
  simulateEvidenceUpload() {
    if (!this.selectedActionId) return;

    window.store.updateCapaStage(this.selectedActionId, "Evidence Submitted", {
      name: "Berm_Reconstruction_Survey_Photo_Set.zip (3.4 MB)",
      uploadedAt: new Date().toLocaleTimeString()
    });

    window.app.showToast("Remediation evidence uploaded. Status updated to VERIFICATION REQUIRED.", "info");
    this.openActionDetails(this.selectedActionId);
  }

  // Inspector Verifies and Closes Issue
  verifyAndCloseIssue() {
    if (!this.selectedActionId) return;

    window.store.updateCapaStage(this.selectedActionId, "Closed");
    window.app.closeModal("capa-detail-modal");

    window.app.showToast("Inspector verified and closed CAPA. Mine risk score recalculated (87 -> 41)!", "success");
  }
}

window.correctiveController = new CorrectiveController();
