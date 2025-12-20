// UMSIC Invisible Guardian - Gateway Portal JavaScript
// Sovereign Entry Logic and Interactions

class GatewayPortal {
    constructor() {
        this.currentLanguage = 'en';
        this.selectedRole = null;
        this.selectedMotherTongue = 'ms'; // Default to Malay
        
        // Nationality to language mapping for Malaysia's common foreign workers
        this.nationalityLanguageMap = {
            'MALAYSIA': { code: 'ms', name: 'Bahasa Melayu', voice: 'ms-MY' },
            'INDONESIA': { code: 'id', name: 'Bahasa Indonesia', voice: 'id-ID' },
            'BANGLADESH': { code: 'bn', name: 'বাংলা (Bengali)', voice: 'bn-IN' },
            'INDIA': { code: 'hi', name: 'हिन्दी (Hindi)', voice: 'hi-IN' },
            'PAKISTAN': { code: 'ur', name: 'اردو (Urdu)', voice: 'ur-PK' },
            'PHILIPPINES': { code: 'tl', name: 'Filipino', voice: 'tl-PH' },
            'MYANMAR': { code: 'my', name: 'မြန်မာ (Myanmar)', voice: 'my-MM' },
            'THAILAND': { code: 'th', name: 'ไทย (Thai)', voice: 'th-TH' },
            'VIETNAM': { code: 'vi', name: 'Tiếng Việt', voice: 'vi-VN' },
            'CAMBODIA': { code: 'km', name: 'ខ្មែរ (Khmer)', voice: 'km-KH' },
            'NEPAL': { code: 'ne', name: 'नेपाली (Nepali)', voice: 'ne-NP' },
            'SRI LANKA': { code: 'ta', name: 'தமிழ் (Tamil)', voice: 'ta-IN' },
            'CHINA': { code: 'zh', name: '中文 (Mandarin)', voice: 'zh-CN' },
            'SINGAPORE': { code: 'en', name: 'English', voice: 'en-SG' },
            'UNITED KINGDOM': { code: 'en', name: 'English', voice: 'en-GB' },
            'AUSTRALIA': { code: 'en', name: 'English', voice: 'en-AU' },
            'UNITED STATES': { code: 'en', name: 'English', voice: 'en-US' }
        };

        // Passport scanning state
        this.passportScanning = {
            isProcessing: false,
            cameraStream: null,
            currentPassportData: null,
            detectedLanguage: null
        };
        this.translations = {
            en: {
                welcomeTitle: 'Welcome to Sovereign Entry',
                welcomeSubtitle: 'Government-Grade Safety & Security Management System',
                selectRole: 'Select Your Role',
                workerTitle: 'Worker Entrance',
                workerDesc: 'Protection & Safety Monitoring',
                supervisorTitle: 'Supervisor Portal',
                supervisorDesc: 'Command & Control',
                managerTitle: 'Project Management',
                managerDesc: 'Financial Oversight & Analytics',
                greetingMessage: 'Welcome! ILMU will guide you in your preferred language.'
            },
            ms: {
                welcomeTitle: 'Selamat Datang ke Sovereign Entry',
                welcomeSubtitle: 'Sistem Pengurusan Keselamatan & Keselamatan Gred Kerajaan',
                selectRole: 'Pilih Peranan Anda',
                workerTitle: 'Pintu Masuk Pekerja',
                workerDesc: 'Perlindungan & Pemantauan Keselamatan',
                supervisorTitle: 'Portal Penyelia',
                supervisorDesc: 'Pemerintahan & Kawalan',
                managerTitle: 'Pengurusan Projek',
                managerDesc: 'Pengawasan Kewangan & Analitik',
                greetingMessage: 'Selamat datang! ILMU akan membimbing anda dalam bahasa pilihan anda.'
            },
            zh: {
                welcomeTitle: '欢迎进入主权入口',
                welcomeSubtitle: '政府级安全与安保管理系统',
                selectRole: '选择您的角色',
                workerTitle: '工人入口',
                workerDesc: '保护与安全监控',
                supervisorTitle: '主管门户',
                supervisorDesc: '指挥与控制',
                managerTitle: '项目管理',
                managerDesc: '财务监督与分析',
                greetingMessage: '欢迎！ILMU将以您的首选语言指导您。'
            },
            bn: {
                welcomeTitle: 'সার্ভেরেন এন্ট্রিতে স্বাগতম',
                welcomeSubtitle: 'সরকারি-গ্রেড নিরাপত্তা ও নিরাপত্তা ব্যবস্থাপনা সিস্টেম',
                selectRole: 'আপনার ভূমিকা নির্বাচন করুন',
                workerTitle: 'শ্রমিক প্রবেশদ্বার',
                workerDesc: 'সুরক্ষা ও নিরাপত্তা পর্যবেক্ষণ',
                supervisorTitle: 'সুপারভাইজার পোর্টাল',
                supervisorDesc: 'কমান্ড ও কন্ট্রোল',
                managerTitle: 'প্রকল্প ব্যবস্থাপনা',
                managerDesc: 'আর্থিক তত্ত্বাবধান ও বিশ্লেষণ',
                greetingMessage: 'স্বাগতম! ILMU আপনার পছন্দের ভাষায় আপনাকে পথ দেখাবে।'
            },
            ta: {
                welcomeTitle: 'சார்வரைன் என்ட்ரிக்கு வரவேற்கிறோம்',
                welcomeSubtitle: 'அரசு-தர பாதுகாப்பு மற்றும் பாதுகாப்பு மேலாண்மை அமைப்பு',
                selectRole: 'உங்கள் பாத்திரத்தைத் தேர்ந்தெடுக்கவும்',
                workerTitle: 'தொழிலாளர் நுழைவாயில்',
                workerDesc: 'பாதுகாப்பு மற்றும் பாதுகாப்பு கண்காணிப்பு',
                supervisorTitle: 'மேற்பார்வையாளர் போர்டல்',
                supervisorDesc: 'கட்டளை மற்றும் கட்டுப்பாடு',
                managerTitle: 'திட்ட மேலாண்மை',
                managerDesc: 'நிதி மேற்பார்வை மற்றும் பகுப்பாய்வு',
                greetingMessage: 'வரவேற்கிறோம்! ILMU உங்கள் விருப்பமான மொழியில் உங்களை வழிநடத்தும்.'
            }
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadSavedPreferences();
        this.animateElements();
    }

    setupEventListeners() {
        // Language selector
        const langBtn = document.getElementById('langBtn');
        const langMenu = document.getElementById('langMenu');
        
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langMenu.classList.toggle('active');
        });

