// UMSIC Invisible Guardian - Demo Sequence JavaScript
// Loop of Protection - Real-time Safety Incident Response Demonstration

class LoopOfProtectionDemo {
    constructor() {
        this.currentStep = 0;
        this.isRunning = false;
        this.demoInterval = null;
        this.eventLog = [];
        
        this.demoSteps = [
            {
                id: 1,
                name: 'Detection',
                duration: 3000,
                action: () => this.performDetection()
            },
            {
                id: 2,
                name: 'Worker Alert',
                duration: 4000,
                action: () => this.performWorkerAlert()
            },
            {
                id: 3,
                name: 'Supervisor Intervention',
                duration: 5000,
                action: () => this.performSupervisorIntervention()
            },
            {
                id: 4,
                name: 'Management Documentation',
                duration: 3000,
                action: () => this.performManagementDocumentation()
            }
        ];

        this.workerData = {
            id: 'w001',
            name: 'Ahmad bin Ismail',
            location: 'zone_1',
            status: 'safe'
        };

        this.incidentData = {
            type: 'fall_protection_violation',
            location: 'Level 20, Leading Edge',
            severity: 'critical',
            timestamp: null,
            costImpact: 50000
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.startTimestampUpdates();
        this.initializeDemoState();
        this.logEvent('info', 'Demo system initialized and ready');
        
        console.log('🎬 Loop of Protection Demo initialized');
    }

    setupEventListeners() {
        document.getElementById('startDemoBtn').addEventListener('click', () => {
            this.startDemo();
        });

        document.getElementById('resetDemoBtn').addEventListener('click', () => {
            this.resetDemo();
        });

        document.getElementById('clearLogBtn').addEventListener('click', () => {
            this.clearLog();
        });
    }

    startTimestampUpdates() {
        setInterval(() => {
            const timestampElement = document.getElementById('timestamp');
            if (timestampElement) {
                const now = new Date();
                timestampElement.textContent = now.toLocaleString('en-MY', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                });
            }
        }, 1000);
    }

    initializeDemoState() {
        // Reset all UI elements to initial state
        this.updateStepProgress(1);
        this.clearAIOverlay();
        this.resetWorkerDevice();
        this.clearSupervisorAlerts();
        this.resetManagerDashboard();
    }

    startDemo() {
        if (this.isRunning) {
            this.logEvent('warning', 'Demo is already running');
            return;
        }

        this.isRunning = true;
        this.currentStep = 0;
        this.logEvent('info', '🎬 Starting Loop of Protection Demo');
        
        const startBtn = document.getElementById('startDemoBtn');
        startBtn.disabled = true;
        startBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Running...';

        this.executeNextStep();
    }

    executeNextStep() {
        if (this.currentStep >= this.demoSteps.length) {
            this.completeDemo();
            return;
        }

        const step = this.demoSteps[this.currentStep];
        this.updateStepProgress(step.id);
        this.logEvent('info', `Step ${step.id}: ${step.name} - Executing...`);

        // Execute the step action
        step.action();

        // Move to next step after duration
        this.demoInterval = setTimeout(() => {
            this.currentStep++;
            this.executeNextStep();
        }, step.duration);
    }

    updateStepProgress(stepNumber) {
        // Update step indicators
        document.querySelectorAll('.step').forEach((step, index) => {
            step.classList.remove('active', 'completed');
            if (index + 1 < stepNumber) {
                step.classList.add('completed');
            } else if (index + 1 === stepNumber) {
                step.classList.add('active');
            }
        });
    }

    // Step 1: Detection
    performDetection() {
        this.logEvent('info', '📹 AI Vision System analyzing CCTV feed...');
        
        // Update AI status
        const aiStatus = document.getElementById('aiStatus');
        aiStatus.textContent = 'AI: Detecting...';
        aiStatus.style.color = 'var(--status-amber)';

        // Simulate AI detection process
        setTimeout(() => {
            this.showViolationDetection();
            aiStatus.textContent = 'AI: VIOLATION DETECTED';
            aiStatus.style.color = 'var(--status-red)';
            this.logEvent('error', '🚨 CRITICAL: Fall protection violation detected!');
        }, 1500);
    }

    showViolationDetection() {
        const aiOverlay = document.getElementById('aiOverlay');
        
        // Add violation bounding box
        const boundingBox = document.createElement('div');
        boundingBox.className = 'bounding-box violation';
        boundingBox.style.cssText = 'left: 8%; top: 20%; width: 18%; height: 40%;';
        boundingBox.innerHTML = '<span class="label">WORKER - NO HARNESS!</span>';
        
        aiOverlay.appendChild(boundingBox);

        // Flash the detection
        setTimeout(() => {
            boundingBox.style.animation = 'blink-violation 0.5s infinite';
        }, 100);
    }

