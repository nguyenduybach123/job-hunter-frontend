/**
 * Overlay UI for Facebook Post Scanner
 * Shows scanning progress and blocks interactions
 */

export class ScannerOverlay {
  private overlay: HTMLDivElement | null = null;
  private progressBar: HTMLDivElement | null = null;
  private statusElement: HTMLDivElement | null = null;
  private pauseButton: HTMLButtonElement | null = null;
  private stopButton: HTMLButtonElement | null = null;
  private isPaused: boolean = false;
  private onPauseCallback: (() => void) | null = null;
  private onStopCallback: (() => void) | null = null;

  constructor() {
    this.createOverlay();
  }

  private createOverlay(): void {
    // Create overlay container
    this.overlay = document.createElement("div");
    this.overlay.id = "fb-scanner-overlay";
    this.overlay.innerHTML = `
      <div class="scanner-backdrop"></div>
      <div class="scanner-card">
        <div class="scanner-header">
          <div class="scanner-icon">🔍</div>
          <h2>Facebook Post Scanner</h2>
          <div class="scanner-status">Đang quét...</div>
        </div>
        
        <div class="scanner-body">
          <div class="scanner-progress">
            <div class="progress-bar-container">
              <div class="progress-bar"></div>
            </div>
            <div class="progress-text">0/0</div>
          </div>
          
          <div class="scanner-stats">
            <div class="stat-item">
              <div class="stat-label">📊 Posts đã quét</div>
              <div class="stat-value" id="total-posts">0</div>
            </div>
            <div class="stat-item">
              <div class="stat-label">✅ Posts tìm thấy</div>
              <div class="stat-value" id="matched-posts">0</div>
            </div>
            <div class="stat-item">
              <div class="stat-label">📜 Lần scroll</div>
              <div class="stat-value" id="scroll-count">0</div>
            </div>
          </div>
          
          <div class="scanner-message">
            Vui lòng đợi... Extension đang tự động scroll và quét posts
          </div>
        </div>
        
        <div class="scanner-footer">
          <button class="scanner-btn pause-btn" id="pause-btn">
            <span class="btn-icon">⏸️</span>
            <span class="btn-text">Tạm dừng</span>
          </button>
          <button class="scanner-btn stop-btn" id="stop-btn">
            <span class="btn-icon">🛑</span>
            <span class="btn-text">Dừng</span>
          </button>
        </div>
      </div>
    `;

    // Add styles
    this.addStyles();

    // Get references
    this.progressBar = this.overlay.querySelector(".progress-bar");
    this.statusElement = this.overlay.querySelector(".scanner-status");
    this.pauseButton = this.overlay.querySelector("#pause-btn");
    this.stopButton = this.overlay.querySelector("#stop-btn");

    // Add event listeners
    this.pauseButton?.addEventListener("click", () => this.togglePause());
    this.stopButton?.addEventListener("click", () => this.stop());
  }

  private addStyles(): void {
    const style = document.createElement("style");
    style.textContent = `
      #fb-scanner-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 999999;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }

      .scanner-backdrop {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(4px);
      }

      .scanner-card {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        border-radius: 16px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        min-width: 450px;
        max-width: 500px;
        animation: slideIn 0.3s ease-out;
      }

      @keyframes slideIn {
        from {
          opacity: 0;
          transform: translate(-50%, -45%);
        }
        to {
          opacity: 1;
          transform: translate(-50%, -50%);
        }
      }

      .scanner-header {
        padding: 24px;
        border-bottom: 1px solid #eee;
        text-align: center;
      }

      .scanner-icon {
        font-size: 48px;
        margin-bottom: 12px;
        animation: pulse 2s infinite;
      }

      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
      }

      .scanner-header h2 {
        margin: 0 0 8px 0;
        font-size: 24px;
        color: #333;
      }

      .scanner-status {
        font-size: 14px;
        color: #667eea;
        font-weight: 500;
      }

      .scanner-body {
        padding: 24px;
      }

      .scanner-progress {
        margin-bottom: 24px;
      }

      .progress-bar-container {
        width: 100%;
        height: 8px;
        background: #eee;
        border-radius: 4px;
        overflow: hidden;
        margin-bottom: 8px;
      }

      .progress-bar {
        height: 100%;
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        border-radius: 4px;
        transition: width 0.3s ease;
        width: 0%;
      }

      .progress-text {
        text-align: center;
        font-size: 14px;
        color: #666;
        font-weight: 500;
      }

      .scanner-stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
        margin-bottom: 20px;
      }

      .stat-item {
        text-align: center;
        padding: 12px;
        background: #f8f9fa;
        border-radius: 8px;
      }

      .stat-label {
        font-size: 12px;
        color: #666;
        margin-bottom: 8px;
      }

      .stat-value {
        font-size: 24px;
        font-weight: bold;
        color: #667eea;
      }

      .scanner-message {
        text-align: center;
        color: #666;
        font-size: 14px;
        padding: 12px;
        background: #fff3cd;
        border-radius: 8px;
        border: 1px solid #ffc107;
      }

      .scanner-footer {
        padding: 16px 24px;
        border-top: 1px solid #eee;
        display: flex;
        gap: 12px;
      }

      .scanner-btn {
        flex: 1;
        padding: 12px 24px;
        border: none;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        transition: all 0.2s;
      }

      .pause-btn {
        background: #ffc107;
        color: #000;
      }

      .pause-btn:hover {
        background: #ffb300;
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(255, 193, 7, 0.3);
      }

      .pause-btn.paused {
        background: #4caf50;
      }

      .pause-btn.paused:hover {
        background: #45a049;
      }

      .stop-btn {
        background: #f44336;
        color: white;
      }

      .stop-btn:hover {
        background: #d32f2f;
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(244, 67, 54, 0.3);
      }

      .btn-icon {
        font-size: 16px;
      }

      .scanner-card.paused .scanner-icon {
        animation: none;
      }

      .scanner-card.paused .scanner-status {
        color: #ffc107;
      }
    `;
    document.head.appendChild(style);
  }

