// UMSIC Invisible Guardian - Supervisor Interface JavaScript
// Tactical Command - Live Monitoring, AI Validation & Permit Management

class TacticalCommand {
    constructor() {
        this.supervisorData = {
            id: 'S001',
            name: 'Mohd. Hassan',
            role: 'supervisor',
            site: 'TRX_TUNNEL_001',
            permissions: ['monitor', 'approve_permits', 'broadcast', 'manage_workers']
        };

        this.workers = [
            { id: 'w001', name: 'Ahmad bin Ismail', location: 'zone_1', status: 'safe', ppe: { hardHat: true, vest: true, boots: true, harness: true } },
            { id: 'w002', name: 'Rajesh Kumar', location: 'zone_1', status: 'safe', ppe: { hardHat: true, vest: true, boots: true, harness: true } },
            { id: 'w003', name: 'Chen Wei', location: 'zone_2', status: 'violation', ppe: { hardHat: true, vest: true, boots: true, harness: false } },
            { id: 'w004', name: 'Muthu a/l Samy', location: 'zone_3', status: 'safe', ppe: { hardHat: true, vest: true, boots: true, harness: false } }
        ];

        this.permits = [
            { id: 'p001', type: 'hot_work', worker: 'w001', zone: 'zone_2', status: 'pending', time: '14:30-16:30', aiValidation: null },
            { id: 'p002', type: 'confined_space', worker: 'w002', zone: 'zone_1', status: 'pending', time: '15:00-17:00', aiValidation: null }
        ];

        this.alerts = [];
        this.cctvFeeds = [
            { id: 'cam_01', name: 'Tunnel Entrance', status: 'online', workers: 3, violations: 0 },
            { id: 'cam_02', name: 'Crane Operation', status: 'online', workers: 1, violations: 1 }
        ];

        this.isMonitoring = true;
        this.currentFilter = 'pending';
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.startLiveMonitoring();
        this.initializeCCTVFeeds();
        this.loadPermits();
        this.startRealTimeUpdates();
        this.initializeAIValidation();
        
        console.log('🎯 Tactical Command initialized for supervisor:', this.supervisorData.name);
    }

