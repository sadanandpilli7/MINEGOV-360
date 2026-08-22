/**
 * MINEGOV 360 - AI Governance Intelligence & Explainable AI (XAI) Engine
 */

class AiController {
  constructor() {
    this.radarChart = null;
  }

  init() {
    this.renderMineSelector();
    this.renderMineRiskProfile("M-17");
    this.renderAnomalies();
    this.renderPredictiveAlerts();

    window.store.subscribe("metrics_recalculated", (data) => {
      const mineId = (data.mine && data.mine.id) ? data.mine.id : "M-17";
      this.renderMineRiskProfile(mineId);
    });
  }

  renderMineSelector() {
    const select = document.getElementById("ai-mine-picker");
    if (!select) return;

    const mines = window.store.state.mines;
    select.innerHTML = mines.map(m => `
      <option value="${m.id}" ${m.id === 'M-17' ? 'selected' : ''}>
        ${m.id} - ${m.name} (${m.aiRiskScore} Risk)
      </option>
    `).join('');

    select.addEventListener("change", (e) => {
      this.renderMineRiskProfile(e.target.value);
    });
  }

  renderMineRiskProfile(mineId) {
    const mine = window.store.state.mines.find(m => m.id === mineId) || window.store.state.mines[0];
    if (!mine) return;

    // Set Mine Title and Score
    const nameElem = document.getElementById("ai-profile-mine-name");
    const scoreElem = document.getElementById("ai-profile-score-val");
    const levelElem = document.getElementById("ai-profile-risk-level");

    if (nameElem) nameElem.innerText = `${mine.name} (${mine.id})`;
    if (scoreElem) {
      scoreElem.innerText = `${mine.aiRiskScore} / 100`;
      scoreElem.style.color = mine.aiRiskScore >= 75 ? 'var(--status-critical)' : (mine.aiRiskScore >= 50 ? 'var(--status-attention)' : 'var(--status-compliant)');
    }
    if (levelElem) {
      levelElem.innerText = mine.riskLevel;
      levelElem.className = `badge ${mine.aiRiskScore >= 75 ? 'badge-critical' : (mine.aiRiskScore >= 50 ? 'badge-attention' : 'badge-compliant')}`;
    }

    // Render Radar Chart
    this.renderRadarChart(mine.radarScores || { safety: 70, compliance: 65, contractor: 60, environment: 55, operational: 60 });

    // Render Explainability Factors Waterfall
    const factorsContainer = document.getElementById("ai-xai-factors-waterfall");
    if (factorsContainer) {
      factorsContainer.innerHTML = (mine.aiFactors || []).map(f => {
        const isPositive = f.weight.includes("+");
        const isMitigated = f.weight.includes("Mitigated") || f.weight.includes("Resolved");
        return `
          <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: var(--bg-surface-elevated); border-radius: var(--radius-md); border: 1px solid var(--border-subtle)">
            <span style="font-size: 12px; color: var(--text-main); font-weight: 500;">${f.label}</span>
            <span style="font-family: var(--font-mono); font-weight: 700; font-size: 13px; color: ${isMitigated ? 'var(--status-compliant)' : (isPositive ? 'var(--status-critical)' : 'var(--status-compliant)')}">
              ${f.weight}
            </span>
          </div>
        `;
      }).join('');
    }

    // Render AI Recommendation
    const recElem = document.getElementById("ai-profile-recommendation");
    if (recElem) {
      if (mine.aiRiskScore >= 75) {
        recElem.innerHTML = `<strong>AI Statutory Directive:</strong> Prioritize an immediate targeted safety inspection on haulage routes, mandate contractor safety compliance re-certification, and clear overdue corrective actions within 24 hours.`;
      } else {
        recElem.innerHTML = `<strong>AI Operational Health:</strong> Mine governance and statutory compliance parameters are optimal. Maintain standard scheduled DGMS surveys.`;
      }
    }
  }

  renderRadarChart(radarData) {
    const ctx = document.getElementById("ai-radar-chart");
    if (!ctx) return;

    if (this.radarChart) {
      this.radarChart.destroy();
    }

    this.radarChart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['Safety Risk', 'Compliance Risk', 'Contractor Risk', 'Environmental Risk', 'Operational Risk'],
        datasets: [{
          label: 'AI Risk Vector',
          data: [
            radarData.safety,
            radarData.compliance,
            radarData.contractor,
            radarData.environment,
            radarData.operational
          ],
          backgroundColor: 'rgba(239, 68, 68, 0.2)',
          borderColor: '#ef4444',
          borderWidth: 2,
          pointBackgroundColor: '#ef4444',
          pointBorderColor: '#ffffff',
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
            grid: { color: 'rgba(255, 255, 255, 0.1)' },
            pointLabels: {
              color: '#94a3b8',
              font: { size: 11, family: 'Inter', weight: 600 }
            },
            ticks: {
              color: '#64748b',
              backdropColor: 'transparent',
              stepSize: 20
            },
            min: 0,
            max: 100
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  renderAnomalies() {
    const box = document.getElementById("ai-anomalies-list-full");
    if (!box) return;

    const anomalies = window.store.state.aiAnomalies;
    box.innerHTML = anomalies.map(anom => `
      <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 16px; display: flex; flex-direction: column; gap: 8px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <span style="font-weight: 700; font-size: 14px; color: var(--text-main);">${anom.mineName} (${anom.mineId})</span>
          <span class="badge ${anom.severity === 'CRITICAL' ? 'badge-critical' : 'badge-attention'}">${anom.severity}</span>
        </div>
        <div style="font-size: 13px; color: var(--text-main); font-weight: 600;">${anom.title}</div>
        <div style="font-size: 12px; color: var(--text-muted);">${anom.metric}</div>
        <div style="font-size: 11px; color: var(--primary-light); background: rgba(14, 165, 233, 0.1); padding: 8px; border-radius: var(--radius-sm); border: 1px solid rgba(14, 165, 233, 0.2);">
          <strong>Recommended Action:</strong> ${anom.recommendedAction}
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between; font-size: 11px; color: var(--text-dim); margin-top: 4px;">
          <span>Confidence: <strong>${anom.confidence}%</strong></span>
          <span style="font-family: var(--font-mono);">${anom.detectedAt}</span>
        </div>
      </div>
    `).join('');
  }

  renderPredictiveAlerts() {
    const box = document.getElementById("ai-predictive-alerts-grid");
    if (!box) return;

    box.innerHTML = `
      <div style="background: var(--bg-surface-elevated); border: 1px solid var(--border-medium); border-radius: var(--radius-md); padding: 14px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
          <strong style="color: var(--text-main); font-size: 13px;">Mine M-21 (Raniganj South)</strong>
          <span class="badge badge-attention">Probability: 82%</span>
        </div>
        <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 6px;">Environmental Compliance Consent Expiry Horizon</div>
        <div style="font-size: 11px; color: var(--text-dim);">Expected window: <strong>Next 7 Days</strong></div>
      </div>

      <div style="background: var(--bg-surface-elevated); border: 1px solid var(--border-medium); border-radius: var(--radius-md); padding: 14px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
          <strong style="color: var(--text-main); font-size: 13px;">Contractor ABC Mining Services</strong>
          <span class="badge badge-critical">Risk: HIGH</span>
        </div>
        <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 6px;">Compliance Deterioration Predicted Across 3 Mining Blocks</div>
        <div style="font-size: 11px; color: var(--text-dim);">Expected impact: <strong>Safety certification backlog</strong></div>
      </div>
    `;
  }
}

window.aiController = new AiController();