  public show(): void {
    if (!this.overlay) return;
    if (!document.body.contains(this.overlay)) {
      document.body.appendChild(this.overlay);
    }
  }

  public hide(): void {
    if (this.overlay && document.body.contains(this.overlay)) {
      this.overlay.style.animation = "fadeOut 0.3s ease-out";
      setTimeout(() => {
        this.overlay?.remove();
      }, 300);
    }
  }

  public updateProgress(current: number, max: number): void {
    if (!this.progressBar) return;
    const percentage = max > 0 ? (current / max) * 100 : 0;
    this.progressBar.style.width = `${percentage}%`;
    
    const progressText = this.overlay?.querySelector(".progress-text");
    if (progressText) {
      progressText.textContent = `${current}/${max}`;
    }
  }

  public updateStats(totalPosts: number, matchedPosts: number, scrollCount: number): void {
    const totalEl = this.overlay?.querySelector("#total-posts");
    const matchedEl = this.overlay?.querySelector("#matched-posts");
    const scrollEl = this.overlay?.querySelector("#scroll-count");

    if (totalEl) totalEl.textContent = totalPosts.toString();
    if (matchedEl) matchedEl.textContent = matchedPosts.toString();
    if (scrollEl) scrollEl.textContent = scrollCount.toString();
  }

  public updateStatus(status: string): void {
    if (this.statusElement) {
      this.statusElement.textContent = status;
    }
  }

  private togglePause(): void {
    this.isPaused = !this.isPaused;
    
    if (this.pauseButton) {
      const icon = this.pauseButton.querySelector(".btn-icon");
      const text = this.pauseButton.querySelector(".btn-text");
      
      if (this.isPaused) {
        if (icon) icon.textContent = "▶️";
        if (text) text.textContent = "Tiếp tục";
        this.pauseButton.classList.add("paused");
        this.updateStatus("Đã tạm dừng");
      } else {
        if (icon) icon.textContent = "⏸️";
        if (text) text.textContent = "Tạm dừng";
        this.pauseButton.classList.remove("paused");
        this.updateStatus("Đang quét...");
      }
    }

    if (this.overlay) {
      if (this.isPaused) {
        this.overlay.querySelector(".scanner-card")?.classList.add("paused");
      } else {
        this.overlay.querySelector(".scanner-card")?.classList.remove("paused");
      }
    }

    if (this.onPauseCallback) {
      this.onPauseCallback();
    }
  }

  private stop(): void {
    if (this.onStopCallback) {
      this.onStopCallback();
    }
    this.hide();
  }

  public onPause(callback: () => void): void {
    this.onPauseCallback = callback;
  }

  public onStop(callback: () => void): void {
    this.onStopCallback = callback;
  }

  public isPausedState(): boolean {
    return this.isPaused;
  }

  public complete(totalPosts: number, matchedPosts: number): void {
    if (!this.overlay) return;

    this.updateStatus("✅ Hoàn thành!");
    
    const messageEl = this.overlay.querySelector(".scanner-message");
    if (messageEl) {
      messageEl.innerHTML = `
        <strong>Quét xong!</strong><br>
        Tìm thấy <strong>${matchedPosts}</strong> posts khớp từ khóa trong tổng số <strong>${totalPosts}</strong> posts.
      `;
      (messageEl as HTMLElement).style.background = "#d4edda";
      (messageEl as HTMLElement).style.borderColor = "#28a745";
    }

    // Hide pause button, change stop to close
    if (this.pauseButton) {
      this.pauseButton.style.display = "none";
    }
    if (this.stopButton) {
      const icon = this.stopButton.querySelector(".btn-icon");
      const text = this.stopButton.querySelector(".btn-text");
      if (icon) icon.textContent = "✓";
      if (text) text.textContent = "Đóng";
      this.stopButton.style.background = "#4caf50";
    }

    // Stop animation
    this.overlay.querySelector(".scanner-card")?.classList.add("paused");

    // Auto-hide after 5 seconds
    setTimeout(() => {
      this.hide();
    }, 5000);
  }
}
