/**
 * MINEGOV 360 - Command Center & Main Dashboard Controller
 */

class DashboardController {
  constructor() {
    this.mapInstance = null;
    this.complianceChart = null;
  }

  init() {
    this.renderKpis();
    this.initMap();
    this.renderAiAlerts();
    this.renderRiskRankings();
    this.renderComplianceOverview();
    this.initComplianceChart();
    this.renderGovernanceStreams();

    // Subscribe to state updates
    window.store.subscribe("metrics_recalculated", () => {
      this.renderKpis();
      this.renderAiAlerts();
      this.renderRiskRankings();
      this.renderComplianceOverview();
      this.updateComplianceChart();
    });

    window.store.subscribe("mine_selected", () => {
      this.renderRiskRankings();
    });
  }

  renderKpis() {
    const stats = window.store.state.stats;
    const kpiContainer = document.getElementById("dashboard-kpi-grid");
    if (!kpiContainer) return;

    kpiContainer.innerHTML = `
      <!-- Mines Monitored -->
      <div class="kpi-card kpi-accent-blue" onclick="window.app.navigate('mines')">
        <div class="kpi-header">
          <span class="kpi-label">Mines Monitored</span>
          <div class="kpi-icon-wrapper">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
            </svg>
          </div>
        </div>
        <div class="kpi-body">
          <span class="kpi-value">${stats.minesMonitored}</span>
          <span class="kpi-trend positive">&uarr; +2 Active</span>
        </div>
        <div class="kpi-footer">Across 8 Coal Basins</div>
      </div>

      <!-- Overall Compliance -->
      <div class="kpi-card kpi-accent-green" onclick="window.app.navigate('compliance')">
        <div class="kpi-header">
          <span class="kpi-label">Overall Compliance</span>
          <div class="kpi-icon-wrapper">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
        </div>
        <div class="kpi-body">
          <span class="kpi-value">${stats.overallCompliance}%</span>
          <span class="kpi-trend ${stats.overallCompliance >= 90 ? 'positive' : 'negative'}">
            ${stats.overallCompliance >= 90 ? '&uarr; +1.2%' : '&darr; -0.8%'}
          </span>
        </div>
        <div class="kpi-footer">Statutory DGMS / MoEFCC Benchmark</div>
      </div>

      <!-- High-Risk Mines -->
      <div class="kpi-card kpi-accent-red" onclick="window.app.navigate('ai-insights')">
        <div class="kpi-header">
          <span class="kpi-label">High-Risk Mines</span>
          <div class="kpi-icon-wrapper">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
            </svg>
          </div>
        </div>
        <div class="kpi-body">
          <span class="kpi-value" style="color: var(--status-critical)">${stats.highRiskMines < 10 ? '0' + stats.highRiskMines : stats.highRiskMines}</span>
          <span class="kpi-trend negative">&uarr; Flagged by AI</span>
        </div>
        <div class="kpi-footer">Score &ge; 75 / 100</div>
      </div>

      <!-- Open Violations -->
      <div class="kpi-card kpi-accent-orange" onclick="window.app.navigate('compliance')">
        <div class="kpi-header">
          <span class="kpi-label">Open Violations</span>
          <div class="kpi-icon-wrapper">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/>
            </svg>
          </div>
        </div>
        <div class="kpi-body">
          <span class="kpi-value">${stats.openViolations}</span>
          <span class="kpi-trend negative">&darr; -8 from last week</span>
        </div>
        <div class="kpi-footer">Active statutory non-conformances</div>
      </div>

      <!-- Overdue Corrective Actions -->
      <div class="kpi-card kpi-accent-red" onclick="window.app.navigate('corrective')">
        <div class="kpi-header">
          <span class="kpi-label">Overdue Actions</span>
          <div class="kpi-icon-wrapper">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
        </div>
        <div class="kpi-body">
          <span class="kpi-value" style="color: ${stats.overdueCorrectiveActions > 0 ? 'var(--status-critical)' : 'var(--status-compliant)'}">
            ${stats.overdueCorrectiveActions}
          </span>
          <span class="kpi-trend negative">&gt; 48h SLA Breach</span>
        </div>
        <div class="kpi-footer">Tier 2/3 Escalations Triggered</div>
      </div>

      <!-- Inspections This Month -->
      <div class="kpi-card kpi-accent-blue" onclick="window.app.navigate('inspections')">
        <div class="kpi-header">
          <span class="kpi-label">Inspections (Month)</span>
          <div class="kpi-icon-wrapper">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
            </svg>
          </div>
        </div>
        <div class="kpi-body">
          <span class="kpi-value">${stats.inspectionsThisMonth}</span>
          <span class="kpi-trend positive">&uarr; 94% on schedule</span>
        </div>
        <div class="kpi-footer">Field & Statutory Surveys</div>
      </div>

      <!-- Critical Alerts -->
      <div class="kpi-card kpi-accent-amber" onclick="window.app.navigate('alerts')">
        <div class="kpi-header">
          <span class="kpi-label">Critical Alerts</span>
          <div class="kpi-icon-wrapper">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
            </svg>
          </div>
        </div>
        <div class="kpi-body">
          <span class="kpi-value" style="color: ${stats.criticalAlerts > 0 ? 'var(--status-attention)' : 'var(--status-compliant)'}">
            ${stats.criticalAlerts < 10 ? '0' + stats.criticalAlerts : stats.criticalAlerts}
          </span>
          <span class="kpi-trend negative">Requires Attention</span>
        </div>
        <div class="kpi-footer">Active SLA Escalation Queue</div>
      </div>

      <!-- Active Contractors -->
      <div class="kpi-card kpi-accent-blue" onclick="window.app.navigate('contractors')">
        <div class="kpi-header">
          <span class="kpi-label">Active Contractors</span>
          <div class="kpi-icon-wrapper">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
          </div>
        </div>
        <div class="kpi-body">
          <span class="kpi-value">${stats.activeContractors}</span>
          <span class="kpi-trend positive">81.4% Avg Score</span>
        </div>
        <div class="kpi-footer">Labour & Safety Registry</div>
      </div>
    `;
  }

