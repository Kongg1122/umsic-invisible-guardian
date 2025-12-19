// UMSIC Invisible Guardian - Manager Interface JavaScript
// Financial Fortress - ROI Tracking, Digital Twin & NCR Management

class FinancialFortress {
    constructor() {
        this.managerData = {
            id: 'M001',
            name: 'Project Manager',
            role: 'manager',
            company: 'Gamuda Engineering',
            project: 'TRX_TUNNEL_001',
            permissions: ['view_analytics', 'approve_ncr', 'export_reports', 'manage_roi']
        };

        this.financialData = {
            ladRate: 50000, // RM per day
            incidentsPrevented: 4,
            insurancePremium: 100000,
            complianceRate: 0.92,
            systemInvestment: 50000,
            currentSavings: 140000,
            insuranceRebate: 15000,
            productivityGain: 20000,
            legalCostAvoidance: 10000
        };

        this.ncrData = [
            {
                id: 'ncr001',
                title: 'Falling Objects Hazard - Level 20',
                description: 'Worker detected without proper fall protection equipment at leading edge.',
                priority: 'critical',
                date: '2024-12-18',
                clause: 'OSHA 1994 Section 15(1) - Fall Protection',
                evidence: ['photo1.jpg', 'photo2.jpg', 'photo3.jpg'],
                status: 'pending',
                zone: '3a',
                estimatedCost: 75000
            },
            {
                id: 'ncr002',
                title: 'Improper Scaffolding - Zone 2B',
                description: 'Scaffolding not properly secured and missing guardrails.',
                priority: 'high',
                date: '2024-12-18',
                clause: 'OSHA 1994 Section 38(2) - Scaffolding Safety',
                evidence: ['photo1.jpg', 'photo2.jpg'],
                status: 'pending',
                zone: '2b',
                estimatedCost: 25000
            },
            {
                id: 'ncr003',
                title: 'Housekeeping Violation - Zone 1A',
                description: 'Debris and materials not properly stored, creating trip hazards.',
                priority: 'medium',
                date: '2024-12-17',
                clause: 'OSHA 1994 Section 15(2) - Workplace Housekeeping',
                evidence: ['photo1.jpg'],
                status: 'authorized',
                zone: '1a',
                estimatedCost: 5000
            }
        ];

        this.riskData = {
            '3a': { level: 'high', incidents: 3, riskScore: 0.85 },
            '3b': { level: 'medium', incidents: 1, riskScore: 0.60 },
            '3c': { level: 'low', incidents: 0, riskScore: 0.25 },
            '2a': { level: 'medium', incidents: 2, riskScore: 0.55 },
            '2b': { level: 'high', incidents: 4, riskScore: 0.90 },
            '2c': { level: 'low', incidents: 0, riskScore: 0.20 },
            '1a': { level: 'low', incidents: 1, riskScore: 0.30 },
            '1b': { level: 'medium', incidents: 1, riskScore: 0.50 },
            '1c': { level: 'high', incidents: 2, riskScore: 0.75 }
        };

        this.charts = {};
        this.currentNCR = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.calculateROI();
        this.initializeCharts();
        this.updateFinancialDisplay();
        this.initializeDigitalTwin();
        this.loadNCRs();
        this.startRealTimeUpdates();
        
        console.log('💰 Financial Fortress initialized for manager:', this.managerData.name);
    }

