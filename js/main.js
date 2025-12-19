// UMSIC Invisible Guardian - Main Application JavaScript
// Core System Logic and State Management

class UMSICSystem {
    constructor() {
        this.config = {
            apiEndpoint: 'https://api.umsic.ytl-ai.com',
            version: '1.0.0',
            environment: 'demo',
            dataSovereignty: 'Malaysia'
        };
        
        this.state = {
            currentUser: null,
            currentRole: null,
            siteData: null,
            alerts: [],
            notifications: [],
            systemStatus: 'online'
        };
        
        this.modules = {
            safety: null,
            monitoring: null,
            analytics: null,
            communication: null
        };
        
        this.init();
    }

    init() {
        this.initializeSystem();
        this.setupGlobalEventListeners();
        this.checkSystemHealth();
        this.loadSiteData();
    }

    initializeSystem() {
        console.log('🛡️ UMSIC Invisible Guardian System Initializing...');
        console.log(`📊 Version: ${this.config.version}`);
        console.log(`🌏 Data Sovereignty: ${this.config.dataSovereignty}`);
        console.log(`🔗 API Endpoint: ${this.config.apiEndpoint}`);
        
        // Initialize core modules
        this.initializeModules();
        
        // Set up real-time communication
        this.initializeRealTimeConnection();
        
        // Initialize safety protocols
        this.initializeSafetyProtocols();
    }

    initializeModules() {
        // Safety Module
        this.modules.safety = {
            checkProximity: (workerLocation, dangerZones) => {
                return this.checkWorkerProximity(workerLocation, dangerZones);
            },
            triggerAlert: (alertType, workerId, message) => {
                this.triggerSafetyAlert(alertType, workerId, message);
            },
            validatePPE: (imageData) => {
                return this.validatePPEWithAI(imageData);
            }
        };

        // Monitoring Module
        this.modules.monitoring = {
            startCCTVMonitoring: () => {
                this.startCCTVStream();
            },
            analyzeVideoFeed: (frameData) => {
                return this.analyzeFrameWithAI(frameData);
            },
            trackWorkerLocation: (workerId) => {
                return this.trackWorkerGPS(workerId);
            }
        };

        // Analytics Module
        this.modules.analytics = {
            calculateROI: (safetyData) => {
                return this.calculateSafetyROI(safetyData);
            },
            generateReport: (reportType, dateRange) => {
                return this.generateComplianceReport(reportType, dateRange);
            },
            updateRiskHeatmap: (siteIncidents) => {
                return this.updateSiteRiskMap(siteIncidents);
            }
        };

        // Communication Module
        this.modules.communication = {
            sendAlert: (recipient, message, priority) => {
                return this.sendPriorityAlert(recipient, message, priority);
            },
            broadcastMessage: (message, targetGroup) => {
                return this.broadcastToGroup(message, targetGroup);
            },
            logIncident: (incidentData) => {
                return this.logSafetyIncident(incidentData);
            }
        };
    }

    initializeRealTimeConnection() {
        // Simulate Firebase/Real-time connection
        console.log('🔗 Establishing real-time connection...');
        
        // Simulate connection success
        setTimeout(() => {
            console.log('✅ Real-time connection established');
            this.state.systemStatus = 'connected';
            this.startRealTimeUpdates();
        }, 1000);
    }

    initializeSafetyProtocols() {
        console.log('⚡ Initializing safety protocols...');
        
        // Define safety rules
        this.safetyRules = {
            leadingEdge: {
                condition: (worker) => worker.zone === 'leading_edge' && !worker.harnessConnected,
                action: 'trigger_level_3_alert',
                message: 'Danger! Harness must be connected at leading edge!'
            },
            craneZone: {
                condition: (worker) => worker.proximityToCrane < 10 && !worker.hardHat,
                action: 'trigger_level_2_alert',
                message: 'Warning! Hard hat required in crane zone!'
            },
            hotWork: {
                condition: (area) => area.type === 'hot_work' && !area.fireExtinguisherPresent,
                action: 'prevent_hot_work',
                message: 'Fire extinguisher required for hot work!'
            }
        };
        
        console.log('✅ Safety protocols loaded');
    }

