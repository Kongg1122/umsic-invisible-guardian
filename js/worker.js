// UMSIC Invisible Guardian - Worker Interface JavaScript
// Guardian Hub - QR Code, Safety Alerts, and Proximity Monitoring

class GuardianHub {
    constructor() {
        this.workerData = {
            id: 'PK-12345',
            name: 'Ahmad bin Ismail',
            role: 'worker',
            currentZone: 'zone_1',
            checkInTime: null,
            ppeStatus: {
                hardHat: true,
                safetyVest: true,
                safetyBoots: true,
                gloves: true,
                harness: false
            },
            language: 'ms'
        };

        this.safetyZones = [
            { id: 'safe', name: 'Safe Area', radius: 50, riskLevel: 'low' },
            { id: 'caution', name: 'Caution Zone', radius: 20, riskLevel: 'medium' },
            { id: 'danger', name: 'Danger Zone', radius: 10, riskLevel: 'high' }
        ];

        this.alerts = [];
        this.isMonitoring = false;
        this.qrCodeData = null;
        this.currentLocation = { x: 0, y: 0 };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.generateQRCode();
        this.startMonitoring();
        this.updateTime();
        this.loadWorkerProfile();
        this.initializeProximityMonitoring();
        this.setupHapticFeedback();
        
        console.log('🛡️ Guardian Hub initialized for worker:', this.workerData.name);
    }