  initMap() {
    if (!this.mapInstance) {
      this.mapInstance = new MineGovMap("dashboard-gis-map", {
        onSelectMine: (mine) => {
          console.log("Selected mine from map:", mine);
        }
      });
    }
  }

  renderAiAlerts() {
    const list = document.getElementById("dashboard-ai-alerts-list");
    if (!list) return;

    const anomalies = window.store.state.aiAnomalies;
    list.innerHTML = anomalies.map(anom => `
      <div class="ai-alert-card ${anom.severity === 'CRITICAL' ? 'high-risk' : 'attention'}" onclick="window.app.openMineDrawer('${anom.mineId}')">
        <div class="ai-alert-top">
          <span class="ai-alert-mine">${anom.mineName} (${anom.mineId})</span>
          <span class="ai-alert-time">${anom.detectedAt.split(' ')[1]}</span>
        </div>
        <div class="ai-alert-desc"><strong>${anom.title}:</strong> ${anom.metric}</div>
        <div class="ai-alert-footer">
          <span class="ai-confidence-tag">Confidence: ${anom.confidence}%</span>
          <span class="badge ${anom.severity === 'CRITICAL' ? 'badge-critical' : 'badge-attention'}">${anom.severity}</span>
        </div>
      </div>
    `).join('');
  }

  renderRiskRankings() {
    const tableBody = document.getElementById("risk-rankings-tbody");
    if (!tableBody) return;

    // Sort mines by AI risk score descending
    const sortedMines = [...window.store.state.mines].sort((a, b) => b.aiRiskScore - a.aiRiskScore).slice(0, 6);

    tableBody.innerHTML = sortedMines.map((mine, index) => `
      <tr onclick="window.app.openMineDrawer('${mine.id}')">
        <td>
          <span class="risk-rank-badge ${index === 0 ? 'risk-rank-1' : (index === 1 ? 'risk-rank-2' : (index === 2 ? 'risk-rank-3' : ''))}">
            0${index + 1}
          </span>
        </td>
        <td>
          <strong>${mine.name}</strong>
          <div style="font-size: 11px; color: var(--text-dim); font-family: var(--font-mono)">${mine.id} &bull; ${mine.coalfield}</div>
        </td>
        <td>${mine.state}</td>
        <td>
          <div class="risk-meter-cell">
            <div class="risk-meter-bar">
              <div class="progress-bar-fill ${mine.aiRiskScore >= 75 ? 'fill-critical' : (mine.aiRiskScore >= 50 ? 'fill-attention' : 'fill-compliant')}" style="width: ${mine.aiRiskScore}%"></div>
            </div>
            <span class="risk-meter-val" style="color: ${mine.aiRiskScore >= 75 ? 'var(--status-critical)' : 'var(--status-compliant)'}">
              ${mine.aiRiskScore}
            </span>
          </div>
        </td>
        <td>
          <span style="font-weight: 700; font-family: var(--font-mono); color: ${mine.complianceScore >= 90 ? 'var(--status-compliant)' : 'var(--status-attention)'}">
            ${mine.complianceScore}%
          </span>
        </td>
        <td>
          <span class="badge ${mine.openViolations > 6 ? 'badge-critical' : 'badge-attention'}">
            ${mine.openViolations} Issues
          </span>
        </td>
        <td style="text-align: right;">
          <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); window.app.openMineDrawer('${mine.id}')">
            Inspect &rarr;
          </button>
        </td>
      </tr>
    `).join('');
  }

