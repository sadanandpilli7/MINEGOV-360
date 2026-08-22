/**
 * MINEGOV 360 - Interactive 12-Step Guided Hackathon Demo Scenario Controller
 * Designed specifically for hackathon evaluation and executive walkthroughs.
 */

class DemoTourController {
  constructor() {
    this.currentStep = 1;
    this.totalSteps = 12;
    this.isPlaying = false;
    this.timer = null;

    this.steps = [
      {
        step: 1,
        title: "National Command Center Overview",
        desc: "Monitoring 42 coal mines across India with 91.4% network compliance and 6 high-risk mines flagged.",
        action: () => {
          window.app.navigate('dashboard');
        }
      },
      {
        step: 2,
        title: "AI Flags High-Hazard Mine M-17",
        desc: "MineGov AI risk engine identifies Mine M-17 (Jharia North) with an elevated Risk Score of 87 / 100.",
        action: () => {
          window.app.navigate('dashboard');
          if (window.dashboardController && window.dashboardController.mapInstance) {
            window.dashboardController.mapInstance.focusMine('M-17');
          }
        }
      },
      {
        step: 3,
        title: "Deep-Dive into Mine M-17 Diagnostic",
        desc: "Opening M-17 profile revealing haul road safety violations, overdue actions, and contractor risk.",
        action: () => {
          window.app.openMineDrawer('M-17');
        }
      },
      {
        step: 4,
        title: "Explainable AI (XAI) Risk Breakdown",
        desc: "Reviewing transparent XAI factor waterfall (+28 safety violations, +19 overdue actions, +14 contractor drop).",
        action: () => {
          window.app.closeDrawer();
          window.app.navigate('ai-insights');
          if (window.aiController) window.aiController.renderMineRiskProfile('M-17');
        }
      },
      {
        step: 5,
        title: "Field Inspection & Geo-Tagged Observation",
        desc: "Inspector logs field observation with simulated GPS coordinates (23.7485° N, 86.4184° E) and photo evidence.",
        action: () => {
          window.app.navigate('inspections');
          window.inspectionsController.openMobileSimulator();
        }
      },
      {
        step: 6,
        title: "AI Auto-Classification (CRITICAL)",
        desc: "MineGov AI automatically classifies the field observation as CRITICAL statutory non-conformance.",
        action: () => {
          window.app.closeModal('mobile-inspection-modal');
          window.app.navigate('compliance');
          window.complianceController.openRequirementDetail('COM-2026-00482');
        }
      },
      {
        step: 7,
        title: "Automated Corrective Action (CAPA) Created",
        desc: "Action #CAPA-2026-0931 automatically created and assigned to Mine Safety Manager with 48h deadline.",
        action: () => {
          window.app.closeDrawer();
          window.app.navigate('corrective');
          window.correctiveController.openActionDetails('CAPA-2026-0931');
        }
      },
      {
        step: 8,
        title: "Multi-Tier Smart Escalation",
        desc: "Showing SLA escalation hierarchy: Mine Safety Manager &rarr; Area General Manager &rarr; Corporate Authority.",
        action: () => {
          window.app.closeModal('capa-detail-modal');
          window.app.navigate('alerts');
        }
      },
      {
        step: 9,
        title: "Upload Remediation Proof & Evidence",
        desc: "Simulating on-site engineering team uploading reconstructed berm photo survey and lux test report.",
        action: () => {
          window.app.navigate('corrective');
          window.correctiveController.openActionDetails('CAPA-2026-0931');
          setTimeout(() => {
            window.correctiveController.simulateEvidenceUpload();
          }, 300);
        }
      },
      {
        step: 10,
        title: "Inspector Verifies & Closes Action",
        desc: "Field Inspector verifies on-site compliance under CMR 2017 and signs off to close the issue.",
        action: () => {
          window.correctiveController.verifyAndCloseIssue();
        }
      },
      {
        step: 11,
        title: "Dynamic Recalculation Across Network",
        desc: "M-17 Risk Score immediately drops from 87 &rarr; 41! Network Compliance rises from 84% &rarr; 91% in real time.",
        action: () => {
          window.app.navigate('dashboard');
        }
      },
      {
        step: 12,
        title: "Generate Final Statutory Compliance Report",
        desc: "Generating tamper-evident statutory audit report ready for DGMS and Corporate Management review.",
        action: () => {
          window.app.navigate('reports');
        }
      }
    ];
  }