    setupEventListeners() {
        // Menu toggle
        document.getElementById('menuBtn').addEventListener('click', () => {
            this.toggleMenu();
        });

        document.getElementById('closeMenu').addEventListener('click', () => {
            this.toggleMenu();
        });

        // Export button
        document.getElementById('exportBtn').addEventListener('click', () => {
            this.exportReport();
        });

        // Date range selector
        document.getElementById('dateRange').addEventListener('change', (e) => {
            this.updateDateRange(e.target.value);
        });

        // Digital twin controls
        document.getElementById('rotate3dBtn').addEventListener('click', () => {
            this.toggle3DRotation();
        });

        document.getElementById('heatmapLayer').addEventListener('change', (e) => {
            this.updateHeatmapLayer(e.target.value);
        });

        // Zone clicks
        document.querySelectorAll('.zone').forEach(zone => {
            zone.addEventListener('click', (e) => {
                const zoneId = e.currentTarget.dataset.zone;
                this.showZoneDetails(zoneId);
            });
        });

        // Analytics refresh
        document.getElementById('refreshAnalyticsBtn').addEventListener('click', () => {
            this.refreshAnalytics();
        });

        // Modal controls
        document.getElementById('closeNcrModal').addEventListener('click', () => {
            this.closeNCRModal();
        });

        // NCR action buttons
        document.getElementById('authorizeNcrBtn').addEventListener('click', () => {
            this.authorizeCurrentNCR();
        });

        document.getElementById('rejectNcrBtn').addEventListener('click', () => {
            this.rejectCurrentNCR();
        });

        document.getElementById('requestMoreInfoBtn').addEventListener('click', () => {
            this.requestMoreInfo();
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

    calculateROI() {
        const { ladRate, incidentsPrevented, insurancePremium, complianceRate, systemInvestment } = this.financialData;
        
        // Calculate LAD avoidance
        const ladAvoided = incidentsPrevented * ladRate;
        
        // Calculate insurance rebate (15% of premium for >90% compliance)
        const insuranceRebate = complianceRate > 0.9 ? insurancePremium * 0.15 : insurancePremium * 0.05;
        
        // Total savings
        const totalSavings = ladAvoided + insuranceRebate + this.financialData.productivityGain + this.financialData.legalCostAvoidance;
        
        // ROI percentage
        const roi = ((totalSavings - systemInvestment) / systemInvestment) * 100;
        
        // Update financial data
        this.financialData.ladAvoided = ladAvoided;
        this.financialData.insuranceRebate = insuranceRebate;
        this.financialData.totalSavings = totalSavings;
        this.financialData.roi = roi;
        
        console.log('💰 ROI Calculation:', {
            ladAvoided,
            insuranceRebate,
            totalSavings,
            roi: roi.toFixed(1) + '%'
        });
    }

    updateFinancialDisplay() {
        // Update ROI ticker
        const totalSavingsElement = document.getElementById('totalSavings');
        if (totalSavingsElement) {
            totalSavingsElement.textContent = `RM ${this.financialData.totalSavings.toLocaleString()}`;
        }

        // Update metric cards
        document.getElementById('ladAvoided').textContent = `RM ${this.financialData.ladAvoided.toLocaleString()}`;
        document.getElementById('insuranceRebate').textContent = `RM ${this.financialData.insuranceRebate.toLocaleString()}`;
        document.getElementById('roiValue').textContent = `${this.financialData.roi.toFixed(0)}%`;
        document.getElementById('incidentCount').textContent = this.ncrData.filter(ncr => ncr.status === 'pending').length;
    }

    initializeCharts() {
        this.initializeComplianceTrendChart();
        this.initializeIncidentChart();
    }

    initializeComplianceTrendChart() {
        const ctx = document.getElementById('complianceCanvas');
        if (!ctx) return;

        this.charts.compliance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Compliance Rate',
                    data: [85, 88, 87, 90, 91, 92],
                    borderColor: '#28A745',
                    backgroundColor: 'rgba(40, 167, 69, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 80,
                        max: 100,
                        ticks: {
                            color: '#999',
                            callback: function(value) {
                                return value + '%';
                            }
                        },
                        grid: {
                            color: '#444'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#999'
                        },
                        grid: {
                            color: '#444'
                        }
                    }
                }
            }
        });
    }

    initializeIncidentChart() {
        const ctx = document.getElementById('incidentCanvas');
        if (!ctx) return;

        this.charts.incidents = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Critical', 'High', 'Medium', 'Low'],
                datasets: [{
                    data: [2, 3, 5, 8],
                    backgroundColor: [
                        '#DC3545',
                        '#FFC107',
                        '#17A2B8',
                        '#28A745'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#999'
                        }
                    }
                }
            }
        });
    }

    initializeDigitalTwin() {
        console.log('🏗️ Initializing Digital Twin...');
        
        // Add hover effects to zones
        document.querySelectorAll('.zone').forEach(zone => {
            zone.addEventListener('mouseenter', (e) => {
                const zoneId = e.currentTarget.dataset.zone;
                this.highlightZone(zoneId);
            });
            
            zone.addEventListener('mouseleave', (e) => {
                const zoneId = e.currentTarget.dataset.zone;
                this.unhighlightZone(zoneId);
            });
        });
    }

    highlightZone(zoneId) {
        const zone = document.querySelector(`[data-zone="${zoneId}"]`);
        if (zone) {
            zone.style.transform = 'scale(1.1)';
            zone.style.zIndex = '10';
            zone.style.boxShadow = '0 0 20px rgba(0, 51, 160, 0.5)';
        }
    }

    unhighlightZone(zoneId) {
        const zone = document.querySelector(`[data-zone="${zoneId}"]`);
        if (zone) {
            zone.style.transform = '';
            zone.style.zIndex = '';
            zone.style.boxShadow = '';
        }
    }

    showZoneDetails(zoneId) {
        const zoneData = this.riskData[zoneId];
        if (!zoneData) return;

        const details = `
            Zone Details - ${zoneId.toUpperCase()}
            ─────────────────────────
            Risk Level: ${zoneData.level.toUpperCase()}
            Risk Score: ${(zoneData.riskScore * 100).toFixed(0)}%
            Incidents: ${zoneData.incidents}
            Estimated Cost Impact: RM ${(zoneData.riskScore * 100000).toLocaleString()}
            
            Recent Incidents:
            ${this.getZoneIncidents(zoneId).join('\n')}
        `;
        
        alert(details);
    }

    getZoneIncidents(zoneId) {
        const zoneIncidents = this.ncrData.filter(ncr => ncr.zone === zoneId);
        return zoneIncidents.map(ncr => `- ${ncr.title} (${ncr.priority})`);
    }

    toggle3DRotation() {
        const building = document.querySelector('.twin-building');
        const rotateBtn = document.getElementById('rotate3dBtn');
        
        if (building.classList.contains('rotating')) {
            building.classList.remove('rotating');
            rotateBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Rotate';
        } else {
            building.classList.add('rotating');
            rotateBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
        }
    }

    updateHeatmapLayer(layer) {
        console.log('🗺️ Updating heatmap layer:', layer);
        
        // Update zone colors based on selected layer
        document.querySelectorAll('.zone').forEach(zone => {
            const zoneId = zone.dataset.zone;
            const zoneData = this.riskData[zoneId];
            
            // Remove existing risk classes
            zone.classList.remove('zone-high-risk', 'zone-medium-risk', 'zone-low-risk');
            
            // Apply new classes based on layer
            if (layer === 'risk') {
                const riskLevel = zoneData.riskScore;
                if (riskLevel > 0.7) {
                    zone.classList.add('zone-high-risk');
                } else if (riskLevel > 0.4) {
                    zone.classList.add('zone-medium-risk');
                } else {
                    zone.classList.add('zone-low-risk');
                }
            } else if (layer === 'incidents') {
                const incidentCount = zoneData.incidents;
                if (incidentCount >= 3) {
                    zone.classList.add('zone-high-risk');
                } else if (incidentCount >= 1) {
                    zone.classList.add('zone-medium-risk');
                } else {
                    zone.classList.add('zone-low-risk');
                }
            } else if (layer === 'compliance') {
                // Simulate compliance data
                const compliance = 0.8 + Math.random() * 0.2;
                if (compliance < 0.85) {
                    zone.classList.add('zone-high-risk');
                } else if (compliance < 0.95) {
                    zone.classList.add('zone-medium-risk');
                } else {
                    zone.classList.add('zone-low-risk');
                }
            }
        });
    }

    loadNCRs() {
        this.updateNCRDisplay();
        this.updateNCRStats();
    }

    updateNCRDisplay() {
        const ncrInbox = document.querySelector('.ncr-inbox');
        if (!ncrInbox) return;

        ncrInbox.innerHTML = this.ncrData.map(ncr => `
            <div class="ncr-item ${ncr.priority}" data-ncr="${ncr.id}">
                <div class="ncr-header">
                    <div class="ncr-id">${ncr.id.toUpperCase()}</div>
                    <div class="ncr-priority ${ncr.priority}">${ncr.priority}</div>
                    <div class="ncr-date">${ncr.date}</div>
                </div>
                <div class="ncr-content">
                    <h4>${ncr.title}</h4>
                    <p>${ncr.description}</p>
                    <div class="ncr-evidence">
                        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='60' viewBox='0 0 80 60'%3E%3Crect width='80' height='60' fill='%23333'/%3E%3Ctext x='40' y='35' text-anchor='middle' fill='%23666' font-size='10'%3EEvidence%3C/text%3E%3C/svg%3E" alt="Evidence">
                        <span class="evidence-count">${ncr.evidence.length} photos</span>
                    </div>
                    <div class="ncr-violation">
                        <strong>OSHA 1994 Clause:</strong> ${ncr.clause}
                    </div>
                </div>
                <div class="ncr-actions">
                    ${ncr.status === 'pending' ? `
                        <button class="btn btn-sm btn-primary" onclick="financialFortress.authorizeNCR('${ncr.id}')">
                            <i class="fas fa-check"></i> Authorize
                        </button>
                    ` : `
                        <button class="btn btn-sm btn-success" disabled>
                            <i class="fas fa-check"></i> Authorized
                        </button>
                    `}
                    <button class="btn btn-sm btn-secondary" onclick="financialFortress.reviewNCR('${ncr.id}')">
                        <i class="fas fa-eye"></i> Review
                    </button>
                </div>
            </div>
        `).join('');
    }

    updateNCRStats() {
        const ncrCount = document.getElementById('ncrCount');
        const avgResolution = document.getElementById('avgResolution');
        
        if (ncrCount) {
            const pendingNCRs = this.ncrData.filter(ncr => ncr.status === 'pending').length;
            ncrCount.textContent = `${pendingNCRs} NCRs`;
        }
        
        if (avgResolution) {
            avgResolution.textContent = '2.3 days avg';
        }
    }

    authorizeNCR(ncrId) {
        const ncr = this.ncrData.find(n => n.id === ncrId);
        if (!ncr) return;

        this.currentNCR = ncr;
        this.showNCRModal();
    }

    reviewNCR(ncrId) {
        const ncr = this.ncrData.find(n => n.id === ncrId);
        if (!ncr) return;

        this.currentNCR = ncr;
        this.showNCRModal();
    }

    showNCRModal() {
        if (!this.currentNCR) return;

        const modal = document.getElementById('ncrModal');
        const ncrDetails = document.getElementById('ncrDetails');
        
        ncrDetails.innerHTML = `
            <div class="ncr-detail-header">
                <h4>${this.currentNCR.id.toUpperCase()} - ${this.currentNCR.title}</h4>
                <span class="priority-badge ${this.currentNCR.priority}">${this.currentNCR.priority.toUpperCase()}</span>
            </div>
            
            <div class="ncr-detail-content">
                <p><strong>Description:</strong> ${this.currentNCR.description}</p>
                <p><strong>Date:</strong> ${this.currentNCR.date}</p>
                <p><strong>Zone:</strong> ${this.currentNCR.zone.toUpperCase()}</p>
                <p><strong>OSHA Clause:</strong> ${this.currentNCR.clause}</p>
                <p><strong>Estimated Cost Impact:</strong> RM ${this.currentNCR.estimatedCost.toLocaleString()}</p>
                
                <div class="evidence-gallery">
                    <h5>Evidence (${this.currentNCR.evidence.length} files)</h5>
                    <div class="evidence-thumbnails">
                        ${this.currentNCR.evidence.map((evidence, index) => `
                            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='75' viewBox='0 0 100 75'%3E%3Crect width='100' height='75' fill='%23333'/%3E%3Ctext x='50' y='40' text-anchor='middle' fill='%23666' font-size='12'%3EPhoto ${index + 1}%3C/text%3E%3C/svg%3E" alt="Evidence ${index + 1}">
                        `).join('')}
                    </div>
                </div>
                
                <div class="recommendation">
                    <h5>AI Recommendation:</h5>
                    <p>${this.generateAIRecommendation(this.currentNCR)}</p>
                </div>
            </div>
        `;
        
        modal.classList.add('active');
    }

    generateAIRecommendation(ncr) {
        if (ncr.priority === 'critical') {
            return 'IMMEDIATE ACTION REQUIRED: Stop work in affected area. Implement corrective measures within 24 hours. Conduct full safety briefing with all personnel.';
        } else if (ncr.priority === 'high') {
            return 'HIGH PRIORITY: Implement corrective measures within 48 hours. Assign responsible party and follow-up required. Document all actions taken.';
        } else {
            return 'STANDARD PROCEDURE: Address within normal work week. Update safety procedures if recurring issue.';
        }
    }

    closeNCRModal() {
        const modal = document.getElementById('ncrModal');
        modal.classList.remove('active');
        this.currentNCR = null;
    }

    authorizeCurrentNCR() {
        if (!this.currentNCR) return;

        this.currentNCR.status = 'authorized';
        this.currentNCR.authorizedDate = new Date().toISOString();
        
        // Update ROI based on prevented cost
        this.financialData.incidentsPrevented++;
        this.calculateROI();
        this.updateFinancialDisplay();
        
        this.updateNCRDisplay();
        this.closeNCRModal();
        
        console.log('✅ NCR Authorized:', this.currentNCR.id);
        this.showNotification('NCR Authorized', `${this.currentNCR.id} has been authorized and submitted to subcontractor.`, 'success');
    }

    rejectCurrentNCR() {
        if (!this.currentNCR) return;

        const reason = prompt('Please provide reason for rejection:');
        if (reason) {
            this.currentNCR.status = 'rejected';
            this.currentNCR.rejectionReason = reason;
            this.currentNCR.rejectionDate = new Date().toISOString();
            
            this.updateNCRDisplay();
            this.closeNCRModal();
            
            console.log('❌ NCR Rejected:', this.currentNCR.id);
            this.showNotification('NCR Rejected', `${this.currentNCR.id} has been rejected. Reason: ${reason}`, 'error');
        }
    }

    requestMoreInfo() {
        if (!this.currentNCR) return;

        const infoRequest = prompt('Specify additional information required:');
        if (infoRequest) {
            this.currentNCR.status = 'info_requested';
            this.currentNCR.infoRequest = infoRequest;
            this.currentNCR.infoRequestDate = new Date().toISOString();
            
            this.updateNCRDisplay();
            this.closeNCRModal();
            
            console.log('ℹ️ Additional Information Requested:', this.currentNCR.id);
            this.showNotification('Information Requested', `Additional information requested for ${this.currentNCR.id}.`, 'info');
        }
    }

    exportReport() {
        console.log('📊 Generating comprehensive report...');
        
        // Simulate report generation
        const reportData = {
            generatedAt: new Date().toISOString(),
            project: this.managerData.project,
            period: document.getElementById('dateRange').value,
            financialData: this.financialData,
            ncrSummary: {
                total: this.ncrData.length,
                pending: this.ncrData.filter(ncr => ncr.status === 'pending').length,
                authorized: this.ncrData.filter(ncr => ncr.status === 'authorized').length,
                rejected: this.ncrData.filter(ncr => ncr.status === 'rejected').length
            },
            riskSummary: this.riskData
        };
        
        // In a real implementation, this would generate and download a PDF/Excel file
        const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `umsic-report-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.showNotification('Report Exported', 'Comprehensive report has been downloaded successfully.', 'success');
    }

    updateDateRange(range) {
        console.log('📅 Updating date range to:', range);
        
        // Simulate data update based on date range
        this.refreshAnalytics();
    }

    refreshAnalytics() {
        console.log('🔄 Refreshing analytics...');
        
        // Update charts with new data
        this.updateChartData();
        
        // Recalculate ROI
        this.calculateROI();
        this.updateFinancialDisplay();
        
        this.showNotification('Analytics Refreshed', 'All analytics have been updated with the latest data.', 'info');
    }

    updateChartData() {
        // Simulate data updates
        if (this.charts.compliance) {
            const newData = this.charts.compliance.data.datasets[0].data.map(val => 
                Math.min(100, val + (Math.random() - 0.5) * 2)
            );
            this.charts.compliance.data.datasets[0].data = newData;
            this.charts.compliance.update();
        }
        
        if (this.charts.incidents) {
            const newData = this.charts.incidents.data.datasets[0].data.map(val => 
                Math.max(0, val + Math.floor((Math.random() - 0.5) * 2))
            );
            this.charts.incidents.data.datasets[0].data = newData;
            this.charts.incidents.update();
        }
    }

    startRealTimeUpdates() {
        // Update ROI ticker every 30 seconds
        setInterval(() => {
            this.simulateROIUpdate();
        }, 30000);

        // Update risk data every 60 seconds
        setInterval(() => {
            this.simulateRiskUpdate();
        }, 60000);
    }

    simulateROIUpdate() {
        // Simulate small changes in savings
        const change = (Math.random() - 0.5) * 5000;
        this.financialData.totalSavings = Math.max(0, this.financialData.totalSavings + change);
        this.updateFinancialDisplay();
    }

    simulateRiskUpdate() {
        // Simulate risk level changes
        Object.keys(this.riskData).forEach(zoneId => {
            if (Math.random() > 0.8) {
                const zone = this.riskData[zoneId];
                zone.riskScore = Math.max(0, Math.min(1, zone.riskScore + (Math.random() - 0.5) * 0.1));
                
                // Update zone visual
                this.updateZoneVisual(zoneId);
            }
        });
    }

    updateZoneVisual(zoneId) {
        const zone = document.querySelector(`[data-zone="${zoneId}"]`);
        const zoneData = this.riskData[zoneId];
        
        if (!zone) return;
        
        // Remove existing classes
        zone.classList.remove('zone-high-risk', 'zone-medium-risk', 'zone-low-risk');
        
        // Add new class based on risk score
        if (zoneData.riskScore > 0.7) {
            zone.classList.add('zone-high-risk');
        } else if (zoneData.riskScore > 0.4) {
            zone.classList.add('zone-medium-risk');
        } else {
            zone.classList.add('zone-low-risk');
        }
    }

    toggleMenu() {
        const menu = document.getElementById('sideMenu');
        menu.classList.toggle('active');
    }

    showNotification(title, message, type) {
        // Create a simple notification (in real app, this would be a proper toast)
        console.log(`[${type.toUpperCase()}] ${title}: ${message}`);
        
        // You could implement a proper toast notification here
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <strong>${title}</strong>
            <p>${message}</p>
        `;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'var(--status-green)' : type === 'error' ? 'var(--status-red)' : 'var(--status-blue)'};
            color: white;
            padding: 15px;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            max-width: 300px;
            animation: slideInRight 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }
}

// Global functions for onclick handlers
function authorizeNCR(ncrId) {
    if (window.financialFortress) {
        window.financialFortress.authorizeNCR(ncrId);
    }
}

function reviewNCR(ncrId) {
    if (window.financialFortress) {
        window.financialFortress.reviewNCR(ncrId);
    }
}

// Initialize Financial Fortress when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.financialFortress = new FinancialFortress();
    
    console.log('💰 Financial Fortress ready for financial oversight');
});