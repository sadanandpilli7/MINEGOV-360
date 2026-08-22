/**
 * MINEGOV 360 - GIS Intelligence & Mapping Engine
 * Uses Leaflet.js with customized industrial dark tiles and SVG pulse pins
 */

class MineGovMap {
  constructor(containerId, options = {}) {
    this.containerId = containerId;
    this.options = options;
    this.map = null;
    this.markerLayer = null;
    this.filterType = "ALL";
    this.activeMineId = null;
    this.init();
  }

  init() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    // Center map over Indian Coal Belts (Jharkhand / Odisha / Chhattisgarh centroid)
    this.map = L.map(this.containerId, {
      center: [22.8, 84.5],
      zoom: 6,
      minZoom: 4,
      maxZoom: 14,
      zoomControl: false
    });

    // Add Zoom control to top-right
    L.control.zoom({ position: 'topright' }).addTo(this.map);

    // Dark Matter / Stadia CartoDB Tile Layer for Industrial aesthetic
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; MINEGOV 360 Spatial Engine | DGMS Grid',
      maxZoom: 18,
      subdomains: 'abcd'
    }).addTo(this.map);

    this.markerLayer = L.layerGroup().addTo(this.map);

    // Render Markers
    this.renderMarkers();

    // Re-render when state changes
    window.store.subscribe("state_changed", () => {
      this.renderMarkers();
    });

    window.store.subscribe("mine_selected", (mineId) => {
      if (mineId !== "ALL") {
        this.focusMine(mineId);
      } else {
        this.map.setView([22.8, 84.5], 6);
      }
    });
  }

  renderMarkers() {
    if (!this.markerLayer) return;
    this.markerLayer.clearLayers();

    const mines = window.store.state.mines;

    mines.forEach(mine => {
      // Filter logic
      if (this.filterType === "HIGH_RISK" && mine.aiRiskScore < 75) return;
      if (this.filterType === "ATTENTION" && (mine.aiRiskScore < 50 || mine.aiRiskScore >= 75)) return;
      if (this.filterType === "COMPLIANT" && mine.aiRiskScore >= 50) return;

      let statusClass = "pin-compliant";
      let pulseRing = "";

      if (mine.aiRiskScore >= 75) {
        statusClass = "pin-high-risk";
        pulseRing = '<div class="pin-pulse-ring"></div>';
      } else if (mine.aiRiskScore >= 50) {
        statusClass = "pin-attention";
      }

      const iconHtml = `
        <div class="custom-mine-pin ${statusClass}">
          ${pulseRing}
          <div class="pin-core"></div>
          <span class="pin-label-tag">${mine.id}</span>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-leaflet-marker',
        html: iconHtml,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      const marker = L.marker(mine.coordinates, { icon: customIcon });

      // Build popup content
      const popupHtml = `
        <div class="mine-popup-card">
          <div class="popup-header">
            <div>
              <div class="popup-mine-name">${mine.name} (${mine.id})</div>
              <div class="popup-mine-state">${mine.district}, ${mine.state}</div>
            </div>
            <span class="badge ${mine.aiRiskScore >= 75 ? 'badge-critical' : (mine.aiRiskScore >= 50 ? 'badge-attention' : 'badge-compliant')}">
              ${mine.riskLevel}
            </span>
          </div>
          <div class="popup-body">
            <div class="popup-stat-row">
              <span class="popup-stat-label">Statutory Compliance:</span>
              <span class="popup-stat-val" style="color: ${mine.complianceScore >= 90 ? 'var(--status-compliant)' : 'var(--status-attention)'}">
                ${mine.complianceScore}%
              </span>
            </div>
            <div class="popup-stat-row">
              <span class="popup-stat-label">AI Risk Score:</span>
              <span class="popup-stat-val" style="color: ${mine.aiRiskScore >= 75 ? 'var(--status-critical)' : 'var(--status-compliant)'}">
                ${mine.aiRiskScore} / 100
              </span>
            </div>
            <div class="popup-stat-row">
              <span class="popup-stat-label">Open Violations:</span>
              <span class="popup-stat-val">${mine.openViolations}</span>
            </div>
            <div class="popup-stat-row">
              <span class="popup-stat-label">Overdue Actions:</span>
              <span class="popup-stat-val" style="color: ${mine.overdueActions > 0 ? 'var(--status-critical)' : 'var(--text-main)'}">
                ${mine.overdueActions}
              </span>
            </div>
            <div class="popup-stat-row">
              <span class="popup-stat-label">Last Inspection:</span>
              <span class="popup-stat-val">${mine.lastInspectionDate}</span>
            </div>
          </div>
          <div class="popup-footer">
            <button class="btn btn-primary btn-sm" onclick="window.app.openMineDrawer('${mine.id}')">
              Inspect Mine Details &rarr;
            </button>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml, { maxWidth: 300 });

      marker.on('click', () => {
        this.activeMineId = mine.id;
        if (typeof this.options.onSelectMine === 'function') {
          this.options.onSelectMine(mine);
        }
      });

      this.markerLayer.addLayer(marker);
    });
  }

  setFilter(filterType) {
    this.filterType = filterType;
    this.renderMarkers();
  }

  focusMine(mineId) {
    const mine = window.store.state.mines.find(m => m.id === mineId);
    if (mine && this.map) {
      this.map.flyTo(mine.coordinates, 10, { duration: 1.2 });
    }
  }

  invalidate() {
    if (this.map) {
      setTimeout(() => {
        this.map.invalidateSize();
      }, 200);
    }
  }
}

window.MineGovMap = MineGovMap;
