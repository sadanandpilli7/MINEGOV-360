/**
 * MINEGOV 360 - Document Intelligence & OCR Simulator Engine
 */

class OcrController {
  constructor() {
    this.selectedDocIndex = 0;
    this.isScanning = false;
  }

  init() {
    this.renderDocSelector();
    this.loadDocumentData(0);
  }

  renderDocSelector() {
    const list = document.getElementById("ocr-sample-docs-list");
    if (!list) return;

    const docs = MINEGOV_DATA.sampleOcrDocuments;
    list.innerHTML = docs.map((doc, idx) => `
      <div class="card" style="padding: 12px; cursor: pointer; border-color: ${idx === this.selectedDocIndex ? 'var(--primary)' : 'var(--border-subtle)'}; background: ${idx === this.selectedDocIndex ? 'var(--bg-surface-elevated)' : 'var(--bg-surface)'};" onclick="window.ocrController.selectDocument(${idx})">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
          <strong style="font-size: 12px; color: var(--text-main);">${doc.fileName}</strong>
          <span class="badge badge-neutral" style="font-size: 9px;">${doc.fileSize}</span>
        </div>
        <div style="font-size: 11px; color: var(--text-muted);">${doc.fileType}</div>
      </div>
    `).join('');
  }

  selectDocument(idx) {
    this.selectedDocIndex = idx;
    this.renderDocSelector();
    this.triggerScanAnimation();
  }

  triggerScanAnimation() {
    const scanOverlay = document.getElementById("ocr-scan-overlay");
    const scanStatus = document.getElementById("ocr-status-text");
    const resultBox = document.getElementById("ocr-extracted-results");

    if (scanOverlay) scanOverlay.style.display = "block";
    if (scanStatus) scanStatus.innerText = "Running OCR & Document Intelligence Pipeline (Tesseract / LayoutLMv3)...";
    if (resultBox) resultBox.style.opacity = "0.4";

    setTimeout(() => {
      if (scanOverlay) scanOverlay.style.display = "none";
      if (scanStatus) scanStatus.innerText = "Document Processed & Structured Key-Value Pairs Extracted";
      if (resultBox) resultBox.style.opacity = "1";
      this.loadDocumentData(this.selectedDocIndex);
      window.app.showToast("OCR processing complete. Confidence: 96.2%", "success");
    }, 1200);
  }

  loadDocumentData(idx) {
    const doc = MINEGOV_DATA.sampleOcrDocuments[idx];
    if (!doc) return;

    const resultBox = document.getElementById("ocr-extracted-results");
    if (!resultBox) return;

    const data = doc.extractedData;

    resultBox.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-surface-elevated); padding: 12px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-medium);">
          <div>
            <div style="font-size: 10px; color: var(--text-dim); text-transform: uppercase;">Document Intelligence Confidence</div>
            <div style="font-size: 20px; font-weight: 800; font-family: var(--font-mono); color: var(--status-compliant);">${doc.ocrConfidence}%</div>
          </div>
          <div>
            <span class="badge badge-purple">${doc.scannedBoundingBoxes} Bounding Boxes Structured</span>
          </div>
        </div>

        <div class="table-container">
          <table class="data-table">
            <tbody>
              <tr>
                <td style="width: 35%; color: var(--text-muted);">Statutory Reference ID</td>
                <td style="font-family: var(--font-mono); font-weight: 700; color: var(--primary-light);">${data.documentRef}</td>
              </tr>
              <tr>
                <td style="color: var(--text-muted);">Mine Site</td>
                <td><strong>${data.mineId}</strong></td>
              </tr>
              ${data.inspectingOfficer ? `
              <tr>
                <td style="color: var(--text-muted);">Inspecting Officer</td>
                <td>${data.inspectingOfficer}</td>
              </tr>` : ''}
              ${data.contractorName ? `
              <tr>
                <td style="color: var(--text-muted);">Contractor Identified</td>
                <td><strong>${data.contractorName}</strong></td>
              </tr>` : ''}
              <tr>
                <td style="color: var(--text-muted);">Statutory Framework</td>
                <td><span class="badge badge-neutral">${data.statutoryCategory}</span></td>
              </tr>
              <tr>
                <td style="color: var(--text-muted);">Matched Compliance Item</td>
                <td>
                  <a href="javascript:void(0)" onclick="window.app.navigate('compliance'); window.complianceController.openRequirementDetail('${data.complianceActionMatch}')" style="color: var(--primary); font-family: var(--font-mono); font-weight: 700;">
                    ${data.complianceActionMatch} &rarr;
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        ${data.keyDefectsIdentified ? `
        <div>
          <h4 style="font-size: 11px; text-transform: uppercase; color: var(--text-dim); margin-bottom: 6px;">Extracted Non-Conformance Observations</h4>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            ${data.keyDefectsIdentified.map(def => `
              <div style="font-size: 12px; color: var(--text-main); background: var(--bg-surface-elevated); padding: 8px 12px; border-radius: var(--radius-sm); border-left: 3px solid var(--status-critical);">
                ${def}
              </div>
            `).join('')}
          </div>
        </div>` : ''}

        <div style="display: flex; gap: 10px; margin-top: 6px;">
          <button class="btn btn-primary" style="flex: 1;" onclick="window.app.navigate('compliance'); window.complianceController.openRequirementDetail('${data.complianceActionMatch}')">
            Auto-Link to Statutory Compliance Matrix &rarr;
          </button>
        </div>
      </div>
    `;
  }
}

window.ocrController = new OcrController();