    setupGlobalEventListeners() {
        // Handle online/offline status
        window.addEventListener('online', () => {
            this.state.systemStatus = 'online';
            console.log('🌐 System back online');
        });

        window.addEventListener('offline', () => {
            this.state.systemStatus = 'offline';
            console.log('📴 System offline - using cached data');
        });

        // Handle page visibility changes
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseBackgroundProcesses();
            } else {
                this.resumeBackgroundProcesses();
            }
        });

        // Handle emergency shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'E') {
                this.triggerEmergencyProtocol();
            }
        });
    }

    checkSystemHealth() {
        console.log('🏥 Performing system health check...');
        
        const healthChecks = [
            this.checkDatabaseConnection(),
            this.checkAIServices(),
            this.checkCCTVConnections(),
            this.checkGPServices()
        ];

        Promise.all(healthChecks).then(results => {
            const allHealthy = results.every(result => result);
            this.state.systemStatus = allHealthy ? 'healthy' : 'degraded';
            console.log(`System health: ${this.state.systemStatus}`);
        });
    }

    async checkDatabaseConnection() {
        // Simulate database check
        return new Promise(resolve => {
            setTimeout(() => {
                console.log('✅ Database connection: OK');
                resolve(true);
            }, 500);
        });
    }

    async checkAIServices() {
        // Simulate AI service check
        return new Promise(resolve => {
            setTimeout(() => {
                console.log('✅ AI Vision services: OK');
                console.log('✅ Z.AI GLM-4.6V OCR: OK');
                resolve(true);
            }, 700);
        });
    }

    async checkCCTVConnections() {
        // Simulate CCTV connection check
        return new Promise(resolve => {
            setTimeout(() => {
                console.log('✅ CCTV feeds: 8/12 online');
                resolve(true);
            }, 600);
        });
    }

    async checkGPServices() {
        // Simulate GPS service check
        return new Promise(resolve => {
            setTimeout(() => {
                console.log('✅ GPS tracking: OK');
                resolve(true);
            }, 400);
        });
    }

    loadSiteData() {
        console.log('🏗️ Loading site data...');
        
        // Simulate site data loading
        this.state.siteData = {
            name: 'TRX Tunneling Project',
            location: 'Kuala Lumpur, Malaysia',
            zones: [
                { id: 'zone_1', name: 'Tunnel Section A', riskLevel: 'high', type: 'confined_space' },
                { id: 'zone_2', name: 'Crane Operating Area', riskLevel: 'critical', type: 'lifting' },
                { id: 'zone_3', name: 'Assembly Area', riskLevel: 'medium', type: 'general' }
            ],
            workers: [
                { id: 'w001', name: 'Ahmad bin Ismail', role: 'worker', location: 'zone_1', status: 'safe' },
                { id: 'w002', name: 'Rajesh Kumar', role: 'worker', location: 'zone_2', status: 'safe' },
                { id: 's001', name: 'Mohd. Hassan', role: 'supervisor', location: 'zone_1', status: 'monitoring' }
            ],
            equipment: [
                { id: 'eq001', name: 'Tower Crane 1', status: 'operational', location: 'zone_2' },
                { id: 'eq002', name: 'Excavator 3', status: 'maintenance', location: 'zone_3' }
            ]
        };
        
        console.log('✅ Site data loaded successfully');
    }

    startRealTimeUpdates() {
        // Simulate real-time updates
        setInterval(() => {
            this.simulateRealTimeEvent();
        }, 10000); // Every 10 seconds
    }

    simulateRealTimeEvent() {
        const events = [
            { type: 'worker_location_update', workerId: 'w001', newLocation: 'zone_2' },
            { type: 'equipment_status_change', equipmentId: 'eq002', newStatus: 'operational' },
            { type: 'safety_check_complete', zoneId: 'zone_1', result: 'passed' },
            { type: 'weather_update', condition: 'partly_cloudy', temperature: 32 }
        ];

        const randomEvent = events[Math.floor(Math.random() * events.length)];
        this.processRealTimeEvent(randomEvent);
    }

    processRealTimeEvent(event) {
        console.log('📡 Real-time event:', event);
        
        switch (event.type) {
            case 'worker_location_update':
                this.updateWorkerLocation(event.workerId, event.newLocation);
                break;
            case 'equipment_status_change':
                this.updateEquipmentStatus(event.equipmentId, event.newStatus);
                break;
            case 'safety_check_complete':
                this.logSafetyCheck(event.zoneId, event.result);
                break;
            case 'weather_update':
                this.updateWeatherConditions(event.condition, event.temperature);
                break;
        }
    }

    // Safety System Methods
    checkWorkerProximity(workerLocation, dangerZones) {
        const worker = this.state.siteData.workers.find(w => w.location === workerLocation);
        const nearbyDangers = dangerZones.filter(zone => 
            this.calculateDistance(workerLocation, zone.location) < zone.radius
        );

        return {
            worker: worker,
            dangers: nearbyDangers,
            riskLevel: nearbyDangers.length > 0 ? 'high' : 'low'
        };
    }

    triggerSafetyAlert(alertType, workerId, message) {
        const alert = {
            id: this.generateId(),
            type: alertType,
            workerId: workerId,
            message: message,
            timestamp: new Date().toISOString(),
            status: 'active'
        };

        this.state.alerts.push(alert);
        console.log('🚨 SAFETY ALERT:', alert);

        // Send to appropriate interfaces
        this.distributeAlert(alert);
    }

    validatePPEWithAI(imageData) {
        // Simulate AI PPE detection
        return new Promise(resolve => {
            setTimeout(() => {
                const detection = {
                    hardHat: Math.random() > 0.2,
                    safetyVest: Math.random() > 0.1,
                    safetyBoots: Math.random() > 0.15,
                    gloves: Math.random() > 0.3,
                    harness: Math.random() > 0.25
                };

                const compliance = Object.values(detection).every(item => item);
                resolve({
                    compliant: compliance,
                    detection: detection,
                    confidence: 0.85 + Math.random() * 0.14
                });
            }, 1000);
        });
    }

    // Monitoring System Methods
    startCCTVStream() {
        console.log('📹 Starting CCTV monitoring...');
        // In real implementation, this would connect to actual CCTV feeds
    }

    analyzeFrameWithAI(frameData) {
        // Simulate AI video analysis
        return new Promise(resolve => {
            setTimeout(() => {
                const analysis = {
                    personsDetected: Math.floor(Math.random() * 5) + 1,
                    safetyViolations: Math.random() > 0.7 ? 1 : 0,
                    hazards: Math.random() > 0.8 ? 1 : 0,
                    timestamp: new Date().toISOString()
                };

                resolve(analysis);
            }, 500);
        });
    }

    trackWorkerGPS(workerId) {
        const worker = this.state.siteData.workers.find(w => w.id === workerId);
        if (worker) {
            // Simulate GPS coordinates
            return {
                workerId: workerId,
                coordinates: {
                    lat: 3.1390 + (Math.random() - 0.5) * 0.001,
                    lng: 101.6869 + (Math.random() - 0.5) * 0.001
                },
                accuracy: 5 + Math.random() * 10,
                timestamp: new Date().toISOString()
            };
        }
        return null;
    }

    // Analytics System Methods
    calculateSafetyROI(safetyData) {
        const ladRate = 50000; // RM per day
        const incidentsPrevented = safetyData.incidentsPrevented || 4;
        const totalSavings = incidentsPrevented * ladRate;
        
        const insuranceCompliance = safetyData.complianceRate || 0.92;
        const insuranceRebate = insuranceCompliance * 0.15 * 100000; // 15% of RM100k premium

        return {
            totalSavings: totalSavings,
            incidentsPrevented: incidentsPrevented,
            ladAvoided: totalSavings,
            insuranceRebate: insuranceRebate,
            complianceRate: insuranceCompliance,
            roi: ((totalSavings + insuranceRebate) / 50000) * 100 // ROI as percentage
        };
    }

    generateComplianceReport(reportType, dateRange) {
        // Simulate report generation
        return {
            reportId: this.generateId(),
            type: reportType,
            dateRange: dateRange,
            generatedAt: new Date().toISOString(),
            data: {
                totalInspections: 150,
                complianceRate: 0.92,
                violations: 12,
                resolvedViolations: 10,
                pendingViolations: 2
            }
        };
    }

    updateSiteRiskMap(incidents) {
        // Simulate risk heatmap update
        const riskData = {};
        
        this.state.siteData.zones.forEach(zone => {
            const zoneIncidents = incidents.filter(i => i.zoneId === zone.id);
            const riskScore = Math.min(zoneIncidents.length * 0.2, 1.0);
            riskData[zone.id] = {
                riskScore: riskScore,
                incidentCount: zoneIncidents.length,
                lastIncident: zoneIncidents.length > 0 ? 
                    zoneIncidents[zoneIncidents.length - 1].timestamp : null
            };
        });

        return riskData;
    }

    // Communication System Methods
    sendPriorityAlert(recipient, message, priority) {
        const alert = {
            id: this.generateId(),
            recipient: recipient,
            message: message,
            priority: priority,
            timestamp: new Date().toISOString(),
            status: 'sent'
        };

        this.state.notifications.push(alert);
        console.log(`📨 Priority alert sent to ${recipient}:`, message);
        return alert;
    }

    broadcastToGroup(message, targetGroup) {
        const recipients = this.getGroupRecipients(targetGroup);
        const results = recipients.map(recipient => 
            this.sendPriorityAlert(recipient, message, 'high')
        );

        console.log(`📢 Broadcast to ${targetGroup}: ${recipients.length} recipients`);
        return results;
    }

    logSafetyIncident(incidentData) {
        const incident = {
            id: this.generateId(),
            ...incidentData,
            loggedAt: new Date().toISOString(),
            status: 'open'
        };

        console.log('📝 Safety incident logged:', incident);
        return incident;
    }

    // Utility Methods
    generateId() {
        return 'umsic_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    calculateDistance(point1, point2) {
        // Simplified distance calculation
        return Math.abs(point1 - point2);
    }

    getGroupRecipients(targetGroup) {
        switch (targetGroup) {
            case 'all_workers':
                return this.state.siteData.workers.filter(w => w.role === 'worker').map(w => w.id);
            case 'all_supervisors':
                return this.state.siteData.workers.filter(w => w.role === 'supervisor').map(w => w.id);
            case 'all_personnel':
                return this.state.siteData.workers.map(w => w.id);
            default:
                return [];
        }
    }

    updateWorkerLocation(workerId, newLocation) {
        const worker = this.state.siteData.workers.find(w => w.id === workerId);
        if (worker) {
            const oldLocation = worker.location;
            worker.location = newLocation;
            console.log(`👷 Worker ${worker.name} moved from ${oldLocation} to ${newLocation}`);
            
            // Check for safety violations
            this.checkLocationSafety(worker);
        }
    }

    checkLocationSafety(worker) {
        const zone = this.state.siteData.zones.find(z => z.id === worker.location);
        if (zone && zone.riskLevel === 'critical') {
            this.triggerSafetyAlert('critical_zone_entry', worker.id, 
                `Warning: Entered critical zone - ${zone.name}`);
        }
    }

    updateEquipmentStatus(equipmentId, newStatus) {
        const equipment = this.state.siteData.equipment.find(e => e.id === equipmentId);
        if (equipment) {
            equipment.status = newStatus;
            console.log(`🔧 Equipment ${equipment.name} status: ${newStatus}`);
        }
    }

    logSafetyCheck(zoneId, result) {
        console.log(`✅ Safety check for ${zoneId}: ${result}`);
    }

    updateWeatherConditions(condition, temperature) {
        console.log(`🌤️ Weather update: ${condition}, ${temperature}°C`);
        
        // Trigger weather-related safety alerts if needed
        if (condition === 'storm' || temperature > 35) {
            this.broadcastToGroup('Weather alert: High temperature/storm detected. Take necessary precautions.', 'all_personnel');
        }
    }

    pauseBackgroundProcesses() {
        console.log('⏸️ Pausing background processes...');
    }

    resumeBackgroundProcesses() {
        console.log('▶️ Resuming background processes...');
    }

    triggerEmergencyProtocol() {
        console.log('🚨 EMERGENCY PROTOCOL ACTIVATED!');
        this.broadcastToGroup('EMERGENCY: All personnel proceed to designated assembly points immediately.', 'all_personnel');
    }

    distributeAlert(alert) {
        // In a real implementation, this would send alerts to the appropriate interfaces
        console.log(`📤 Distributing alert ${alert.id} to relevant interfaces`);
    }
}

// Initialize the UMSIC System when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.umsicSystem = new UMSICSystem();
    
    // Make system available globally for other modules
    console.log('🛡️ UMSIC Invisible Guardian System Ready');
    console.log('💡 Press Ctrl+Shift+E to trigger emergency protocol');
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UMSICSystem;
}