    // Step 2: Worker Alert
    performWorkerAlert() {
        this.logEvent('warning', '📱 Sending alert to worker device...');
        
        // Update worker device to show danger
        const workerScreen = document.getElementById('workerScreen');
        const statusIndicator = workerScreen.querySelector('.status-indicator');
        const statusText = workerScreen.querySelector('.app-status span');
        
        statusIndicator.className = 'status-indicator danger';
        statusText.textContent = 'DANGER ZONE';
        
        // Show alert overlay on worker device
        const alertOverlay = document.createElement('div');
        alertOverlay.className = 'worker-alert-overlay';
        alertOverlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(220, 53, 69, 0.9);
            color: white;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 10;
            animation: fadeIn 0.3s ease-out;
        `;
        
        alertOverlay.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
            <h3 style="margin: 0 0 0.5rem 0; text-align: center;">BAHAYA!</h3>
            <p style="margin: 0; text-align: center; font-size: 0.9rem;">Pasang tali kekaman segera!</p>
            <p style="margin: 0.5rem 0 0 0; text-align: center; font-size: 0.8rem; opacity: 0.8;">Danger! Connect harness immediately!</p>
            <button style="margin-top: 1rem; padding: 0.5rem 1rem; background: white; color: var(--status-red); border: none; border-radius: 4px; font-weight: 600;" onclick="this.parentElement.remove()">
                Acknowledge
            </button>
        `;
        
        workerScreen.appendChild(alertOverlay);
        
        // Simulate haptic feedback
        this.logEvent('info', '📳 Haptic feedback activated on worker device');
        
        // Simulate voice alert
        this.logEvent('info', '🔊 Voice alert: "Bahaya! Keluar dari kawasan kren!"');
    }

    // Step 3: Supervisor Intervention
    performSupervisorIntervention() {
        this.logEvent('warning', '👨‍💼 Notifying supervisor...');
        
        // Add alert to supervisor dashboard
        const alertList = document.getElementById('alertList');
        alertList.innerHTML = ''; // Clear "no alerts"
        
        const alertItem = document.createElement('div');
        alertItem.className = 'alert-item critical';
        alertItem.innerHTML = `
            <div class="alert-header">
                <span class="alert-title">CRITICAL SAFETY VIOLATION</span>
                <span class="alert-time">Just now</span>
            </div>
            <div class="alert-message">
                Worker Ahmad bin Ismail detected without fall protection at Level 20, Leading Edge
            </div>
            <div class="alert-actions">
                <button class="btn btn-sm btn-danger" onclick="demoLoop.broadcastToWorkers()">
                    <i class="fas fa-bullhorn"></i> Broadcast
                </button>
                <button class="btn btn-sm btn-secondary" onclick="demoLoop.logIncident()">
                    <i class="fas fa-file-alt"></i> Log
                </button>
            </div>
        `;
        
        alertList.appendChild(alertItem);
        
        // Update worker status in supervisor dashboard
        const workerItems = document.querySelectorAll('.worker-item');
        workerItems.forEach(item => {
            if (item.textContent.includes('Ahmad bin Ismail')) {
                item.classList.add('violation');
                const icon = item.querySelector('i');
                icon.className = 'fas fa-exclamation-triangle';
            }
        });
        
        // Simulate video clip being sent
        setTimeout(() => {
            this.logEvent('info', '📹 3-second video clip sent to supervisor');
        }, 1000);
    }

    broadcastToWorkers() {
        this.logEvent('success', '📢 Emergency broadcast sent to all workers in Zone 2');
        
        // Show broadcast confirmation
        const alertItem = document.querySelector('.alert-item.critical');
        if (alertItem) {
            const actions = alertItem.querySelector('.alert-actions');
            const broadcastBtn = actions.querySelector('.btn-danger');
            broadcastBtn.disabled = true;
            broadcastBtn.innerHTML = '<i class="fas fa-check"></i> Sent';
        }
    }

    logIncident() {
        this.logEvent('info', '📝 Incident logged in system');
        
        const alertItem = document.querySelector('.alert-item.critical');
        if (alertItem) {
            const actions = alertItem.querySelector('.alert-actions');
            const logBtn = actions.querySelector('.btn-secondary');
            logBtn.disabled = true;
            logBtn.innerHTML = '<i class="fas fa-check"></i> Logged';
        }
    }