  renderComplianceOverview() {
    const metersBox = document.getElementById("compliance-category-meters");
    if (!metersBox) return;

    const categories = [
      { name: "Safety", score: 94, color: "var(--status-compliant)" },
      { name: "Environment", score: 87, color: "var(--status-attention)" },
      { name: "Labour", score: 92, color: "var(--status-compliant)" },
      { name: "Production", score: 96, color: "var(--status-compliant)" },
      { name: "Contractor", score: 81, color: "var(--status-attention)" }
    ];

    metersBox.innerHTML = categories.map(cat => `
      <div class="category-meter-box">
        <span class="category-meter-label">${cat.name}</span>
        <span class="category-meter-score" style="color: ${cat.color}">${cat.score}%</span>
        <div class="progress-bar-track" style="height: 4px;">
          <div class="progress-bar-fill" style="width: ${cat.score}%; background: ${cat.color}"></div>
        </div>
      </div>
    `).join('');
  }

  initComplianceChart() {
    const ctx = document.getElementById("compliance-trend-chart");
    if (!ctx) return;

    if (this.complianceChart) {
      this.complianceChart.destroy();
    }

    this.complianceChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mar 2026', 'Apr 2026', 'May 2026', 'Jun 2026', 'Jul 2026', 'Aug 2026'],
        datasets: [
          {
            label: 'Overall Compliance %',
            data: [88.2, 89.0, 89.5, 90.1, 90.8, window.store.state.stats.overallCompliance],
            borderColor: '#0ea5e9',
            backgroundColor: 'rgba(14, 165, 233, 0.1)',
            fill: true,
            tension: 0.35,
            pointBackgroundColor: '#0ea5e9',
            pointRadius: 4
          },
          {
            label: 'Safety Statutory Benchmark',
            data: [92, 92, 92, 92, 92, 92],
            borderColor: '#10b981',
            borderDash: [5, 5],
            borderWidth: 1.5,
            fill: false,
            pointRadius: 0
          },
          {
            label: 'High-Risk Incident Index',
            data: [14, 12, 11, 09, 08, window.store.state.stats.highRiskMines],
            borderColor: '#ef4444',
            backgroundColor: 'transparent',
            tension: 0.3,
            pointBackgroundColor: '#ef4444',
            pointRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: '#94a3b8',
              font: { size: 11, family: 'Inter' }
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#64748b', font: { size: 10 } }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#64748b', font: { size: 10 } }
          }
        }
      }
    });
  }

  updateComplianceChart() {
    if (this.complianceChart) {
      this.complianceChart.data.datasets[0].data[5] = window.store.state.stats.overallCompliance;
      this.complianceChart.data.datasets[2].data[5] = window.store.state.stats.highRiskMines;
      this.complianceChart.update();
    }
  }

  renderGovernanceStreams() {
    const auditStream = document.getElementById("stream-audit-list");
    if (auditStream) {
      const logs = window.store.state.auditTrail.slice(0, 3);
      auditStream.innerHTML = logs.map(l => `
        <div class="stream-item">
          <div class="stream-icon-box" style="background: rgba(14, 165, 233, 0.15); color: #38bdf8;">📝</div>
          <div class="stream-content">
            <div class="stream-heading">${l.action}</div>
            <div class="stream-sub">${l.actor} &bull; ${l.entity}</div>
            <div class="stream-time">${l.timestamp.split(' ')[1]}</div>
          </div>
        </div>
      `).join('');
    }

    const escalationsStream = document.getElementById("stream-escalation-list");
    if (escalationsStream) {
      const alerts = window.store.state.alerts.slice(0, 3);
      escalationsStream.innerHTML = alerts.map(a => `
        <div class="stream-item">
          <div class="stream-icon-box" style="background: rgba(239, 68, 68, 0.15); color: #ef4444;">⚠️</div>
          <div class="stream-content">
            <div class="stream-heading">${a.mineName} (${a.mineId})</div>
            <div class="stream-sub">${a.message}</div>
            <div class="stream-time">${a.status}</div>
          </div>
        </div>
      `).join('');
    }
  }
}

window.dashboardController = new DashboardController();
