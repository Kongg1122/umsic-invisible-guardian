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
            language: 'ms',
            motherTongue: 'ms',
            isRegistered: false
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
        this.loadWorkerLanguagePreference();
        this.setupEventListeners();
        this.generateQRCode();
        this.startMonitoring();
        this.updateTime();
        this.loadWorkerProfile();
        this.initializeProximityMonitoring();
        this.setupHapticFeedback();
        this.checkWorkerRegistration();
        
        console.log('🛡️ Guardian Hub initialized for worker:', this.workerData.name);
        console.log('🌏 Worker language preference:', this.workerData.motherTongue);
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

        // Active Guardian Danger Alert Demo
        document.getElementById('simulateDangerBtn').addEventListener('click', () => {
            this.triggerDangerAlertDemo();
        });

        document.getElementById('iAmSafeBtn').addEventListener('click', () => {
            this.dismissDangerAlert();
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
            const alertMessage = this.getAlertMessage('danger');
            this.triggerProximityAlert('danger', 'CRANE ZONE', alertMessage);
        } else if (distanceToCaution < cautionZone.radius) {
            const alertMessage = this.getAlertMessage('caution');
            this.triggerProximityAlert('caution', 'CAUTION AREA', alertMessage);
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
        // Voice alert is now played in playAlertSound method with proper language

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
        
        // Get alert message in worker's mother tongue
        const alertMessage = this.getAlertMessage(level);
        this.speakAlert(alertMessage);
    }

    getAlertMessage(level) {
        const messages = {
            danger: {
                en: 'Danger! Exit the crane area immediately!',
                ms: 'Bahaya! Keluar dari kawasan kren segera!',
                id: 'Bahaya! Segera keluar dari area crane!',
                bn: 'বিপদ! অবিলম্বে ক্রেন এলাকা ত্যাগ করুন!',
                hi: 'खतरा! तुरंत क्रेन क्षेत्र से बाहर निकलें!',
                ur: 'خطر! فورا کرین کے علاقے سے باہر نکلیں!',
                tl: 'Peligro! Lumabas agad sa lugar ng crane!',
                my: 'ဘေးအန္တရာယ်! ခရိန်းဧရိယာမှ ချက်ချင်းထွက်ပါ!',
                th: 'อันตราย! ออกจากพื้นที่เครนทันที!',
                vi: 'Nguy hiểm! Ngay lập tức rời khỏi khu vực cần cẩu!',
                km: 'គ្រោះថ្នាក់! ចេញពីតំបន់គ្រឿងកិនភ្លើងភ្លាមៗ!',
                ne: 'खतरा! तुरुन्त क्रेन क्षेत्रबाट बाहिर निस्कनुहोस्!',
                ta: 'ஆபத்து! உடனடியாக கிரேன் பகுதியை விட்டு வெளியேறுங்கள்!',
                zh: '危险！立即离开起重机区域！'
            },
            caution: {
                en: 'Warning! You are entering a caution zone. Wear proper PPE.',
                ms: 'Amaran! Anda memasuki kawasan berhati-hati. Pakai PPE yang betul.',
                id: 'Peringatan! Anda memasuki area peringatan. Gunakan PPE yang tepat.',
                bn: 'সতর্কতা! আপনি একটি সতর্কতা অঞ্চলে প্রবেশ করছেন। সঠিক PPE পরিধান করুন।',
                hi: 'चेतावनी! आप एक सावधानी क्षेत्र में प्रवेश कर रहे हैं। उचित PPE पहनें।',
                ur: 'انتباہ! آپ احتیاطی علاقے میں داخل ہو رہے ہیں۔ مناسب PPE پہنیں۔',
                tl: 'Babala! Papasok ka sa zone ng pag-iingat. Suot ang tamang PPE.',
                my: 'သတိပေးချက်! သင်သည် သတိပေးဇုန်သို့ ဝင်ရောက်နေပါသည်။ သင့်တော်သော PPE ကို ဝတ်ပါ။',
                th: 'คำเตือน! คุณกำลังเข้าสู่เขตความระมัดระวัง สวมใส่ PPE ที่เหมาะสม',
                vi: 'Cảnh báo! Bạn đang vào khu vực cảnh báo. Hãy đeo PPE phù hợp.',
                km: 'ព្រមាន! អ្នកកំពុងចូលទៅក្នុងតំបន់ប្រុងប្រយ័ត្ន។ ពាក់ PPE ដែលត្រឹមត្រូវ។',
                ne: 'चेतावनी! तपाईं सावधानी क्षेत्रमा प्रवेश गर्दै हुनुहुन्छ। उचित PPE लगाउनुहोस्।',
                ta: 'எச்சரிக்கை! நீங்கள் ஒரு எச்சரிக்கை மண்டலத்திற்குள் நுழைகிறீர்கள். சரியான PPE அணியவும்.',
                zh: '警告！您正在进入警戒区域。请穿戴适当的个人防护装备。'
            },
            ppe_violation: {
                en: 'PPE violation detected! Please wear your safety equipment.',
                ms: 'Pelanggaran PPE dikesan! Sila pakai peralatan keselamatan anda.',
                id: 'Pelanggaran PPE terdeteksi! Silakan gunakan peralatan keselamatan Anda.',
                bn: 'PPE লঙ্ঘন সনাক্ত হয়েছে! অনুগ্রহ করে আপনার সুরক্ষা সরঞ্জাম পরিধান করুন।',
                hi: 'PPE उल्लंघन का पता चला! कृपया अपनी सुरक्षा उपकरण पहनें।',
                ur: 'PPE کی خلاف ورزی کا پتہ چلا! براہ کرم اپنی حفاظتی سامان پہنیں۔',
                tl: 'Nadetect na paglabag sa PPE! Mangyaring suot ang iyong safety equipment.',
                my: 'PPE ဉွားမှုကို တွေ့ရှိပါသည်။ သင့်လုံခြုံရေးပစ္စည်းများကို ဝတ်ပါ။',
                th: 'ตรวจพบการละเมิด PPE! กรุณาสวมใส่อุปกรณ์ความปลอดภัยของคุณ',
                vi: 'Phát hiện vi phạm PPE! Vui lòng đeo thiết bị an toàn của bạn.',
                km: 'ការបំពាន PPE ត្រូវបានរកឃើញ! សូមពាក់ឧបករណ៍សុវត្ថិភាពរបស់អ្នក។',
                ne: 'PPE उल्लंघन पत्ता लाग्यो! कृपया आफ्नो सुरक्षा उपकरण लगाउनुहोस्।',
                ta: 'PPE மீறல் கண்டறியப்பட்டது! தயவுசெய்து உங்கள் பாதுகாப்பு உபகரணங்களை அணியவும்.',
                zh: '检测到个人防护装备违规！请穿戴您的安全设备。'
            },
            emergency: {
                en: 'Emergency! All personnel proceed to assembly point immediately!',
                ms: 'Kecemasan! Semua kakitangan pergi ke titik perhimpunan dengan segera!',
                id: 'Darurat! Semua personel segera menuju ke titik kumpul!',
                bn: 'জরুরি অবস্থা! সমস্ত কর্মী অবিলম্বে সমাবেশ স্থলে যান!',
                hi: 'आपातकाल! सभी कर्मचारी तुरंत सभा स्थल पर जाएं!',
                ur: 'ہنگامی! تمام عملہ فوراً اجتماع کی جگہ جائیں!',
                tl: 'Emergency! Lahat ng personnel, pumunta sa assembly point agad!',
                my: 'အရေးပေါ်! ဝန်ထမ်းအားလုံး ချက်ချင်း စုစည်းရာဇုန်သို့ သွားပါ!',
                th: 'ฉุกเฉิน! บุคลากรทั้งหมดให้ไปยังจุดรวมพลทันที!',
                vi: 'Khẩn cấp! Tất cả nhân viên ngay lập tức đến điểm tập kết!',
                km: 'អាសន្ន! បុគ្គលិកទាំងអស់ត្រូវទៅកន្លែងប្រជុំភ្លាមៗ!',
                ne: 'आपतकाल! सबै कर्मचारी तुरुन्त सभा स्थलमा जानुहोस्!',
                ta: 'அவசரநிலை! அனைத்து ஊழியர்களும் உடனடியாக கூட்ட புள்ளிக்குச் செல்லுங்கள்!',
                zh: '紧急情况！所有人员立即前往集合点！'
            }
        };

        const levelMessages = messages[level] || messages.danger;
        return levelMessages[this.workerData.motherTongue] || levelMessages['en'];
    }

    speakAlert(message) {
        if ('speechSynthesis' in window) {
            // Cancel any ongoing speech
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(message);
            
            // Extended language mapping for all supported languages
            const langMap = {
                en: 'en-US',
                ms: 'ms-MY',
                id: 'id-ID',
                bn: 'bn-IN',
                hi: 'hi-IN',
                ur: 'ur-PK',
                tl: 'tl-PH',
                my: 'my-MM',
                th: 'th-TH',
                vi: 'vi-VN',
                km: 'km-KH',
                ne: 'ne-NP',
                ta: 'ta-IN',
                zh: 'zh-CN'
            };
            
            utterance.lang = langMap[this.workerData.motherTongue] || 'ms-MY';
            utterance.rate = 1.2;
            utterance.pitch = 1.5;
            utterance.volume = 1.0;
            
            // Add event listeners for better control
            utterance.onstart = () => {
                console.log(`🔊 Speaking alert in ${this.workerData.motherTongue} (${langMap[this.workerData.motherTongue]}):`, message);
            };
            
            utterance.onerror = (event) => {
                console.error('❌ Speech synthesis error:', event);
            };
            
            utterance.onend = () => {
                console.log('✅ Alert speech completed');
            };
            
            speechSynthesis.speak(utterance);
        } else {
            console.warn('⚠️ Speech synthesis not supported in this browser');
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
            en: {
                hardHat: 'Hard hat required',
                safetyVest: 'Safety vest required',
                safetyBoots: 'Safety boots required',
                gloves: 'Gloves required',
                harness: 'Harness required in this area'
            },
            ms: {
                hardHat: 'Topi keselamatan diperlukan',
                safetyVest: 'Vest keselamatan diperlukan',
                safetyBoots: 'But keselamatan diperlukan',
                gloves: 'Sarung tangan diperlukan',
                harness: 'Harness diperlukan di kawasan ini'
            },
            zh: {
                hardHat: '需要安全帽',
                safetyVest: '需要安全背心',
                safetyBoots: '需要安全靴',
                gloves: '需要手套',
                harness: '此区域需要安全带'
            },
            ta: {
                hardHat: 'பாதுகாப்பு தொப்பி தேவை',
                safetyVest: 'பாதுகாப்பு சட்டை தேவை',
                safetyBoots: 'பாதுகாப்பு காலணி தேவை',
                gloves: 'கையுறைகள் தேவை',
                harness: 'இந்த பகுதியில் ஹார்னஸ் தேவை'
            },
            bn: {
                hardHat: 'হার্ড হ্যাট প্রয়োজন',
                safetyVest: 'নিরাপত্তা ভেস্ট প্রয়োজন',
                safetyBoots: 'নিরাপত্তা বুট প্রয়োজন',
                gloves: 'গ্লাভস প্রয়োজন',
                harness: 'এই এলাকায় হারনেস প্রয়োজন'
            }
        };

        const lang = this.workerData.motherTongue;
        const messages = violationMessages[lang] || violationMessages['en'];
        const message = violations.map(v => messages[v]).join(', ');
        
        const alert = {
            id: Date.now(),
            type: 'ppe',
            level: 'caution',
            message: `PPE Violation: ${message}`,
            timestamp: new Date().toISOString()
        };

        this.alerts.push(alert);
        this.showAlert(alert);
        
        // Also speak the PPE violation alert
        this.speakAlert(this.getAlertMessage('ppe_violation'));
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

    loadWorkerLanguagePreference() {
        // Load language preference from localStorage (set during registration)
        const storedLanguage = localStorage.getItem('umsic_worker_language');
        if (storedLanguage) {
            try {
                const languageData = JSON.parse(storedLanguage);
                this.workerData.motherTongue = languageData.motherTongue || 'ms';
                this.workerData.language = languageData.language || 'ms';
                console.log('🌏 Loaded worker language preference:', this.workerData.motherTongue);
            } catch (error) {
                console.error('Error loading language preference:', error);
                // Fallback to default
                this.workerData.motherTongue = 'ms';
                this.workerData.language = 'ms';
            }
        }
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
        
        // Speak emergency alert in worker's language
        this.speakAlert(this.getAlertMessage('emergency'));
        
        // Show emergency confirmation
        const emergencyMessages = {
            en: 'EMERGENCY ALERT SENT! All supervisors and emergency services have been notified.',
            ms: 'AMARAN KECEMASAN DIHANTAR! Semua penyelia dan perkhidmatan kecemasan telah dimaklumkan.',
            zh: '紧急警报已发送！所有主管和紧急服务部门已收到通知。',
            ta: 'அவசர எச்சரிக்கை அனுப்பப்பட்டது! அனைத்து மேற்பார்வையாளர்கள் மற்றும் அவசர சேவைகளுக்கும் தெரிவிக்கப்பட்டுள்ளது.',
            bn: 'জরুরি সতর্কতা পাঠানো হয়েছে! সমস্ত সুপারভাইজার এবং জরুরি পরিষেবাগুলিকে অবহিত করা হয়েছে।'
        };
        
        const message = emergencyMessages[this.workerData.motherTongue] || emergencyMessages['en'];
        alert(message);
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

    checkWorkerRegistration() {
        // Check if worker is already registered from gateway
        const storedWorker = localStorage.getItem('umsic_worker_language');
        if (storedWorker) {
            try {
                const workerData = JSON.parse(storedWorker);
                this.workerData.motherTongue = workerData.motherTongue || 'ms';
                this.workerData.language = workerData.language || 'ms';
                this.workerData.name = workerData.passportData?.name || this.workerData.name;
                this.workerData.passportNo = workerData.passportData?.passportNo;
                this.workerData.nationality = workerData.passportData?.nationality;
                this.workerData.isRegistered = true;
                
                console.log('✅ Worker registration loaded from gateway:', this.workerData.name);
                console.log('🌏 Worker language set to:', this.workerData.motherTongue);
                
                // Update worker info display
                const workerNameElement = document.querySelector('.worker-name');
                if (workerNameElement && workerData.passportData?.name) {
                    workerNameElement.textContent = workerData.passportData.name;
                }
            } catch (error) {
                console.error('Error loading worker registration:', error);
            }
        }
    }

    toggleMenu() {
        const menu = document.getElementById('sideMenu');
        menu.classList.toggle('active');
    }

    // Active Guardian Danger Alert Demo Methods
    triggerDangerAlertDemo() {
        const selectedLanguage = document.getElementById('alertLanguage').value;
        const alertMessages = {
            en: {
                title: "DANGER!",
                text: "High Risk Zone. Evacuate immediately!"
            },
            ms: {
                title: "BAHAYA!",
                text: "Kawasan Berisiko Tinggi. Keluar sekarang!"
            },
            bn: {
                title: "বিপদ!",
                text: "উচ্চ ঝুঁকির অঞ্চল। অবিলম্বে সরে যান!"
            }
        };

        const message = alertMessages[selectedLanguage];
        
        // Update alert content
        document.getElementById('dangerAlertTitle').textContent = message.title;
        document.getElementById('dangerAlertText').textContent = message.text;
        
        // Show the danger alert overlay
        const dangerOverlay = document.getElementById('dangerAlertOverlay');
        dangerOverlay.classList.add('active');
        
        // Trigger haptic feedback
        this.triggerHapticFeedback('danger');
        
        // Play audio alert in selected language
        this.speakDangerAlert(message.text, selectedLanguage);
        
        // Log the alert
        console.log(`🚨 Active Guardian Danger Alert triggered in ${selectedLanguage}:`, message);
        
        // Send alert to supervisor system (simulation)
        this.sendDangerAlertToSupervisor({
            type: 'danger_zone_entry',
            language: selectedLanguage,
            message: message,
            timestamp: new Date().toISOString(),
            workerId: this.workerData.id
        });
    }

    dismissDangerAlert() {
        const dangerOverlay = document.getElementById('dangerAlertOverlay');
        dangerOverlay.classList.remove('active');
        
        // Stop any ongoing speech
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        
        // Log the dismissal
        console.log('✅ Danger alert dismissed by worker:', this.workerData.name);
        
        // Send acknowledgment to supervisor
        this.sendDangerAlertAcknowledgment({
            type: 'danger_alert_acknowledged',
            workerId: this.workerData.id,
            timestamp: new Date().toISOString()
        });
    }

    speakDangerAlert(message, language) {
        if ('speechSynthesis' in window) {
            // Cancel any ongoing speech
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(message);
            
            // Language mapping for text-to-speech
            const langMap = {
                en: 'en-US',
                ms: 'ms-MY',
                bn: 'bn-IN'
            };
            
            utterance.lang = langMap[language] || 'en-US';
            utterance.rate = 1.3; // Slightly faster for urgency
            utterance.pitch = 1.6; // Higher pitch for alert
            utterance.volume = 1.0;
            
            // Add event listeners
            utterance.onstart = () => {
                console.log(`🔊 Speaking danger alert in ${language} (${langMap[language]}):`, message);
            };
            
            utterance.onerror = (event) => {
                console.error('❌ Danger alert speech synthesis error:', event);
            };
            
            utterance.onend = () => {
                console.log('✅ Danger alert speech completed');
            };
            
            speechSynthesis.speak(utterance);
        } else {
            console.warn('⚠️ Speech synthesis not supported in this browser');
        }
    }

    sendDangerAlertToSupervisor(alertData) {
        // Simulate sending danger alert to supervisor system
        console.log('🚨 Danger alert sent to supervisor system:', alertData);
        
        // In a real implementation, this would send data to the backend
        // fetch('/api/alerts/danger', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(alertData)
        // });
    }

    sendDangerAlertAcknowledgment(acknowledgmentData) {
        // Simulate sending acknowledgment to supervisor system
        console.log('📨 Danger alert acknowledgment sent:', acknowledgmentData);
        
        // In a real implementation, this would send data to the backend
        // fetch('/api/alerts/acknowledge', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(acknowledgmentData)
        // });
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