    setupEventListeners() {
        // Emergency button
        document.getElementById('emergencyBtn').addEventListener('click', () => {
            this.triggerEmergency();
        });

        // Menu toggle
        document.getElementById('menuBtn').addEventListener('click', () => {
            this.toggleMenu();
        });

        document.getElementById('closeMenu').addEventListener('click', () => {
            this.toggleMenu();
        });

        // Quick actions
        document.getElementById('reportHazardBtn').addEventListener('click', () => {
            this.reportHazard();
        });

        document.getElementById('requestBreakBtn').addEventListener('click', () => {
            this.requestBreak();
        });

        document.getElementById('emergencyContactBtn').addEventListener('click', () => {
            this.showEmergencyContacts();
        });

        document.getElementById('safetyGuideBtn').addEventListener('click', () => {
            this.showSafetyGuide();
        });

        // Alert actions
        document.getElementById('acknowledgeBtn').addEventListener('click', () => {
            this.acknowledgeAlert();
        });

        document.getElementById('dismissBtn').addEventListener('click', () => {
            this.dismissAlert();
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

    generateQRCode() {
        const qrData = {
            workerId: this.workerData.id,
            timestamp: new Date().toISOString(),
            siteId: 'TRX_TUNNEL_001',
            shift: 'MORNING',
            checkInType: 'DAILY'
        };

        this.qrCodeData = JSON.stringify(qrData);
        
        const canvas = document.getElementById('qrCanvas');
        QRCode.toCanvas(canvas, this.qrCodeData, {
            width: 180,
            margin: 2,
            color: {
                dark: '#0033A0',
                light: '#FFFFFF'
            }
        }, (error) => {
            if (error) console.error('QR Code generation failed:', error);
            else console.log('QR Code generated successfully');
        });

        // Refresh QR code every 30 seconds for security
        setInterval(() => {
            this.refreshQRCode();
        }, 30000);
    }

    refreshQRCode() {
        const qrData = {
            workerId: this.workerData.id,
            timestamp: new Date().toISOString(),
            siteId: 'TRX_TUNNEL_001',
            shift: 'MORNING',
            checkInType: 'DAILY',
            nonce: Math.random().toString(36).substr(2, 9)
        };

        this.qrCodeData = JSON.stringify(qrData);
        
        const canvas = document.getElementById('qrCanvas');
        QRCode.toCanvas(canvas, this.qrCodeData, {
            width: 180,
            margin: 2,
            color: {
                dark: '#0033A0',
                light: '#FFFFFF'
            }
        });
    }

    startMonitoring() {
        this.isMonitoring = true;
        this.workerData.checkInTime = new Date();
        
        // Update shift time
        setInterval(() => {
            this.updateShiftTime();
        }, 60000); // Every minute

        // Simulate location updates
        setInterval(() => {
            this.updateLocation();
        }, 5000); // Every 5 seconds

        // Check PPE status periodically
        setInterval(() => {
            this.checkPPEStatus();
        }, 30000); // Every 30 seconds

        console.log('📍 Active Guardian Mode started');
    }

    updateLocation() {
        // Simulate GPS movement
        this.currentLocation = {
            x: this.currentLocation.x + (Math.random() - 0.5) * 5,
            y: this.currentLocation.y + (Math.random() - 0.5) * 5
        };

        // Check proximity to danger zones
        this.checkProximityToZones();
    }

    checkProximityToZones() {
        const dangerZone = this.safetyZones.find(zone => zone.id === 'danger');
        const cautionZone = this.safetyZones.find(zone => zone.id === 'caution');
        
        const distanceToDanger = this.calculateDistance(this.currentLocation, { x: 0, y: 0 });
        const distanceToCaution = this.calculateDistance(this.currentLocation, { x: 25, y: 25 });

        // Update zone indicators
        this.updateZoneIndicators(distanceToDanger, distanceToCaution);

        // Trigger alerts if too close to danger
        if (distanceToDanger < dangerZone.radius) {
            this.triggerProximityAlert('danger', 'CRANE ZONE', 'Bahaya! Keluar dari kawasan kren!');
        } else if (distanceToCaution < cautionZone.radius) {
            this.triggerProximityAlert('caution', 'CAUTION AREA', 'Awasan berhati-hati. Pastikan PPE lengkap.');
        } else {
            this.clearProximityAlert();
        }
    }

    calculateDistance(point1, point2) {
        return Math.sqrt(Math.pow(point2.x - point1.x, 2) + Math.pow(point2.y - point1.y, 2));
    }

    updateZoneIndicators(dangerDistance, cautionDistance) {
        const indicators = {
            safe: document.querySelector('.zone-indicator.safe'),
            caution: document.querySelector('.zone-indicator.caution'),
            danger: document.querySelector('.zone-indicator.danger')
        };

        // Reset all indicators
        Object.values(indicators).forEach(indicator => {
            indicator.classList.remove('active', 'warning');
        });

        // Activate appropriate indicator
        if (dangerDistance < 10) {
            indicators.danger.classList.add('active', 'warning');
            this.updateCurrentZone('Danger Zone');
        } else if (cautionDistance < 20) {
            indicators.caution.classList.add('active', 'warning');
            this.updateCurrentZone('Caution Zone');
        } else {
            indicators.safe.classList.add('active');
            this.updateCurrentZone('Safe Area');
        }
    }

    updateCurrentZone(zoneName) {
        document.getElementById('currentZone').textContent = zoneName;
    }

    triggerProximityAlert(level, zoneName, message) {
        // Check if alert already exists
        const existingAlert = this.alerts.find(alert => alert.type === 'proximity' && alert.level === level);
        if (existingAlert) return;

        const alert = {
            id: Date.now(),
            type: 'proximity',
            level: level,
            zone: zoneName,
            message: message,
            timestamp: new Date().toISOString()
        };

        this.alerts.push(alert);
        this.showAlert(alert);
        this.triggerHapticFeedback(level);
        this.playAlertSound(level);

        // Update status ring
        const statusRing = document.getElementById('statusRing');
        statusRing.className = 'status-ring ' + (level === 'danger' ? 'red' : 'amber');
    }

    clearProximityAlert() {
        // Remove proximity alerts
        this.alerts = this.alerts.filter(alert => alert.type !== 'proximity');
        
        // Hide alert overlay if showing proximity alert
        const alertOverlay = document.getElementById('alertOverlay');
        if (alertOverlay.classList.contains('active')) {
            alertOverlay.classList.remove('active');
        }

        // Reset status ring
        const statusRing = document.getElementById('statusRing');
        statusRing.className = 'status-ring';
    }

    showAlert(alert) {
        const alertOverlay = document.getElementById('alertOverlay');
        const alertIcon = document.getElementById('alertIcon');
        const alertTitle = document.getElementById('alertTitle');
        const alertText = document.getElementById('alertText');

        // Set alert content
        alertTitle.textContent = alert.zone || 'Safety Alert';
        alertText.textContent = alert.message;

        // Set alert icon and color based on level
        if (alert.level === 'danger') {
            alertIcon.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
            alertIcon.style.background = 'var(--status-red)';
        } else if (alert.level === 'caution') {
            alertIcon.innerHTML = '<i class="fas fa-exclamation-circle"></i>';
            alertIcon.style.background = 'var(--status-amber)';
        } else {
            alertIcon.innerHTML = '<i class="fas fa-info-circle"></i>';
            alertIcon.style.background = 'var(--status-blue)';
        }

        // Show alert
        alertOverlay.classList.add('active');

        // Auto-dismiss after 10 seconds for non-critical alerts
        if (alert.level !== 'danger') {
            setTimeout(() => {
                this.dismissAlert();
            }, 10000);
        }
    }

    acknowledgeAlert() {
        const alertOverlay = document.getElementById('alertOverlay');
        alertOverlay.classList.remove('active');
        
        // Log acknowledgment
        console.log('✅ Alert acknowledged by worker:', this.workerData.name);
        
        // Send acknowledgment to supervisor
        this.sendAcknowledgmentToSupervisor();
    }

    dismissAlert() {
        const alertOverlay = document.getElementById('alertOverlay');
        alertOverlay.classList.remove('active');
        
        // Clear current alert
        this.alerts = this.alerts.slice(1);
    }

    triggerHapticFeedback(level) {
        const hapticIndicator = document.getElementById('hapticIndicator');
        hapticIndicator.classList.add('active');

        // Simulate haptic feedback
        if ('vibrate' in navigator) {
            if (level === 'danger') {
                navigator.vibrate([200, 100, 200, 100, 200]); // Strong vibration pattern
            } else if (level === 'caution') {
                navigator.vibrate([100, 50, 100]); // Medium vibration pattern
            } else {
                navigator.vibrate(50); // Light vibration
            }
        }

        // Hide indicator after vibration
        setTimeout(() => {
            hapticIndicator.classList.remove('active');
        }, 1000);
    }

    playAlertSound(level) {
        // In a real implementation, this would play audio files
        console.log(`🔊 Playing ${level} level alert sound`);
        
        // Simulate voice alert in worker's language
        if (level === 'danger') {
            this.speakAlert('Bahaya! Keluar dari kawasan kren segera!');
        }
    }

    speakAlert(message) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(message);
            utterance.lang = 'ms-MY'; // Malay
            utterance.rate = 1.2;
            utterance.pitch = 1.5;
            utterance.volume = 1.0;
            speechSynthesis.speak(utterance);
        }
    }

    checkPPEStatus() {
        // Simulate AI PPE detection
        const ppeDetection = {
            hardHat: Math.random() > 0.1,
            safetyVest: Math.random() > 0.05,
            safetyBoots: Math.random() > 0.08,
            gloves: Math.random() > 0.2,
            harness: this.workerData.currentZone === 'zone_1' ? Math.random() > 0.3 : true
        };

        this.workerData.ppeStatus = ppeDetection;
        this.updatePPEStatus(ppeDetection);

        // Check for PPE violations
        const violations = Object.entries(ppeDetection)
            .filter(([item, compliant]) => !compliant)
            .map(([item]) => item);

        if (violations.length > 0) {
            this.triggerPPEAlert(violations);
        }
    }

    updatePPEStatus(ppeStatus) {
        const ppeStatusElement = document.getElementById('ppeStatus');
        const allCompliant = Object.values(ppeStatus).every(status => status);
        
        if (allCompliant) {
            ppeStatusElement.textContent = 'All Compliant';
            ppeStatusElement.style.color = 'var(--status-green)';
        } else {
            const violationCount = Object.values(ppeStatus).filter(status => !status).length;
            ppeStatusElement.textContent = `${violationCount} Violation(s)`;
            ppeStatusElement.style.color = 'var(--status-red)';
        }
    }

    triggerPPEAlert(violations) {
        const violationMessages = {
            hardHat: 'Hard hat required',
            safetyVest: 'Safety vest required',
            safetyBoots: 'Safety boots required',
            gloves: 'Gloves required',
            harness: 'Harness required in this area'
        };

        const message = violations.map(v => violationMessages[v]).join(', ');
        
        const alert = {
            id: Date.now(),
            type: 'ppe',
            level: 'caution',
            message: `PPE Violation: ${message}`,
            timestamp: new Date().toISOString()
        };

        this.alerts.push(alert);
        this.showAlert(alert);
    }

    updateTime() {
        const updateTimeDisplay = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-MY', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: true 
            });
            document.getElementById('currentTime').textContent = timeString;
        };

        updateTimeDisplay();
        setInterval(updateTimeDisplay, 1000);
    }

    updateShiftTime() {
        if (!this.workerData.checkInTime) return;

        const now = new Date();
        const shiftDuration = now - this.workerData.checkInTime;
        const hours = Math.floor(shiftDuration / (1000 * 60 * 60));
        const minutes = Math.floor((shiftDuration % (1000 * 60 * 60)) / (1000 * 60));

        document.getElementById('shiftTime').textContent = `${hours}h ${minutes}m`;
    }

    loadWorkerProfile() {
        // Load worker profile data
        console.log('👷 Worker profile loaded:', this.workerData);
    }

    initializeProximityMonitoring() {
        // Initialize geolocation if available
        if ('geolocation' in navigator) {
            navigator.geolocation.watchPosition(
                (position) => {
                    this.currentLocation = {
                        x: position.coords.longitude,
                        y: position.coords.latitude
                    };
                },
                (error) => {
                    console.log('Geolocation error:', error);
                    // Continue with simulated location
                },
                {
                    enableHighAccuracy: true,
                    maximumAge: 5000,
                    timeout: 10000
                }
            );
        }
    }

    setupHapticFeedback() {
        // Check if haptic feedback is available
        if (!('vibrate' in navigator)) {
            console.log('Haptic feedback not available on this device');
        }
    }

    // Quick Actions
    reportHazard() {
        const hazardType = prompt('Please describe the hazard:');
        if (hazardType) {
            const hazard = {
                id: Date.now(),
                workerId: this.workerData.id,
                type: hazardType,
                location: this.workerData.currentZone,
                timestamp: new Date().toISOString(),
                status: 'reported'
            };

            console.log('⚠️ Hazard reported:', hazard);
            alert('Hazard reported successfully. Supervisor has been notified.');
            
            // Send to supervisor system
            this.sendHazardReportToSupervisor(hazard);
        }
    }

    requestBreak() {
        const breakRequest = {
            workerId: this.workerData.id,
            type: 'break',
            timestamp: new Date().toISOString(),
            status: 'pending'
        };

        console.log('☕ Break request sent:', breakRequest);
        alert('Break request sent to supervisor. Awaiting approval.');
        
        // Send to supervisor system
        this.sendBreakRequestToSupervisor(breakRequest);
    }

    showEmergencyContacts() {
        const contacts = `
            EMERGENCY CONTACTS
            ─────────────────
            Site Supervisor: +6012-345-6789
            Site Manager: +6012-345-6790
            Emergency Services: 999
            Medical Emergency: 999
            Fire Department: 994
            Police: 999
        `;
        alert(contacts);
    }

    showSafetyGuide() {
        const safetyGuide = `
            SAFETY GUIDELINES
            ─────────────────
            1. Always wear complete PPE
            2. Follow designated walkways
            3. Report hazards immediately
            4. Stay alert in high-risk zones
            5. Follow supervisor instructions
            6. Use equipment properly
            7. Maintain safe distance from machinery
            8. Take regular breaks in hot weather
        `;
        alert(safetyGuide);
    }

    triggerEmergency() {
        const emergency = {
            workerId: this.workerData.id,
            type: 'emergency',
            location: this.workerData.currentZone,
            timestamp: new Date().toISOString(),
            coordinates: this.currentLocation
        };

        console.log('🚨 EMERGENCY TRIGGERED:', emergency);
        
        // Send emergency alert to all systems
        this.sendEmergencyAlert(emergency);
        
        // Show emergency confirmation
        alert('EMERGENCY ALERT SENT! All supervisors and emergency services have been notified.');
    }

    // Communication Methods
    sendAcknowledgmentToSupervisor() {
        // Simulate sending acknowledgment to supervisor system
        console.log('📨 Acknowledgment sent to supervisor system');
    }

    sendHazardReportToSupervisor(hazard) {
        // Simulate sending hazard report
        console.log('📨 Hazard report sent to supervisor:', hazard);
    }

    sendBreakRequestToSupervisor(request) {
        // Simulate sending break request
        console.log('📨 Break request sent to supervisor:', request);
    }

    sendEmergencyAlert(emergency) {
        // Simulate sending emergency alert to all systems
        console.log('🚨 Emergency alert broadcasted:', emergency);
    }

    toggleMenu() {
        const menu = document.getElementById('sideMenu');
        menu.classList.toggle('active');
    }
}

// Initialize Guardian Hub when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.guardianHub = new GuardianHub();
    
    // Handle page visibility for battery optimization
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            console.log('⏸️ Guardian Hub paused - app in background');
        } else {
            console.log('▶️ Guardian Hub resumed - app in foreground');
        }
    });
    
    console.log('🛡️ Guardian Hub ready for duty');
});