  init() {
    this.renderTourHud();
  }

  renderTourHud() {
    const hud = document.getElementById("demo-tour-hud");
    if (!hud) return;

    const current = this.steps[this.currentStep - 1];

    hud.innerHTML = `
      <div style="background: rgba(11, 17, 30, 0.95); backdrop-filter: blur(12px); border: 1px solid var(--border-accent); border-radius: var(--radius-xl); padding: 14px 20px; box-shadow: var(--shadow-lg), 0 0 30px rgba(14, 165, 233, 0.2); max-width: 680px; width: 100%; display: flex; flex-direction: column; gap: 8px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="badge badge-purple" style="letter-spacing: 0.05em;">HACKATHON DEMO TOUR</span>
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--primary-light); font-weight: 700;">
              STEP ${this.currentStep} OF ${this.totalSteps}
            </span>
          </div>
          <div style="display: flex; gap: 6px;">
            <button class="btn btn-outline btn-sm" onclick="window.demoTour.toggleAutoplay()">
              ${this.isPlaying ? '⏸ Pause' : '▶ Auto Play'}
            </button>
            <button class="btn btn-outline btn-sm" onclick="window.demoTour.closeTour()">
              ✕ Close
            </button>
          </div>
        </div>

        <div>
          <h4 style="font-size: 14px; font-weight: 700; color: var(--text-main); margin-bottom: 2px;">
            ${current.title}
          </h4>
          <p style="font-size: 12px; color: var(--text-muted); line-height: 1.4;">
            ${current.desc}
          </p>
        </div>

        <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--border-subtle); padding-top: 8px; margin-top: 2px;">
          <button class="btn btn-secondary btn-sm" onclick="window.demoTour.prevStep()" ${this.currentStep === 1 ? 'disabled' : ''}>
            &larr; Previous Step
          </button>
          <div style="display: flex; gap: 3px;">
            ${this.steps.map(s => `
              <div style="width: 14px; height: 4px; border-radius: 2px; background: ${s.step === this.currentStep ? 'var(--primary)' : (s.step < this.currentStep ? 'var(--status-compliant)' : 'rgba(255, 255, 255, 0.15)')}"></div>
            `).join('')}
          </div>
          <button class="btn btn-primary btn-sm" onclick="window.demoTour.nextStep()">
            ${this.currentStep === this.totalSteps ? 'Restart Tour ⟲' : 'Next Step &rarr;'}
          </button>
        </div>
      </div>
    `;
  }

  startTour() {
    this.currentStep = 1;
    const hud = document.getElementById("demo-tour-hud-container");
    if (hud) hud.style.display = "flex";
    this.executeStep(this.currentStep);
  }

  executeStep(stepNumber) {
    this.currentStep = stepNumber;
    const stepObj = this.steps[this.currentStep - 1];
    if (stepObj && typeof stepObj.action === 'function') {
      stepObj.action();
    }
    this.renderTourHud();
  }

  nextStep() {
    if (this.currentStep < this.totalSteps) {
      this.executeStep(this.currentStep + 1);
    } else {
      this.executeStep(1);
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.executeStep(this.currentStep - 1);
    }
  }

  toggleAutoplay() {
    this.isPlaying = !this.isPlaying;
    if (this.isPlaying) {
      this.renderTourHud();
      this.timer = setInterval(() => {
        if (this.currentStep < this.totalSteps) {
          this.nextStep();
        } else {
          this.toggleAutoplay();
        }
      }, 5500);
    } else {
      clearInterval(this.timer);
      this.renderTourHud();
    }
  }

  closeTour() {
    this.isPlaying = false;
    clearInterval(this.timer);
    const hud = document.getElementById("demo-tour-hud-container");
    if (hud) hud.style.display = "none";
  }
}

window.demoTour = new DemoTourController();