    // Step 4: Management Documentation
    performManagementDocumentation() {
        this.logEvent('info', '📊 Generating management documentation...');
        
        // Update ROI ticker
        const savingsAmount = document.getElementById('savingsAmount');
        const currentSavings = parseInt(savingsAmount.textContent.replace(/[^0-9]/g, ''));
        const newSavings = currentSavings + this.incidentData.costImpact;
        
        savingsAmount.textContent = `RM ${newSavings.toLocaleString()}`;
        savingsAmount.classList.add('updated');
        
        setTimeout(() => {
            savingsAmount.classList.remove('updated');
        }, 1000);
        
        // Add NCR to manager dashboard
        const ncrList = document.getElementById('ncrList');
        ncrList.innerHTML = ''; // Clear "no NCRs"
        
        const ncrItem = document.createElement('div');
        ncrItem.className = 'ncr-item';
        ncrItem.innerHTML = `
            <div class="ncr-id">NCR-${Date.now().toString().slice(-6)}</div>
            <div class="ncr-title">Fall Protection Violation - Level 20</div>
            <div class="ncr-cost">Cost Avoided: RM ${this.incidentData.costImpact.toLocaleString()}</div>
        `;
        
        ncrList.appendChild(ncrItem);
        
        // Log documentation completion
        this.logEvent('success', '✅ NCR auto-generated with OSHA 1994 Section 15(1)');
        this.logEvent('success', '💰 LAD avoidance of RM 50,000 calculated and added to ROI');
    }

    completeDemo() {
        this.isRunning = false;
        this.logEvent('success', '🎉 Loop of Protection Demo completed successfully!');
        
        const startBtn = document.getElementById('startDemoBtn');
        startBtn.disabled = false;
        startBtn.innerHTML = '<i class="fas fa-play"></i> Start Demo';
        
        // Mark all steps as completed
        document.querySelectorAll('.step').forEach(step => {
            step.classList.remove('active');
            step.classList.add('completed');
        });
        
        // Show completion message
        setTimeout(() => {
            this.logEvent('info', '💡 The Loop of Protection demonstrates how AI-powered safety systems can prevent incidents, save lives, and protect financial investments in real-time.');
        }, 1000);
    }

    resetDemo() {
        // Clear any running intervals
        if (this.demoInterval) {
            clearTimeout(this.demoInterval);
            this.demoInterval = null;
        }
        
        this.isRunning = false;
        this.currentStep = 0;
        
        // Reset UI
        this.initializeDemoState();
        
        // Reset button
        const startBtn = document.getElementById('startDemoBtn');
        startBtn.disabled = false;
        startBtn.innerHTML = '<i class="fas fa-play"></i> Start Demo';
        
        // Reset AI status
        const aiStatus = document.getElementById('aiStatus');
        aiStatus.textContent = 'AI: Analyzing...';
        aiStatus.style.color = 'var(--madani-accent)';
        
        this.logEvent('info', '🔄 Demo reset to initial state');
    }

    clearAIOverlay() {
        const aiOverlay = document.getElementById('aiOverlay');
        aiOverlay.innerHTML = '';
    }

    resetWorkerDevice() {
        const workerScreen = document.getElementById('workerScreen');
        const statusIndicator = workerScreen.querySelector('.status-indicator');
        const statusText = workerScreen.querySelector('.app-status span');
        
        statusIndicator.className = 'status-indicator safe';
        statusText.textContent = 'Safe Zone';
        
        // Remove any alert overlays
        const alertOverlay = workerScreen.querySelector('.worker-alert-overlay');
        if (alertOverlay) {
            alertOverlay.remove();
        }
    }

    clearSupervisorAlerts() {
        const alertList = document.getElementById('alertList');
        alertList.innerHTML = '<div class="no-alerts">No active alerts</div>';
        
        // Reset worker items
        const workerItems = document.querySelectorAll('.worker-item');
        workerItems.forEach(item => {
            item.classList.remove('violation');
            const icon = item.querySelector('i');
            icon.className = 'fas fa-hard-hat';
        });
    }

    resetManagerDashboard() {
        const savingsAmount = document.getElementById('savingsAmount');
        savingsAmount.textContent = 'RM 140,000';
        
        const ncrList = document.getElementById('ncrList');
        ncrList.innerHTML = '<div class="no-ncrs">No new NCRs</div>';
    }

    logEvent(type, message) {
        const logContent = document.getElementById('eventLog');
        const timestamp = new Date().toLocaleTimeString('en-MY', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry ${type}`;
        logEntry.innerHTML = `
            <span class="timestamp">${timestamp}</span>
            <span class="message">${message}</span>
        `;
        
        logContent.appendChild(logEntry);
        logContent.scrollTop = logContent.scrollHeight;
        
        // Store in event log array
        this.eventLog.push({
            timestamp: new Date().toISOString(),
            type: type,
            message: message
        });
        
        console.log(`[${type.toUpperCase()}] ${message}`);
    }

    clearLog() {
        const logContent = document.getElementById('eventLog');
        logContent.innerHTML = '';
        this.eventLog = [];
        this.logEvent('info', 'Event log cleared');
    }
}

// Initialize the demo when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.demoLoop = new LoopOfProtectionDemo();
    
    console.log('🎬 Loop of Protection Demo ready');
});