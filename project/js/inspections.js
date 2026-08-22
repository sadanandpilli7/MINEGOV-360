/**
 * MINEGOV 360 - Inspection Management & Field Inspection Engine
 */

class InspectionsController {
  constructor() {
    this.currentFilter = "ALL";
    this.selectedSeverity = "CRITICAL";
  }

  init() {
    this.renderInspectionStats();
    this.renderInspectionsTable();
    this.renderCalendarMini();

    window.store.subscribe("state_changed", () => {
      this.renderInspectionStats();
      this.renderInspectionsTable();
    });
  }

  renderInspectionStats() {
    const list = window.store.state.inspections;
    const completed = list.filter(i => i.status === "COMPLETED").length;
    const scheduled = list.filter(i => i.status === "SCHEDULED").length;
    const criticalFindings = list.filter(i => i.riskLevel === "CRITICAL" || i.riskLevel === "HIGH RISK").length;

    const statsElem = document.getElementById("inspections-kpi-summary");
    if (!statsElem) return;

    statsElem.innerHTML = `
      <div class="kpi-card kpi-accent-blue">
        <div class="kpi-label">Completed Surveys</div>
        <div class="kpi-value">${completed}</div>
        <div class="kpi-footer">Field verified</div>
      </div>
      <div class="kpi-card kpi-accent-amber">
        <div class="kpi-label">Scheduled / Pending</div>
        <div class="kpi-value">${scheduled}</div>
        <div class="kpi-footer">Next 7 days</div>
      </div>
      <div class="kpi-card kpi-accent-red">
        <div class="kpi-label">High-Risk Findings</div>
        <div class="kpi-value" style="color: var(--status-critical)">${criticalFindings}</div>
        <div class="kpi-footer">Triggered CAPA</div>
      </div>
    `;
  }

  renderInspectionsTable() {
    const tbody = document.getElementById("inspections-tbody");
    if (!tbody) return;

    const inspections = window.store.state.inspections;

    tbody.innerHTML = inspections.map(ins => {
      let riskBadge = "badge-compliant";
      if (ins.riskLevel === "CRITICAL") riskBadge = "badge-critical";
      else if (ins.riskLevel === "HIGH RISK") riskBadge = "badge-high-risk";
      else if (ins.riskLevel === "ATTENTION") riskBadge = "badge-attention";

      return `
        <tr>
          <td style="font-family: var(--font-mono); font-weight: 700; color: var(--primary-light)">${ins.id}</td>
          <td><strong>${ins.mineName}</strong> <span style="font-size: 11px; color: var(--text-dim)">(${ins.mineId})</span></td>
          <td>${ins.inspector}</td>
          <td><span class="badge badge-neutral">${ins.type}</span></td>
          <td style="font-family: var(--font-mono); font-size: 12px;">${ins.date}</td>
          <td>
            <div style="max-width: 320px; font-size: 12px; color: var(--text-muted); line-height: 1.4;">${ins.findings}</div>
            <div style="font-size: 10px; color: var(--text-dim); font-family: var(--font-mono); margin-top: 2px;">
              📍 ${ins.geoTaggedLocation} &bull; 📷 ${ins.evidenceCount} Photos
            </div>
          </td>
          <td><span class="badge ${riskBadge}">${ins.riskLevel}</span></td>
          <td>
            <span class="badge ${ins.status === 'COMPLETED' ? 'badge-compliant' : 'badge-attention'}">
              ${ins.status}
            </span>
          </td>
        </tr>
      `;
    }).join('');
  }

  renderCalendarMini() {
    const calElem = document.getElementById("inspections-calendar-widget");
    if (!calElem) return;

    const days = [
      { date: "18 Aug", mine: "M-17 Jharia", type: "DGMS Safety", status: "Done" },
      { date: "19 Aug", mine: "M-33 Singrauli", type: "HEMM Mechanical", status: "Done" },
      { date: "20 Aug", mine: "M-05 Godavari", type: "Ventilation SCADA", status: "Done" },
      { date: "23 Aug", mine: "M-17 Jharia", type: "Berm Remediation Check", status: "Scheduled" },
      { date: "25 Aug", mine: "M-08 Talcher", type: "Dust Mist Verification", status: "Scheduled" }
    ];

    calElem.innerHTML = days.map(d => `
      <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px; background: var(--bg-surface-elevated); border-radius: var(--radius-md); border: 1px solid var(--border-subtle)">
        <div>
          <div style="font-size: 12px; font-weight: 700; color: var(--text-main);">${d.mine}</div>
          <div style="font-size: 11px; color: var(--text-muted);">${d.type}</div>
        </div>
        <div style="text-align: right;">
          <div style="font-family: var(--font-mono); font-size: 11px; color: var(--primary-light); font-weight: 600;">${d.date}</div>
          <span class="badge ${d.status === 'Done' ? 'badge-compliant' : 'badge-attention'}" style="font-size: 9px;">${d.status}</span>
        </div>
      </div>
    `).join('');
  }

  // Open Rugged Field Mobile Simulator Modal
  openMobileSimulator() {
    const modal = document.getElementById("mobile-inspection-modal");
    if (!modal) return;

    // Prefill coordinates with simulated Jharia Pit GPS
    const lat = (23.7485 + (Math.random() - 0.5) * 0.005).toFixed(4);
    const lng = (86.4184 + (Math.random() - 0.5) * 0.005).toFixed(4);
    
    document.getElementById("mob-telemetry-gps").innerText = `${lat}° N, ${lng}° E`;
    document.getElementById("mob-telemetry-time").innerText = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    modal.classList.add("open");
  }

  setFieldSeverity(sev, btnElem) {
    this.selectedSeverity = sev;
    document.querySelectorAll(".severity-opt-btn").forEach(btn => btn.classList.remove("active"));
    if (btnElem) btnElem.classList.add("active");
  }

  submitFieldObservationFromUI() {
    const mineId = document.getElementById("mob-mine-select").value;
    const category = document.getElementById("mob-category-select").value;
    const desc = document.getElementById("mob-observation-desc").value;
    const location = document.getElementById("mob-telemetry-gps").innerText;

    if (!desc.trim()) {
      window.app.showToast("Please enter an observation description", "warning");
      return;
    }

    const mineObj = window.store.state.mines.find(m => m.id === mineId);

    const newObs = window.store.submitFieldObservation({
      mineId: mineId,
      mineName: mineObj ? mineObj.name : "Jharia North",
      inspector: "Raj Kumar (INS-RAJ-09)",
      category: category,
      description: desc,
      severity: this.selectedSeverity,
      location: location,
      photos: ["evidence_haul_road_01.jpg", "evidence_haul_road_02.jpg", "berm_survey.png"]
    });

    // Automatically trigger AI Classification and CAPA Creation
    if (this.selectedSeverity === "CRITICAL" || this.selectedSeverity === "HIGH") {
      window.store.createCorrectiveAction({
        issue: `Field Finding: ${desc}`,
        mineId: mineId,
        mineName: mineObj ? mineObj.name : "Jharia North",
        responsibleOfficer: "Safety Manager (R. K. Mishra)",
        priority: this.selectedSeverity,
        deadline: "48 Hours",
        evidenceRequired: "On-site photographic proof of remediation and DGMS surveyor sign-off"
      });
    }

    window.app.closeModal("mobile-inspection-modal");
    window.app.showToast(`Observation #${newObs.observationId} logged with GPS Tag! Corrective Action Generated.`, "success");
  }
}

window.inspectionsController = new InspectionsController();