    setupEventListeners() {
        // Menu toggle
        document.getElementById('menuBtn').addEventListener('click', () => {
            this.toggleMenu();
        });

        document.getElementById('closeMenu').addEventListener('click', () => {
            this.toggleMenu();
        });

        // Broadcast button
        document.getElementById('broadcastBtn').addEventListener('click', () => {
            this.showBroadcastDialog();
        });

        // Map controls
        document.getElementById('refreshMapBtn').addEventListener('click', () => {
            this.refreshSiteMap();
        });

        document.getElementById('zoneFilter').addEventListener('change', (e) => {
            this.filterZone(e.target.value);
        });

        // CCTV controls
        document.getElementById('fullscreenBtn').addEventListener('click', () => {
            this.toggleFullscreen();
        });

        document.getElementById('recordBtn').addEventListener('click', () => {
            this.toggleRecording();
        });

        // Permit filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterPermits(e.target.dataset.filter);
            });
        });

        // Alert management
        document.getElementById('clearAlertsBtn').addEventListener('click', () => {
            this.clearAllAlerts();
        });

        // Modal controls
        document.getElementById('closeValidationModal').addEventListener('click', () => {
            this.closeValidationModal();
        });

        // Permit validation buttons
        document.getElementById('rejectPermitBtn').addEventListener('click', () => {
            this.rejectPermit();
        });

        document.getElementById('conditionalBtn').addEventListener('click', () => {
            this.approvePermitConditional();
        });

        document.getElementById('approvePermitBtn').addEventListener('click', () => {
            this.approvePermit();
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            const menu = document.getElementById('sideMenu');
            const menuBtn = document.getElementById('menuBtn');
            if (!menu.contains(e.target) && !menuBtn.contains(e.target)) {
                menu.classList.remove('active');
            }
        });
    }

    startLiveMonitoring() {
        console.log('📡 Live monitoring started');
        
        // Update worker positions every 5 seconds
        setInterval(() => {
            this.updateWorkerPositions();
        }, 5000);

        // Check for safety violations every 3 seconds
        setInterval(() => {
            this.checkSafetyViolations();
        }, 3000);

        // Update CCTV feeds every 2 seconds
        setInterval(() => {
            this.updateCCTVFeeds();
        }, 2000);
    }

    updateWorkerPositions() {
        // Simulate worker movement
        this.workers.forEach(worker => {
            if (Math.random() > 0.7) {
                const zones = ['zone_1', 'zone_2', 'zone_3'];
                const newZone = zones[Math.floor(Math.random() * zones.length)];
                worker.location = newZone;
            }
        });

        this.updateSiteMap();
    }

    updateSiteMap() {
        // Update worker pins on map
        const zones = document.querySelectorAll('.zone');
        
        zones.forEach(zone => {
            const zoneId = zone.dataset.zone;
            const workersInZone = this.workers.filter(w => w.location === zoneId);
            const workerContainer = zone.querySelector('.zone-workers');
            
            if (workerContainer) {
                workerContainer.innerHTML = '';
                
                workersInZone.forEach(worker => {
                    const pin = document.createElement('div');
                    pin.className = `worker-pin ${worker.status}`;
                    pin.dataset.worker = worker.id;
                    pin.innerHTML = '<i class="fas fa-hard-hat"></i>';
                    pin.title = worker.name;
                    
                    pin.addEventListener('click', () => {
                        this.showWorkerDetails(worker);
                    });
                    
                    workerContainer.appendChild(pin);
                });
            }
        });
    }

    checkSafetyViolations() {
        this.workers.forEach(worker => {
            // Check PPE compliance
            const ppeViolations = Object.entries(worker.ppe)
                .filter(([item, compliant]) => !compliant)
                .map(([item]) => item);

            if (ppeViolations.length > 0) {
                worker.status = 'violation';
                this.createSafetyAlert(worker, ppeViolations);
            } else {
                worker.status = 'safe';
            }

            // Check zone-specific requirements
            if (worker.location === 'zone_2' && !worker.ppe.harness) {
                this.createCriticalAlert(worker, 'No harness in crane zone');
            }
        });

        this.updateSiteMap();
        this.updateAlertsFeed();
    }

    createSafetyAlert(worker, violations) {
        const existingAlert = this.alerts.find(alert => 
            alert.workerId === worker.id && alert.type === 'ppe_violation'
        );

        if (existingAlert) return;

        const alert = {
            id: Date.now(),
            type: 'ppe_violation',
            severity: 'warning',
            workerId: worker.id,
            workerName: worker.name,
            violations: violations,
            location: worker.location,
            timestamp: new Date().toISOString()
        };

        this.alerts.push(alert);
        console.log('⚠️ Safety alert created:', alert);
    }

    createCriticalAlert(worker, message) {
        const alert = {
            id: Date.now(),
            type: 'critical_violation',
            severity: 'critical',
            workerId: worker.id,
            workerName: worker.name,
            message: message,
            location: worker.location,
            timestamp: new Date().toISOString()
        };

        this.alerts.push(alert);
        console.log('🚨 Critical alert created:', alert);
        
        // Auto-broadcast critical alerts
        this.broadcastAlert(alert);
    }

    updateAlertsFeed() {
        const alertsFeed = document.getElementById('alertsFeed');
        if (!alertsFeed) return;

        const recentAlerts = this.alerts.slice(-5).reverse();
        
        alertsFeed.innerHTML = recentAlerts.map(alert => `
            <div class="alert-item ${alert.severity}">
                <div class="alert-icon">
                    <i class="fas fa-${alert.severity === 'critical' ? 'exclamation-triangle' : 'exclamation-circle'}"></i>
                </div>
                <div class="alert-content">
                    <h4>${alert.severity === 'critical' ? 'Critical Safety Violation' : 'PPE Violation'}</h4>
                    <p>${alert.workerName} - ${alert.message || alert.violations.join(', ')}</p>
                    <span class="alert-time">${this.formatTime(alert.timestamp)}</span>
                </div>
                <div class="alert-actions">
                    <button class="btn btn-sm btn-${alert.severity === 'critical' ? 'danger' : 'warning'}" onclick="tacticalCommand.broadcastAlert(${JSON.stringify(alert).replace(/"/g, '"')})">
                        Broadcast
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="tacticalCommand.logIncident(${JSON.stringify(alert).replace(/"/g, '"')})">
                        Log
                    </button>
                </div>
            </div>
        `).join('');
    }

    initializeCCTVFeeds() {
        console.log('📹 Initializing CCTV feeds...');
        
        this.cctvFeeds.forEach(feed => {
            this.analyzeCCTVFrame(feed);
        });
    }

    analyzeCCTVFrame(feed) {
        // Simulate AI analysis of CCTV feed
        const analysis = {
            workersDetected: feed.workers,
            violations: feed.violations,
            ppeCompliance: feed.violations === 0,
            confidence: 0.85 + Math.random() * 0.14
        };

        this.updateCCTVFeedDisplay(feed.id, analysis);
    }

    updateCCTVFeedDisplay(cameraId, analysis) {
        const feedElement = document.querySelector(`[data-camera="${cameraId}"]`);
        if (!feedElement) return;

        const detectionStatus = feedElement.querySelector('.detection-status');
        const detectionCount = feedElement.querySelector('.detection-count');
        
        if (detectionStatus) {
            detectionStatus.textContent = analysis.ppeCompliance ? '✓ Compliant' : '⚠ Violation';
            detectionStatus.className = `detection-status ${analysis.ppeCompliance ? 'compliant' : 'violation'}`;
        }
        
        if (detectionCount) {
            detectionCount.textContent = `${analysis.workersDetected} workers`;
        }

        // Update bounding boxes
        this.updateBoundingBoxes(feedElement, analysis);
    }

    updateBoundingBoxes(feedElement, analysis) {
        const aiOverlay = feedElement.querySelector('.ai-overlay');
        if (!aiOverlay) return;

        // Simulate dynamic bounding boxes
        if (analysis.violations > 0) {
            const existingViolationBox = aiOverlay.querySelector('.bounding-box.violation');
            if (!existingViolationBox) {
                const violationBox = document.createElement('div');
                violationBox.className = 'bounding-box violation';
                violationBox.style.cssText = 'left: 37.5%; top: 33.3%; width: 25%; height: 50%;';
                violationBox.innerHTML = '<span class="label">Worker - No Harness!</span>';
                aiOverlay.appendChild(violationBox);
            }
        }
    }

    updateCCTVFeeds() {
        this.cctvFeeds.forEach(feed => {
            // Simulate real-time updates
            if (Math.random() > 0.8) {
                feed.workers = Math.max(1, feed.workers + (Math.random() > 0.5 ? 1 : -1));
            }
            
            if (Math.random() > 0.9) {
                feed.violations = feed.violations === 0 ? 1 : 0;
            }
            
            this.analyzeCCTVFrame(feed);
        });
    }

    loadPermits() {
        this.updatePermitList();
    }

    updatePermitList() {
        const permitList = document.getElementById('permitList');
        if (!permitList) return;

        const filteredPermits = this.permits.filter(permit => 
            this.currentFilter === 'all' || permit.status === this.currentFilter
        );

        permitList.innerHTML = filteredPermits.map(permit => {
            const worker = this.workers.find(w => w.id === permit.worker);
            return `
                <div class="permit-item ${permit.status}">
                    <div class="permit-info">
                        <h4>${this.getPermitTypeLabel(permit.type)} - ${this.getZoneLabel(permit.zone)}</h4>
                        <p>Requested by: ${worker ? worker.name : 'Unknown'}</p>
                        <p>Time: ${permit.time}</p>
                    </div>
                    <div class="permit-status">
                        <span class="status-badge ${permit.status}">${permit.status}</span>
                    </div>
                    <div class="permit-actions">
                        ${permit.status === 'pending' ? `
                            <button class="btn btn-sm btn-primary" onclick="tacticalCommand.validatePermit('${permit.id}')">
                                <i class="fas fa-camera"></i> Validate
                            </button>
                        ` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }

    getPermitTypeLabel(type) {
        const labels = {
            hot_work: 'Hot Work Permit',
            confined_space: 'Confined Space Entry',
            lifting: 'Lifting Operation',
            electrical: 'Electrical Work'
        };
        return labels[type] || type;
    }

    getZoneLabel(zoneId) {
        const labels = {
            zone_1: 'Tunnel Section A',
            zone_2: 'Crane Operating Area',
            zone_3: 'Assembly Area'
        };
        return labels[zoneId] || zoneId;
    }

    filterPermits(filter) {
        this.currentFilter = filter;
        
        // Update filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        
        this.updatePermitList();
    }

    validatePermit(permitId) {
        const permit = this.permits.find(p => p.id === permitId);
        if (!permit) return;

        this.currentPermit = permit;
        this.showValidationModal();
        this.startAIValidation();
    }

    showValidationModal() {
        const modal = document.getElementById('validationModal');
        modal.classList.add('active');
    }

    closeValidationModal() {
        const modal = document.getElementById('validationModal');
        modal.classList.remove('active');
    }

    startAIValidation() {
        console.log('🤖 Starting AI validation for permit...');
        
        // Simulate AI analysis progress
        let progress = 0;
        const analysisInterval = setInterval(() => {
            progress += 25;
            this.updateAIAnalysis(progress);
            
            if (progress >= 100) {
                clearInterval(analysisInterval);
                this.completeAIValidation();
            }
        }, 800);
    }

    updateAIAnalysis(progress) {
        const analysisItems = document.querySelectorAll('.analysis-item');
        const itemsToShow = Math.floor((progress / 100) * analysisItems.length);
        
        analysisItems.forEach((item, index) => {
            if (index < itemsToShow) {
                item.style.opacity = '1';
            } else {
                item.style.opacity = '0.5';
            }
        });

        // Update compliance score
        const score = Math.min(75 + progress / 4, 100);
        const scoreElement = document.querySelector('.score');
        const progressFill = document.querySelector('.progress-fill');
        
        if (scoreElement) scoreElement.textContent = `${Math.floor(score)}%`;
        if (progressFill) progressFill.style.width = `${score}%`;
    }

    completeAIValidation() {
        const complianceScore = 75; // Based on simulation (fire blanket missing)
        const approveBtn = document.getElementById('approvePermitBtn');
        
        if (complianceScore >= 90) {
            approveBtn.disabled = false;
        } else {
            approveBtn.disabled = true;
        }

        console.log('✅ AI validation completed');
    }

    rejectPermit() {
        if (!this.currentPermit) return;
        
        this.currentPermit.status = 'rejected';
        this.updatePermitList();
        this.closeValidationModal();
        
        console.log('❌ Permit rejected:', this.currentPermit.id);
    }

    approvePermitConditional() {
        if (!this.currentPermit) return;
        
        this.currentPermit.status = 'approved';
        this.currentPermit.conditions = ['Fire blanket must be present', 'Fire watch required'];
        this.updatePermitList();
        this.closeValidationModal();
        
        console.log('⚠️ Permit approved with conditions:', this.currentPermit.id);
    }

    approvePermit() {
        if (!this.currentPermit) return;
        
        this.currentPermit.status = 'approved';
        this.updatePermitList();
        this.closeValidationModal();
        
        console.log('✅ Permit approved:', this.currentPermit.id);
    }

    broadcastAlert(alert) {
        const message = `Safety Alert: ${alert.workerName} - ${alert.message || 'PPE violation detected'}`;
        
        // Simulate broadcast to all workers
        console.log('📢 Broadcasting alert:', message);
        
        // Show broadcast confirmation
        this.showNotification('Alert Broadcasted', message, 'success');
    }

    showBroadcastDialog() {
        const message = prompt('Enter broadcast message:');
        if (message) {
            this.broadcastMessage(message);
        }
    }

    broadcastMessage(message) {
        console.log('📢 Broadcasting message:', message);
        this.showNotification('Message Broadcasted', message, 'success');
    }

    logIncident(alert) {
        console.log('📝 Logging incident:', alert);
        this.showNotification('Incident Logged', 'Incident has been logged in the system', 'info');
    }

    clearAllAlerts() {
        this.alerts = [];
        this.updateAlertsFeed();
        console.log('🧹 All alerts cleared');
    }

    refreshSiteMap() {
        this.updateWorkerPositions();
        this.showNotification('Map Refreshed', 'Site map has been updated', 'info');
    }

    filterZone(zone) {
        console.log('🗺️ Filtering by zone:', zone);
        // Implement zone filtering logic
    }

    toggleFullscreen() {
        const cctvGrid = document.querySelector('.cctv-grid');
        if (!document.fullscreenElement) {
            cctvGrid.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }

    toggleRecording() {
        const recordBtn = document.getElementById('recordBtn');
        const isRecording = recordBtn.classList.contains('recording');
        
        if (isRecording) {
            recordBtn.classList.remove('recording');
            recordBtn.innerHTML = '<i class="fas fa-record-vinyl"></i>';
            console.log('⏹️ Recording stopped');
        } else {
            recordBtn.classList.add('recording');
            recordBtn.innerHTML = '<i class="fas fa-stop"></i>';
            console.log('⏺️ Recording started');
        }
    }

    showWorkerDetails(worker) {
        const details = `
            Worker Details
            ─────────────────
            Name: ${worker.name}
            ID: ${worker.id}
            Location: ${this.getZoneLabel(worker.location)}
            Status: ${worker.status}
            PPE Status:
            - Hard Hat: ${worker.ppe.hardHat ? '✓' : '✗'}
            - Safety Vest: ${worker.ppe.vest ? '✓' : '✗'}
            - Safety Boots: ${worker.ppe.boots ? '✓' : '✗'}
            - Harness: ${worker.ppe.harness ? '✓' : '✗'}
        `;
        alert(details);
    }

    showNotification(title, message, type) {
        // Create a simple notification (in real app, this would be a proper toast)
        console.log(`[${type.toUpperCase()}] ${title}: ${message}`);
    }

    startRealTimeUpdates() {
        // Simulate real-time system updates
        setInterval(() => {
            this.updateSystemStatus();
        }, 10000);
    }

    updateSystemStatus() {
        const systemStatus = document.querySelector('.system-status span:last-child');
        if (systemStatus) {
            const isOnline = Math.random() > 0.05;
            systemStatus.textContent = isOnline ? 'System Online' : 'System Degraded';
            systemStatus.previousElementSibling.className = `status-indicator ${isOnline ? 'status-green' : 'status-amber'}`;
        }
    }

    initializeAIValidation() {
        // Initialize AI validation system
        console.log('🧠 AI Validation System initialized');
    }

    toggleMenu() {
        const menu = document.getElementById('sideMenu');
        menu.classList.toggle('active');
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = Math.floor((now - date) / 1000);
        
        if (diff < 60) return 'Just now';
        if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
        if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
        return date.toLocaleDateString();
    }
}

// Global functions for onclick handlers
function validatePermit(permitId) {
    if (window.tacticalCommand) {
        window.tacticalCommand.validatePermit(permitId);
    }
}

function reviewPermit(permitId) {
    if (window.tacticalCommand) {
        window.tacticalCommand.validatePermit(permitId);
    }
}

// Initialize Tactical Command when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.tacticalCommand = new TacticalCommand();
    
    console.log('🎯 Tactical Command ready for supervisor duty');
});