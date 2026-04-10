/**
 * Overlay UI for Facebook Post Scanner
 * Shows scanning progress and blocks interactions
 */

export class ScannerOverlay {
  private overlay: HTMLDivElement | null = null
  private progressBar: HTMLDivElement | null = null
  private pauseButton: HTMLButtonElement | null = null
  private stopButton: HTMLButtonElement | null = null
  private isPaused: boolean = false
  private onPauseCallback: (() => void) | null = null
  private onStopCallback: (() => void) | null = null

  constructor() {
    this.createOverlay()
  }

  private createOverlay(): void {
    // Create overlay container
    this.overlay = document.createElement('div')
    this.overlay.id = 'fb-scanner-overlay'
    this.overlay.innerHTML = `
      <div class="scanner-backdrop"></div>
      <div class="scanner-card">
        <div class="scanner-header">
          <h2>Scanning Posts</h2>
          <div class="scanner-status">
            <span class="status-indicator"></span>
            <span class="status-text">In progress</span>
          </div>
        </div>
        
        <div class="scanner-body">
          <div class="scanner-progress">
            <div class="progress-info">
              <span class="progress-label">Progress</span>
              <span class="progress-text">0 of 0</span>
            </div>
            <div class="progress-bar-container">
              <div class="progress-bar"></div>
            </div>
          </div>
          
          <div class="scanner-stats">
            <div class="stat-item">
              <div class="stat-value" id="total-posts">0</div>
              <div class="stat-label">Posts scanned</div>
            </div>
            <div class="stat-item stat-divider">
              <div class="stat-value" id="matched-posts">0</div>
              <div class="stat-label">Posts matched</div>
            </div>
            <div class="stat-item">
              <div class="stat-value" id="scroll-count">0</div>
              <div class="stat-label">Scrolls</div>
            </div>
          </div>
          
          <div class="scanner-message">
            Automatically scrolling and scanning posts. Please wait.
          </div>
        </div>
        
        <div class="scanner-footer">
          <button class="scanner-btn pause-btn" id="pause-btn">
            <span class="btn-text">Pause</span>
          </button>
          <button class="scanner-btn stop-btn" id="stop-btn">
            <span class="btn-text">Stop scanning</span>
          </button>
        </div>
      </div>
    `

    // Add styles
    this.addStyles()

    // Get references
    this.progressBar = this.overlay.querySelector('.progress-bar')
    this.pauseButton = this.overlay.querySelector('#pause-btn')
    this.stopButton = this.overlay.querySelector('#stop-btn')

    // Add event listeners
    this.pauseButton?.addEventListener('click', () => this.togglePause())
    this.stopButton?.addEventListener('click', () => this.stop())
  }

  private addStyles(): void {
    const style = document.createElement('style')
    style.textContent = `
      #fb-scanner-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 999999;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      }

      .scanner-backdrop {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.4);
        animation: fadeIn 0.2s ease-out;
      }

      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      .scanner-card {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #ffffff;
        border-radius: 0px;
        box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
        min-width: 420px;
        max-width: 480px;
        animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      }

      @keyframes slideUp {
        from {
          opacity: 0;
          transform: translate(-50%, -48%);
        }
        to {
          opacity: 1;
          transform: translate(-50%, -50%);
        }
      }

      .scanner-header {
        padding: 28px 28px 20px;
        border-bottom: 1px solid #f0f0f0;
      }

      .scanner-header h2 {
        margin: 0 0 12px 0;
        font-size: 20px;
        font-weight: 600;
        color: #1a1a1a;
        letter-spacing: -0.02em;
      }

      .scanner-status {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        color: #666;
      }

      .status-indicator {
        width: 6px;
        height: 6px;
        background: #3b82f6;
        border-radius: 0px;
        animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
      }

      @keyframes pulse {
        0%, 100% {
          opacity: 1;
        }
        50% {
          opacity: 0.5;
        }
      }

      .scanner-body {
        padding: 24px 28px;
      }

      .scanner-progress {
        margin-bottom: 28px;
      }

      .progress-info {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-bottom: 10px;
      }

      .progress-label {
        font-size: 13px;
        font-weight: 500;
        color: #666;
      }

      .progress-text {
        font-size: 13px;
        font-weight: 600;
        color: #1a1a1a;
        font-variant-numeric: tabular-nums;
      }

      .progress-bar-container {
        width: 100%;
        height: 4px;
        background: #f0f0f0;
        border-radius: 0px;
        overflow: hidden;
      }

      .progress-bar {
        height: 100%;
        background: #1a1a1a;
        border-radius: 0px;
        transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        width: 0%;
      }

      .scanner-stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 0;
        margin-bottom: 24px;
        padding: 20px 0;
        border-top: 1px solid #f0f0f0;
        border-bottom: 1px solid #f0f0f0;
      }

      .stat-item {
        text-align: center;
        position: relative;
      }

      .stat-divider {
        border-left: 1px solid #f0f0f0;
        border-right: 1px solid #f0f0f0;
      }

      .stat-value {
        font-size: 28px;
        font-weight: 600;
        color: #1a1a1a;
        line-height: 1;
        margin-bottom: 8px;
        font-variant-numeric: tabular-nums;
      }

      .stat-label {
        font-size: 12px;
        color: #999;
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }

      .scanner-message {
        text-align: center;
        color: #666;
        font-size: 13px;
        line-height: 1.5;
      }

      .scanner-footer {
        padding: 20px 28px 28px;
        display: flex;
        gap: 10px;
      }

      .scanner-btn {
        flex: 1;
        padding: 11px 20px;
        border: 1px solid #e0e0e0;
        border-radius: 0px;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        background: #ffffff;
        color: #1a1a1a;
        transition: all 0.15s ease;
      }

      .scanner-btn:hover {
        background: #fafafa;
        border-color: #d0d0d0;
      }

      .scanner-btn:active {
        transform: scale(0.98);
      }

      .pause-btn.paused {
        background: #1a1a1a;
        color: #ffffff;
        border-color: #1a1a1a;
      }

      .pause-btn.paused:hover {
        background: #333;
        border-color: #333;
      }

      .stop-btn {
        color: #666;
      }

      .stop-btn:hover {
        background: #fafafa;
        color: #1a1a1a;
      }

      .scanner-card.paused .status-indicator {
        background: #f59e0b;
        animation: none;
      }

      .scanner-card.paused .status-text {
        color: #f59e0b;
      }

      .scanner-card.paused .progress-bar {
        background: #d0d0d0;
      }
    `
    document.head.appendChild(style)
  }

