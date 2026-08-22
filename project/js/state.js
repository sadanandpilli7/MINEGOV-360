/**
 * MINEGOV 360 - Central Reactive State Management Store
 * Handles LocalStorage persistence, state subscriptions, and scenario mutations.
 */

class MineGovStore {
  constructor() {
    this.storageKey = "MINEGOV_360_STATE_V2";
    this.subscribers = new Map();
    this.state = this.loadInitialState();
  }

  loadInitialState() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn("Could not load stored state, initializing fresh demo state:", e);
    }
    return this.getFreshState();
  }

  getFreshState() {
    return {
      currentRole: "CORPORATE_MGMT", // ROLES: CORPORATE_MGMT, MINE_OFFICIAL, FIELD_INSPECTOR, REGULATORY_AUTH
      currentLanguage: "en",
      selectedMineId: "ALL", // "ALL" or specific mine ID like "M-17"
      activeView: "dashboard",
      demoScenarioStep: 1,
      stats: {
        minesMonitored: 42,
        overallCompliance: 91.4,
        highRiskMines: 6,
        openViolations: 127,
        overdueCorrectiveActions: 34,
        inspectionsThisMonth: 286,
        criticalAlerts: 3,
        activeContractors: 128
      },
      mines: JSON.parse(JSON.stringify(MINEGOV_DATA.mines)),
      complianceRequirements: JSON.parse(JSON.stringify(MINEGOV_DATA.complianceRequirements)),
      correctiveActions: JSON.parse(JSON.stringify(MINEGOV_DATA.correctiveActions)),
      contractors: JSON.parse(JSON.stringify(MINEGOV_DATA.contractors)),
      inspections: JSON.parse(JSON.stringify(MINEGOV_DATA.inspections)),
      alerts: JSON.parse(JSON.stringify(MINEGOV_DATA.alerts)),
      auditTrail: JSON.parse(JSON.stringify(MINEGOV_DATA.auditTrail)),
      aiAnomalies: JSON.parse(JSON.stringify(MINEGOV_DATA.aiAnomalies))
    };
  }

  saveState() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch (e) {
      console.warn("Failed to persist state to localStorage:", e);
    }
    this.notify("state_changed", this.state);
  }

  subscribe(event, callback) {
    if (!this.subscribers.has(event)) {
      this.subscribers.set(event, []);
    }
    this.subscribers.get(event).push(callback);
    return () => {
      const arr = this.subscribers.get(event);
      if (arr) {
        this.subscribers.set(event, arr.filter(cb => cb !== callback));
      }
    };
  }

  notify(event, data) {
    if (this.subscribers.has(event)) {
      this.subscribers.get(event).forEach(cb => {
        try {
          cb(data);
        } catch (e) {
          console.error(`Error in state subscriber for ${event}:`, e);
        }
      });
    }
  }

  // --- State Mutators ---

  setRole(role) {
    this.state.currentRole = role;
    this.saveState();
    this.notify("role_changed", role);
  }

  setLanguage(lang) {
    this.state.currentLanguage = lang;
    this.saveState();
    this.notify("language_changed", lang);
  }

  setSelectedMine(mineId) {
    this.state.selectedMineId = mineId;
    this.saveState();
    this.notify("mine_selected", mineId);
  }

  setActiveView(viewId) {
    this.state.activeView = viewId;
    this.saveState();
    this.notify("view_changed", viewId);
  }

  // Submit Field Observation from Rugged Mobile Interface
  submitFieldObservation(obsData) {
    const obsId = `OBS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newInspection = {
      id: `INS-2026-${Math.floor(2000 + Math.random() * 8000)}`,
      mineId: obsData.mineId || "M-17",
      mineName: obsData.mineName || "Jharia North OpenCast & Deep Pit",
      inspector: obsData.inspector || "Raj Kumar (INS-RAJ-09)",
      type: obsData.category || "Safety Field Observation",
      date: new Date().toISOString().split("T")[0],
      findings: obsData.description,
      riskLevel: obsData.severity === "CRITICAL" ? "CRITICAL" : (obsData.severity === "HIGH" ? "HIGH RISK" : "ATTENTION"),
      status: "COMPLETED",
      geoTaggedLocation: obsData.location || "23.7485° N, 86.4184° E",
      evidenceCount: obsData.photos ? obsData.photos.length : 1,
      observationId: obsId
    };

    this.state.inspections.unshift(newInspection);
    this.state.stats.inspectionsThisMonth += 1;

    // Add Audit Log Entry
    this.addAuditLog({
      actor: obsData.inspector || "Raj Kumar (Field Inspector)",
      role: "Field Inspector",
      entity: obsId,
      action: "SUBMIT_GEO_OBSERVATION",
      prevState: "FIELD_SURVEY_IN_PROGRESS",
      newState: `OBSERVATION_SUBMITTED (Severity: ${obsData.severity}, GPS: ${obsData.location})`
    });

    this.saveState();
    this.notify("inspection_added", newInspection);
    return newInspection;
  }

  // Add a Corrective Action (CAPA)
  createCorrectiveAction(actionData) {
    const capaId = actionData.id || `CAPA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newAction = {
      id: capaId,
      issue: actionData.issue,
      mineId: actionData.mineId,
      mineName: actionData.mineName,
      responsibleOfficer: actionData.responsibleOfficer,
      priority: actionData.priority || "HIGH",
      deadline: actionData.deadline || "48 Hours",
      lifecycleStage: "Officer Assigned",
      status: "ASSIGNED",
      escalationLevel: "Tier 1 (Mine Level)",
      createdTimestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      evidenceRequired: actionData.evidenceRequired || "Photo Verification and Engineering Certification",
      evidenceFiles: [],
      verificationInspector: actionData.verificationInspector || "Raj Kumar (INS-RAJ-09)",
      auditLogs: [
        {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actor: "MineGov AI Engine",
          event: `Auto-generated Corrective Action ${capaId} for ${actionData.issue}`
        }
      ]
    };

    this.state.correctiveActions.unshift(newAction);
    this.state.stats.openViolations += 1;

    this.addAuditLog({
      actor: "MineGov AI Engine (v2.4)",
      role: "System AI Classifier",
      entity: capaId,
      action: "AUTO_GENERATE_CAPA",
      prevState: "OBSERVATION_CLASSIFIED",
      newState: "CAPA_ASSIGNED"
    });

    this.saveState();
    this.notify("corrective_action_created", newAction);
    return newAction;
  }

  // Transition CAPA Stage (Upload Evidence -> Verification -> Closed)
  updateCapaStage(capaId, targetStage, evidenceMeta = null) {
    const action = this.state.correctiveActions.find(a => a.id === capaId);
    if (!action) return null;

    const prevStage = action.lifecycleStage;
    action.lifecycleStage = targetStage;

    if (evidenceMeta) {
      if (!action.evidenceFiles) action.evidenceFiles = [];
      action.evidenceFiles.push(evidenceMeta);
    }

    if (targetStage === "Evidence Submitted") {
      action.status = "VERIFICATION_REQUIRED";
      action.auditLogs.push({
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actor: "Mine Safety Manager",
        event: "Submitted remediation proof & photos for verification"
      });
      this.addAuditLog({
        actor: "Mine Safety Manager (R. K. Mishra)",
        role: "Mine Official",
        entity: capaId,
        action: "EVIDENCE_SUBMISSION",
        prevState: prevStage,
        newState: "VERIFICATION_REQUIRED"
      });
    } else if (targetStage === "Closed") {
      action.status = "CLOSED";
      action.auditLogs.push({
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actor: action.verificationInspector || "Raj Kumar (Field Inspector)",
        event: "Verified on-site remediation. Issue successfully closed."
      });
      this.addAuditLog({
        actor: action.verificationInspector || "Raj Kumar (Field Inspector)",
        role: "Field Inspector",
        entity: capaId,
        action: "CAPA_VERIFY_AND_CLOSE",
        prevState: prevStage,
        newState: "CLOSED_AND_VERIFIED"
      });

      // Recalculate Mine Risk and Global Compliance!
      this.recalculateMineAndGlobalMetrics(action.mineId);
    }

    this.saveState();
    this.notify("corrective_action_updated", action);
    return action;
  }

  // Dynamic Recalculation Engine for Demo Hackathon Climax
  recalculateMineAndGlobalMetrics(mineId) {
    const mine = this.state.mines.find(m => m.id === mineId);
    if (mine) {
      // Dynamic drop for M-17 or targeted mine
      if (mine.id === "M-17") {
        mine.aiRiskScore = 41; // drops from 87 -> 41!
        mine.complianceScore = 91; // increases from 84% -> 91%!
        mine.riskLevel = "COMPLIANT";
        mine.openViolations = Math.max(0, mine.openViolations - 4);
        mine.overdueActions = 0;
        mine.activeAlerts = 0;
        mine.categories.safety = 93;
        mine.categories.contractor = 88;
        mine.radarScores = {
          safety: 42,
          compliance: 41,
          contractor: 38,
          environment: 45,
          operational: 40
        };
        mine.aiFactors = [
          { label: "Haul road safety berm reconstructed and certified by DGMS", weight: "-28 (Mitigated)" },
          { label: "Overdue corrective actions cleared", weight: "-19 (Resolved)" },
          { label: "All statutory telemetry compliant", weight: "+4" }
        ];
      } else {
        mine.aiRiskScore = Math.max(25, mine.aiRiskScore - 20);
        mine.complianceScore = Math.min(98, mine.complianceScore + 6);
        mine.openViolations = Math.max(0, mine.openViolations - 2);
        mine.overdueActions = Math.max(0, mine.overdueActions - 1);
      }
    }

    // Recalculate Global Stats
    const totalMines = this.state.mines.length;
    const avgComp = (this.state.mines.reduce((acc, m) => acc + m.complianceScore, 0) / totalMines).toFixed(1);
    const highRiskCount = this.state.mines.filter(m => m.aiRiskScore >= 75).length;
    const totalOpenVio = this.state.mines.reduce((acc, m) => acc + m.openViolations, 0);
    const totalOverdue = this.state.mines.reduce((acc, m) => acc + m.overdueActions, 0);

    this.state.stats.overallCompliance = parseFloat(avgComp);
    this.state.stats.highRiskMines = highRiskCount;
    this.state.stats.openViolations = totalOpenVio;
    this.state.stats.overdueCorrectiveActions = totalOverdue;
    this.state.stats.criticalAlerts = Math.max(0, this.state.stats.criticalAlerts - 1);

    this.addAuditLog({
      actor: "MineGov Risk Analytics Engine",
      role: "System AI Engine",
      entity: `${mineId} & National Grid`,
      action: "DYNAMIC_METRIC_RECALCULATION",
      prevState: "Risk Score: 87 | Network Compliance: 91.4%",
      newState: `Risk Score: ${mine ? mine.aiRiskScore : 41} | Network Compliance: ${avgComp}%`
    });

    this.notify("metrics_recalculated", { mine, stats: this.state.stats });
  }

  // Add Tamper-Evident Audit Record
  addAuditLog(entry) {
    const id = `AUD-${Math.floor(9900 + Math.random() * 9000)}`;
    const time = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST";
    const pseudoHash = "SHA256:" + Array.from(crypto.getRandomValues(new Uint8Array(16)))
      .map(b => b.toString(16).padStart(2, '0')).join('');

    const newLog = {
      id: id,
      timestamp: time,
      actor: entry.actor,
      role: entry.role,
      entity: entry.entity,
      action: entry.action,
      prevState: entry.prevState,
      newState: entry.newState,
      hash: pseudoHash
    };

    this.state.auditTrail.unshift(newLog);
    this.notify("audit_log_added", newLog);
  }

  // Reset Demo State to Initial Defaults
  resetDemoData() {
    localStorage.removeItem(this.storageKey);
    this.state = this.getFreshState();
    this.saveState();
    this.notify("demo_reset", this.state);
  }
}

// Global Store Singleton
window.store = new MineGovStore();