        // Close language menu when clicking outside
        document.addEventListener('click', () => {
            langMenu.classList.remove('active');
        });

        // Language options
        document.querySelectorAll('.lang-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const lang = e.target.dataset.lang;
                this.changeLanguage(lang);
                langMenu.classList.remove('active');
            });
        });

        // Role cards
        document.querySelectorAll('.role-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const role = e.currentTarget.dataset.role;
                // For demo purposes, allow direct navigation with Ctrl/Cmd key
                if (e.ctrlKey || e.metaKey) {
                    window.location.href = `${role}.html`;
                } else {
                    this.selectRole(role);
                }
            });
        });

        // Registration forms
        this.setupRegistrationForms();
        this.setupMotherTongueDetection();
        this.setupPassportScanning();
    }

    setupRegistrationForms() {
        // Worker registration
        const scanBtn = document.querySelector('.scan-btn');
        const captureBtn = document.querySelector('.capture-btn');
        
        if (scanBtn) {
            scanBtn.addEventListener('click', () => this.startScanning());
        }
        
        if (captureBtn) {
            captureBtn.addEventListener('click', () => this.captureBiometric());
        }

        // Supervisor registration
        const supervisorForm = document.querySelector('.cred-form');
        if (supervisorForm) {
            supervisorForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSupervisorRegistration(e);
            });
        }

        // Manager registration
        const managerForm = document.querySelector('.sso-form');
        if (managerForm) {
            managerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleManagerRegistration(e);
            });
        }
    }

    setupMotherTongueDetection() {
        // Language option cards
        document.querySelectorAll('.lang-option-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const lang = e.currentTarget.dataset.lang;
                this.selectMotherTongue(lang);
            });
        });

        // Radio buttons
        document.querySelectorAll('input[name="motherTongue"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.selectMotherTongue(e.target.value);
            });
        });

        // Test voice button
        const testVoiceBtn = document.getElementById('testVoiceBtn');
        if (testVoiceBtn) {
            testVoiceBtn.addEventListener('click', () => {
                this.testVoiceAlert();
            });
        }
    }

    setupPassportScanning() {
        // Passport upload event listener
        const passportUpload = document.getElementById('passportUpload');
        if (passportUpload) {
            passportUpload.addEventListener('change', (e) => {
                this.handlePassportUpload(e);
            });
        }

        // Drag and drop for passport scan area
        const scanArea = document.getElementById('passportScanArea');
        if (scanArea) {
            scanArea.addEventListener('dragover', (e) => {
                e.preventDefault();
                scanArea.style.borderColor = '#00ff00';
                scanArea.style.boxShadow = '0 0 20px rgba(0, 255, 0, 0.3)';
            });

            scanArea.addEventListener('dragleave', () => {
                scanArea.style.borderColor = '';
                scanArea.style.boxShadow = '';
            });

            scanArea.addEventListener('drop', (e) => {
                e.preventDefault();
                scanArea.style.borderColor = '';
                scanArea.style.boxShadow = '';
                const files = e.dataTransfer.files;
                if (files.length > 0) {
                    this.processPassportFile(files[0]);
                }
            });
        }

        console.log('📷 Passport scanning system initialized in gateway');
    }

    selectMotherTongue(lang) {
        this.selectedMotherTongue = lang;
        
        // Update radio button
        document.getElementById(`lang-${lang}`).checked = true;
        
        // Update card selection
        document.querySelectorAll('.lang-option-card').forEach(card => {
            card.classList.remove('selected');
        });
        document.querySelector(`[data-lang="${lang}"]`).classList.add('selected');
        
        // Update greeting message
        this.updateGreetingForLanguage(lang);
        
        console.log(`Mother tongue selected: ${lang}`);
    }

    updateGreetingForLanguage(lang) {
        const greetingElement = document.getElementById('greetingMessage');
        if (greetingElement) {
            const greetings = {
                en: 'Perfect! I will alert you in English for your safety.',
                ms: 'Sempurna! Saya akan memberi amaran kepada anda dalam Bahasa Melayu untuk keselamatan anda.',
                zh: '完美！我将用中文为您发出安全警报。',
                ta: 'சரியானது! உங்கள் பாதுகாப்பிற்காக நான் தமிழில் எச்சரிக்கை வழங்குவேன்.',
                bn: 'সম্পূর্ণ! আমি আপনার নিরাপত্তার জন্য বাংলায় সতর্কতা জারি করব।'
            };
            
            greetingElement.textContent = greetings[lang];
            
            // Add animation
            greetingElement.style.opacity = '0';
            setTimeout(() => {
                greetingElement.style.transition = 'opacity 0.5s ease-in';
                greetingElement.style.opacity = '1';
            }, 100);
        }
    }

    testVoiceAlert() {
        const testBtn = document.getElementById('testVoiceBtn');
        const feedback = document.getElementById('voiceTestFeedback');
        
        if (!testBtn || !feedback) return;
        
        // Disable button and show loading
        testBtn.disabled = true;
        testBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Testing...';
        feedback.className = 'test-feedback';
        
        // Test alert messages in different languages
        const testMessages = {
            en: 'This is a test safety alert. Please acknowledge.',
            ms: 'Ini adalah ujian amaran keselamatan. Sila maklum.',
            zh: '这是安全警报测试。请确认。',
            ta: 'இது ஒரு பாதுகாப்பு எச்சரிக்கை சோதனை. தயவுசெய்து ஒப்புக்கொள்ளுங்கள்.',
            bn: 'এটি একটি পরীক্ষামূলক নিরাপত্তা সতর্কতা। অনুগ্রহ করে স্বীকার করুন।'
        };
        
        const message = testMessages[this.selectedMotherTongue];
        
        // Simulate voice synthesis
        this.simulateVoiceSynthesis(message, this.selectedMotherTongue)
            .then(() => {
                // Success
                feedback.textContent = '✓ Voice alert test successful!';
                feedback.className = 'test-feedback show success';
            })
            .catch(() => {
                // Error
                feedback.textContent = '✗ Voice synthesis not available in this browser.';
                feedback.className = 'test-feedback show error';
            })
            .finally(() => {
                // Reset button
                setTimeout(() => {
                    testBtn.disabled = false;
                    testBtn.innerHTML = '<i class="fas fa-volume-up"></i> Test Voice Alert';
                    feedback.className = 'test-feedback';
                }, 3000);
            });
    }

    simulateVoiceSynthesis(message, language) {
        return new Promise((resolve, reject) => {
            if ('speechSynthesis' in window) {
                // Cancel any ongoing speech
                window.speechSynthesis.cancel();
                
                const utterance = new SpeechSynthesisUtterance(message);
                
                // Set language based on selection
                const langMap = {
                    en: 'en-US',
                    ms: 'ms-MY',
                    zh: 'zh-CN',
                    ta: 'ta-IN',
                    bn: 'bn-IN'
                };
                
                utterance.lang = langMap[language] || 'en-US';
                utterance.rate = 1.1;
                utterance.pitch = 1.2;
                utterance.volume = 1.0;
                
                utterance.onend = () => resolve();
                utterance.onerror = () => reject();
                
                window.speechSynthesis.speak(utterance);
            } else {
                reject(new Error('Speech synthesis not supported'));
            }
        });
    }

    changeLanguage(lang) {
        this.currentLanguage = lang;
        const translations = this.translations[lang];
        
        // Update language button
        document.getElementById('currentLang').textContent = 
            lang === 'en' ? 'English' :
            lang === 'ms' ? 'Bahasa Melayu' :
            lang === 'zh' ? '中文' :
            lang === 'bn' ? 'বাংলা' : 'தமிழ்';
        
        // Update translated content
        document.getElementById('welcomeTitle').textContent = translations.welcomeTitle;
        document.getElementById('welcomeSubtitle').textContent = translations.welcomeSubtitle;
        document.getElementById('selectRole').textContent = translations.selectRole;
        document.getElementById('workerTitle').textContent = translations.workerTitle;
        document.getElementById('workerDesc').textContent = translations.workerDesc;
        document.getElementById('supervisorTitle').textContent = translations.supervisorTitle;
        document.getElementById('supervisorDesc').textContent = translations.supervisorDesc;
        document.getElementById('managerTitle').textContent = translations.managerTitle;
        document.getElementById('managerDesc').textContent = translations.managerDesc;
        
        // Update greeting message if visible
        const greetingElement = document.getElementById('greetingMessage');
        if (greetingElement) {
            greetingElement.textContent = translations.greetingMessage;
        }
        
        // Save preference
        localStorage.setItem('umsic_language', lang);
        
        // Trigger cultural sync for worker
        if (this.selectedRole === 'worker') {
            this.triggerCulturalSync(lang);
        }
    }

    selectRole(role) {
        this.selectedRole = role;
        
        // Add selection animation
        document.querySelectorAll('.role-card').forEach(card => {
            card.classList.remove('selected');
        });
        document.querySelector(`[data-role="${role}"]`).classList.add('selected');
        
        // Show appropriate registration form
        setTimeout(() => {
            this.showRegistrationForm(role);
        }, 300);
    }

    showRegistrationForm(role) {
        const gateway = document.getElementById('gateway');
        const registration = document.getElementById('registration');
        
        // Hide all registration forms
        document.querySelectorAll('.registration-form').forEach(form => {
            form.classList.add('hidden');
        });
        
        // Show appropriate form
        if (role === 'worker') {
            document.getElementById('workerReg').classList.remove('hidden');
        } else if (role === 'supervisor') {
            document.getElementById('supervisorReg').classList.remove('hidden');
        } else if (role === 'manager') {
            document.getElementById('managerReg').classList.remove('hidden');
        }
        
        // Switch portals
        gateway.classList.remove('active');
        registration.classList.add('active');
        
        // Trigger cultural sync for worker
        if (role === 'worker') {
            this.triggerCulturalSync(this.currentLanguage);
        }
    }

    triggerCulturalSync(language) {
        const greetingElement = document.getElementById('greetingMessage');
        const culturalSync = document.querySelector('.cultural-sync');
        
        if (greetingElement && culturalSync) {
            // Add animation
            culturalSync.classList.add('animate-pulse');
            
            // Update greeting based on language
            const greetings = {
                en: 'Welcome! ILMU will guide you through the safety protocols.',
                ms: 'Selamat datang! ILMU akan membimbing anda melalui protokol keselamatan.',
                zh: '欢迎！ILMU将指导您完成安全协议。',
                bn: 'স্বাগতম! ILMU আপনাকে নিরাপত্তা প্রোটোকলের মাধ্যমে পথ দেখাবে।',
                ta: 'வரவேற்கிறோம்! ILMU உங்களை பாதுகாப்பு நெறிமுறைகளின் வழியாக வழிநடத்தும்.'
            };
            
            greetingElement.textContent = greetings[language];
            
            // Simulate voice greeting
            this.simulateVoiceGreeting(language);
            
            setTimeout(() => {
                culturalSync.classList.remove('animate-pulse');
            }, 2000);
        }
    }

    simulateVoiceGreeting(language) {
        // In a real implementation, this would use text-to-speech
        console.log(`Playing voice greeting in ${language}`);
        
        // Visual feedback for voice
        const culturalSync = document.querySelector('.cultural-sync');
        if (culturalSync) {
            culturalSync.style.border = '2px solid var(--madani-accent)';
            culturalSync.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.5)';
            
            setTimeout(() => {
                culturalSync.style.border = '';
                culturalSync.style.boxShadow = '';
            }, 3000);
        }
    }

    // Passport Scanning Methods
    handlePassportUpload(event) {
        const file = event.target.files[0];
        if (file) {
            this.processPassportFile(file);
        }
    }

    async processPassportFile(file) {
        if (this.passportScanning.isProcessing) return;
        
        this.passportScanning.isProcessing = true;
        this.showPassportLoading(true);
        
        try {
            const reader = new FileReader();
            reader.onload = async (e) => {
                const imageData = e.target.result;
                await this.extractPassportData(imageData);
            };
            reader.readAsDataURL(file);
        } catch (error) {
            console.error('Error processing passport file:', error);
            this.showPassportLoading(false);
            this.passportScanning.isProcessing = false;
        }
    }

    async extractPassportData(imageData) {
        try {
            console.log('🔍 Starting OCR extraction...');
            
            // Use Tesseract.js for OCR
            const result = await Tesseract.recognize(
                imageData,
                'eng',
                {
                    logger: (m) => {
                        if (m.status === 'recognizing text') {
                            const progress = Math.round(m.progress * 100);
                            console.log(`🔍 OCR Progress: ${progress}%`);
                        }
                    }
                }
            );
            
            const extractedText = result.data.text;
            console.log('✅ OCR extraction completed');
            console.log('📝 Extracted text:', extractedText.substring(0, 200));
            
            // Parse passport information
            const passportData = this.parsePassportData(extractedText);
            this.displayPassportData(passportData);
            
            // Detect language from nationality
            this.detectAndSetLanguage(passportData.nationality);
            
        } catch (error) {
            console.error('❌ OCR failed:', error.message);
            alert('Passport scanning failed. Please try again with a clearer image.');
        } finally {
            this.passportScanning.isProcessing = false;
            this.showPassportLoading(false);
        }
    }

    parsePassportData(text) {
        // Simple passport data parsing (in production, use more sophisticated parsing)
        const lines = text.split('\n').filter(line => line.trim());
        
        // Look for passport number (usually alphanumeric)
        const passportNoMatch = text.match(/[A-Z]{1,2}\d{6,9}/);
        const passportNo = passportNoMatch ? passportNoMatch[0] : 'Not detected';
        
        // Look for nationality
        const nationalityMatch = text.match(/NATIONALITY[:\s]*([A-Z]+)/i);
        const nationality = nationalityMatch ? nationalityMatch[1].toUpperCase() : 'UNKNOWN';
        
        // Extract name (simplified - in production, use MRZ parsing)
        const nameMatch = text.match(/(?:NAME|SURNAME|GIVEN NAMES?)[:\s]*([A-Z\s]+)/i);
        const name = nameMatch ? nameMatch[1].trim() : 'Not detected';
        
        return {
            name: name,
            passportNo: passportNo,
            nationality: nationality,
            fullText: text
        };
    }

    displayPassportData(data) {
        // Update passport result section
        document.getElementById('scanResult').style.display = 'block';
        document.getElementById('detectedName').textContent = data.name;
        document.getElementById('detectedPassportNo').textContent = data.passportNo;
        document.getElementById('detectedNationality').textContent = data.nationality;
        
        this.passportScanning.currentPassportData = data;
        console.log('✅ Passport data displayed:', data);
    }

    detectAndSetLanguage(nationality) {
        const langConfig = this.nationalityLanguageMap[nationality] ||
                          this.nationalityLanguageMap['UNITED STATES']; // Default to English
        
        const langCode = langConfig.code;
        const langName = langConfig.name;
        const voice = langConfig.voice;
        
        // Update UI
        document.getElementById('detectedLanguage').textContent = langName;
        document.getElementById('languageDisplayText').textContent = `${langName} (${langCode.toUpperCase()})`;
        
        // Store detected language
        this.passportScanning.detectedLanguage = {
            code: langCode,
            name: langName,
            voice: voice
        };
        
        // Auto-select the detected language in mother tongue options
        this.selectMotherTongue(langCode);
        
        console.log(`🌏 Language detected: ${langName} for ${nationality}`);
    }

    showPassportLoading(show) {
        const spinner = document.getElementById('loadingSpinner');
        const placeholder = document.getElementById('scanPlaceholder');
        
        if (show) {
            spinner.style.display = 'block';
            placeholder.style.display = 'none';
        } else {
            spinner.style.display = 'none';
            placeholder.style.display = 'block';
        }
    }

    startScanning() {
        const scanBtn = document.querySelector('.scan-btn');
        const scanArea = document.querySelector('.scan-area');
        
        // Update button state
        scanBtn.textContent = 'Scanning...';
        scanBtn.disabled = true;
        
        // Add scanning animation
        scanArea.classList.add('animate-pulse');
        
        // Simulate OCR scanning
        setTimeout(() => {
            scanBtn.textContent = 'Scan Complete';
            scanBtn.style.background = 'var(--status-green)';
            
            // Simulate successful scan
            this.showScanResult();
            
            setTimeout(() => {
                scanArea.classList.remove('animate-pulse');
            }, 1000);
        }, 2000);
    }

    showScanResult() {
        const scanArea = document.querySelector('.scan-area');
        const resultHTML = `
            <div class="scan-result" style="margin-top: 20px; padding: 15px; background: rgba(40, 167, 69, 0.1); border-radius: 10px; border: 1px solid var(--status-green);">
                <h4 style="color: var(--status-green); margin-bottom: 10px;">✓ CIDB Card Detected</h4>
                <p style="color: white; margin: 5px 0;"><strong>Name:</strong> Ahmad bin Ismail</p>
                <p style="color: white; margin: 5px 0;"><strong>CIDB No:</strong> PK-12345</p>
                <p style="color: white; margin: 5px 0;"><strong>Trade:</strong> General Construction</p>
                <p style="color: white; margin: 5px 0;"><strong>Valid Until:</strong> 31/12/2025</p>
            </div>
        `;
        
        scanArea.insertAdjacentHTML('beforeend', resultHTML);
    }

    captureBiometric() {
        const captureBtn = document.querySelector('.capture-btn');
        const selfieFrame = document.querySelector('.selfie-frame');
        
        // Update button state
        captureBtn.textContent = 'Capturing...';
        captureBtn.disabled = true;
        
        // Add capture animation
        selfieFrame.style.background = 'rgba(255, 255, 255, 0.3)';
        selfieFrame.style.borderColor = 'var(--status-green)';
        
        // Simulate biometric capture
        setTimeout(() => {
            captureBtn.textContent = 'Capture Complete';
            captureBtn.style.background = 'var(--status-green)';
            
            // Show captured image (simulated)
            selfieFrame.innerHTML = '<img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\' viewBox=\'0 0 200 200\'%3E%3Crect width=\'200\' height=\'200\' fill=\'%234A90E2\'/%3E%3Ctext x=\'100\' y=\'100\' text-anchor=\'middle\' dy=\'.3em\' fill=\'white\' font-family=\'Arial\' font-size=\'14\'%3EPhoto Captured%3C/text%3E%3C/svg%3E" alt="Captured" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">';
            
            // Enable proceed to dashboard
            this.enableWorkerDashboard();
        }, 1500);
    }

    enableWorkerDashboard() {
        const regContent = document.querySelector('.reg-content');
        const proceedBtn = document.createElement('button');
        proceedBtn.className = 'btn btn-primary btn-lg w-full';
        proceedBtn.style.marginTop = '20px';
        proceedBtn.textContent = 'Proceed to Guardian Hub';
        proceedBtn.onclick = () => this.proceedToDashboard('worker');
        
        // Store worker language preference
        this.storeWorkerLanguagePreference();
        
        regContent.appendChild(proceedBtn);
    }

    storeWorkerLanguagePreference() {
        // Store the selected mother tongue in localStorage for the worker session
        const workerData = {
            motherTongue: this.selectedMotherTongue,
            language: this.selectedMotherTongue,
            registrationTime: new Date().toISOString(),
            passportData: this.passportScanning.currentPassportData,
            detectedLanguage: this.passportScanning.detectedLanguage
        };
        
        localStorage.setItem('umsic_worker_language', JSON.stringify(workerData));
        console.log('Worker language preference stored:', workerData);
    }

    handleSupervisorRegistration(e) {
        const formData = new FormData(e.target);
        const credentials = Object.fromEntries(formData);
        
        // Simulate API validation
        const submitBtn = e.target.querySelector('.submit-btn');
        submitBtn.textContent = 'Validating Credentials...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = 'Credentials Verified';
            submitBtn.style.background = 'var(--status-green)';
            
            // Simulate site sync
            this.syncSiteData(credentials.site);
            
            setTimeout(() => {
                this.proceedToDashboard('supervisor');
            }, 1500);
        }, 2000);
    }

    syncSiteData(site) {
        console.log(`Syncing Digital Twin and CCTV permissions for: ${site}`);
        
        // Show sync status
        const regContent = document.querySelector('.reg-content');
        const syncStatus = document.createElement('div');
        syncStatus.className = 'sync-status';
        syncStatus.innerHTML = `
            <div style="margin-top: 20px; padding: 15px; background: rgba(74, 144, 226, 0.1); border-radius: 10px; border: 1px solid var(--status-blue);">
                <h4 style="color: var(--status-blue); margin-bottom: 10px;">🔄 Syncing Site Data</h4>
                <p style="color: white; margin: 5px 0;">✓ Digital Twin downloaded</p>
                <p style="color: white; margin: 5px 0;">✓ CCTV permissions granted</p>
                <p style="color: white; margin: 5px 0;">✓ Site boundaries loaded</p>
            </div>
        `;
        
        regContent.appendChild(syncStatus);
    }

    handleManagerRegistration(e) {
        const formData = new FormData(e.target);
        const credentials = Object.fromEntries(formData);
        
        // Simulate SSO authentication
        const submitBtn = e.target.querySelector('.submit-btn');
        submitBtn.textContent = 'Authenticating with Enterprise SSO...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = 'Authentication Successful';
            submitBtn.style.background = 'var(--status-green)';
            
            // Simulate insurance sync
            this.syncInsuranceData(credentials);
            
            setTimeout(() => {
                this.proceedToDashboard('manager');
            }, 1500);
        }, 2500);
    }

    syncInsuranceData(credentials) {
        console.log('Syncing insurance policies and LAD settings');
        
        const regContent = document.querySelector('.reg-content');
        const syncStatus = document.createElement('div');
        syncStatus.innerHTML = `
            <div style="margin-top: 20px; padding: 15px; background: rgba(255, 215, 0, 0.1); border-radius: 10px; border: 1px solid var(--madani-accent);">
                <h4 style="color: var(--madani-accent); margin-bottom: 10px;">📊 Corporate Dashboard Sync</h4>
                <p style="color: white; margin: 5px 0;">✓ Enterprise SSO connected</p>
                <p style="color: white; margin: 5px 0;">✓ Insurance policies linked</p>
                <p style="color: white; margin: 5px 0;">✓ LAD rate set: RM ${credentials.lad_rate}/day</p>
                <p style="color: white; margin: 5px 0;">✓ ROI tracker calibrated</p>
            </div>
        `;
        
        regContent.appendChild(syncStatus);
    }

    proceedToDashboard(role) {
        // In a real implementation, this would navigate to the appropriate dashboard
        console.log(`Proceeding to ${role} dashboard`);
        
        // Show success message
        const registration = document.getElementById('registration');
        registration.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; min-height: 100vh; background: linear-gradient(135deg, var(--madani-primary) 0%, var(--madani-dark) 100%);">
                <div style="text-align: center; color: white; padding: 40px;">
                    <div style="font-size: 4rem; margin-bottom: 20px; color: var(--madani-accent);">✓</div>
                    <h2 style="font-size: 2rem; margin-bottom: 10px;">Registration Complete</h2>
                    <p style="font-size: 1.2rem; margin-bottom: 30px;">Redirecting to your ${role} dashboard...</p>
                    <div class="spinner" style="margin: 0 auto;"></div>
                </div>
            </div>
        `;
        
        // Simulate redirect - navigate to the appropriate page
        setTimeout(() => {
            // Navigate to the appropriate dashboard page
            window.location.href = `${role}.html`;
        }, 2000);
    }

    showGateway() {
        const gateway = document.getElementById('gateway');
        const registration = document.getElementById('registration');
        
        gateway.classList.add('active');
        registration.classList.remove('active');
        
        // Reset forms
        this.resetForms();
    }

    resetForms() {
        // Reset all form states
        document.querySelectorAll('.registration-form').forEach(form => {
            form.classList.add('hidden');
        });
        
        // Reset role selection
        document.querySelectorAll('.role-card').forEach(card => {
            card.classList.remove('selected');
        });
        
        this.selectedRole = null;
    }

    loadSavedPreferences() {
        const savedLanguage = localStorage.getItem('umsic_language');
        if (savedLanguage && this.translations[savedLanguage]) {
            this.changeLanguage(savedLanguage);
        }
    }

    animateElements() {
        // Animate role cards on load
        const cards = document.querySelectorAll('.role-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease-out';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 200);
        });
        
        // Animate welcome section
        const welcomeSection = document.querySelector('.welcome-section');
        welcomeSection.style.opacity = '0';
        welcomeSection.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            welcomeSection.style.transition = 'all 0.8s ease-out';
            welcomeSection.style.opacity = '1';
            welcomeSection.style.transform = 'translateY(0)';
        }, 100);
    }
}

// Initialize the Gateway Portal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.gatewayPortal = new GatewayPortal();
});

// Global function for back button
function showGateway() {
    if (window.gatewayPortal) {
        window.gatewayPortal.showGateway();
    }
}

// Global functions for passport camera
let passportCameraStream = null;

async function toggleCamera() {
    const cameraBtn = document.getElementById('cameraBtn');
    const captureBtn = document.getElementById('captureBtn');
    const cameraFeed = document.getElementById('cameraFeed');
    const placeholder = document.getElementById('scanPlaceholder');
    
    if (passportCameraStream) {
        // Stop camera
        passportCameraStream.getTracks().forEach(track => track.stop());
        passportCameraStream = null;
        cameraFeed.style.display = 'none';
        captureBtn.style.display = 'none';
        placeholder.style.display = 'block';
        cameraBtn.innerHTML = '<i class="fas fa-camera"></i> Use Camera';
    } else {
        // Start camera
        try {
            passportCameraStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment' }
            });
            cameraFeed.srcObject = passportCameraStream;
            cameraFeed.style.display = 'block';
            captureBtn.style.display = 'inline-flex';
            placeholder.style.display = 'none';
            cameraBtn.innerHTML = '<i class="fas fa-camera-slash"></i> Stop Camera';
            
            console.log('📷 Passport camera started');
        } catch (error) {
            console.error('❌ Camera access denied:', error.message);
            alert('Camera access denied. Please check your permissions.');
        }
    }
}

function capturePhoto() {
    const cameraFeed = document.getElementById('cameraFeed');
    const canvas = document.getElementById('passportCanvas');
    const context = canvas.getContext('2d');
    
    canvas.width = cameraFeed.videoWidth;
    canvas.height = cameraFeed.videoHeight;
    context.drawImage(cameraFeed, 0, 0);
    
    const imageData = canvas.toDataURL('image/jpeg');
    window.gatewayPortal.extractPassportData(imageData);
    
    // Stop camera after capture
    toggleCamera();
}

function confirmPassportRegistration() {
    if (!window.gatewayPortal.passportScanning.currentPassportData ||
        !window.gatewayPortal.passportScanning.detectedLanguage) {
        alert('No passport data detected. Please scan your passport first.');
        return;
    }
    
    const passportData = window.gatewayPortal.passportScanning.currentPassportData;
    const languageData = window.gatewayPortal.passportScanning.detectedLanguage;
    
    // Update selected mother tongue with detected language
    window.gatewayPortal.selectedMotherTongue = languageData.code;
    
    // Store worker data with passport information
    window.gatewayPortal.storeWorkerLanguagePreference();
    
    console.log('✅ Passport registration confirmed:', passportData.name);
    alert(`Registration successful! Welcome, ${passportData.name}. Safety alerts will be in ${languageData.name}.`);
    
    // Enable biometric capture and proceed
    window.gatewayPortal.captureBiometric();
}

function manualLanguageOverride() {
    const languages = Object.entries(window.gatewayPortal.nationalityLanguageMap)
        .map(([key, value]) => `${key}: ${value.name}`)
        .join('\n');
    
    const selected = prompt(`Select language by entering nationality code:\n${languages}\n\nEnter code (e.g., MALAYSIA, INDONESIA):`);
    
    if (selected && window.gatewayPortal.nationalityLanguageMap[selected.toUpperCase()]) {
        const langConfig = window.gatewayPortal.nationalityLanguageMap[selected.toUpperCase()];
        window.gatewayPortal.detectAndSetLanguage(selected.toUpperCase());
        console.log(`🔧 Manual override: Language set to ${langConfig.name}`);
    }
}