  public show(): void {
    if (!this.overlay) return
    if (!document.body.contains(this.overlay)) {
      document.body.appendChild(this.overlay)
    }
  }

  public hide(): void {
    if (this.overlay && document.body.contains(this.overlay)) {
      this.overlay.style.animation = 'fadeOut 0.3s ease-out'
      setTimeout(() => {
        this.overlay?.remove()
      }, 300)
    }
  }

  public updateProgress(current: number, max: number): void {
    if (!this.progressBar) return
    const percentage = max > 0 ? (current / max) * 100 : 0
    this.progressBar.style.width = `${percentage}%`

    const progressText = this.overlay?.querySelector('.progress-text')
    if (progressText) {
      progressText.textContent = `${current} of ${max}`
    }
  }

  public updateStats(totalPosts: number, matchedPosts: number, scrollCount: number): void {
    const totalEl = this.overlay?.querySelector('#total-posts')
    const matchedEl = this.overlay?.querySelector('#matched-posts')
    const scrollEl = this.overlay?.querySelector('#scroll-count')

    if (totalEl) totalEl.textContent = totalPosts.toString()
    if (matchedEl) matchedEl.textContent = matchedPosts.toString()
    if (scrollEl) scrollEl.textContent = scrollCount.toString()
  }

  public updateStatus(status: string): void {
    const statusText = this.overlay?.querySelector('.status-text')
    if (statusText) {
      statusText.textContent = status
    }
  }

  private togglePause(): void {
    this.isPaused = !this.isPaused

    if (this.pauseButton) {
      const text = this.pauseButton.querySelector('.btn-text')

      if (this.isPaused) {
        if (text) text.textContent = 'Resume'
        this.pauseButton.classList.add('paused')
        this.updateStatus('Paused')
      } else {
        if (text) text.textContent = 'Pause'
        this.pauseButton.classList.remove('paused')
        this.updateStatus('In progress')
      }
    }

    if (this.overlay) {
      if (this.isPaused) {
        this.overlay.querySelector('.scanner-card')?.classList.add('paused')
      } else {
        this.overlay.querySelector('.scanner-card')?.classList.remove('paused')
      }
    }

    if (this.onPauseCallback) {
      this.onPauseCallback()
    }
  }

  private stop(): void {
    if (this.onStopCallback) {
      this.onStopCallback()
    }
    this.hide()
  }

  public onPause(callback: () => void): void {
    this.onPauseCallback = callback
  }

  public onStop(callback: () => void): void {
    this.onStopCallback = callback
  }

  public isPausedState(): boolean {
    return this.isPaused
  }

  public complete(totalPosts: number, matchedPosts: number): void {
    if (!this.overlay) return

    this.updateStatus('Completed')

    const messageEl = this.overlay.querySelector('.scanner-message')
    if (messageEl) {
      messageEl.innerHTML = `
        Found <strong>${matchedPosts}</strong> matching posts out of <strong>${totalPosts}</strong> total posts scanned.
      `
    }

    // Hide pause button, change stop to close
    if (this.pauseButton) {
      this.pauseButton.style.display = 'none'
    }
    if (this.stopButton) {
      const text = this.stopButton.querySelector('.btn-text')
      if (text) text.textContent = 'Close'
      this.stopButton.style.background = '#1a1a1a'
      this.stopButton.style.color = '#ffffff'
      this.stopButton.style.borderColor = '#1a1a1a'
    }

    // Stop animation
    this.overlay.querySelector('.scanner-card')?.classList.add('paused')
    const statusIndicator = this.overlay.querySelector('.status-indicator') as HTMLElement
    if (statusIndicator) {
      statusIndicator.style.background = '#10b981'
      statusIndicator.style.animation = 'none'
    }

    // Auto-hide after 5 seconds
    setTimeout(() => {
      this.hide()
    }, 5000)
  }
}
