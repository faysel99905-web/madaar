/**
 * Language Management System
 * Handles Arabic/English language switching with RTL/LTR support
 */

class LanguageManager {
    constructor() {
        this.currentLanguage = this.getStoredLanguage() || 'en';
        this.translations = this.loadTranslations();
        this.languageToggle = null;
        this.init();
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupLanguageSystem());
        } else {
            this.setupLanguageSystem();
        }
    }

    setupLanguageSystem() {
        this.languageToggle = document.getElementById('languageToggle');
        
        if (!this.languageToggle) {
            console.warn('Language toggle button not found. Language functionality disabled.');
            return;
        }

        // Set initial language
        this.applyLanguage(this.currentLanguage);
        
        // Add click event listener
        this.languageToggle.addEventListener('click', () => this.toggleLanguage());
        
        // Listen for system language changes
        this.detectSystemLanguage();
    }

    getStoredLanguage() {
        return localStorage.getItem('language');
    }

    storeLanguage(language) {
        localStorage.setItem('language', language);
    }

    loadTranslations() {
        return {
            en: {
                // Navigation
                'nav.home': 'Home',
                'nav.about': 'About',
                'nav.courses': 'Courses',
                'nav.events': 'Events',
                'nav.development': 'Development Center',
                'nav.membership': 'Membership',
                'nav.contact': 'Contact',
                'nav.team': 'Team',
                'nav.achievements': 'Achievements',
                'nav.gallery': 'Gallery',

                // Hero Section
                'hero.title': 'INNOVATE.<br>LEARN.<br>CONNECT.',
                'hero.description': 'Madaar is the first scientific and technical student club at the university, founded to inspire and equip students in all fields of science, engineering, and technology. Through workshops, challenges, and local & international participation, Madaar builds a generation of innovators ready to lead with knowledge and imagination.',
                'hero.join': 'Join Us',
                'hero.learn': 'Learn More',

                // About Section
                'about.title': 'ABOUT MADAAR',
                'about.description': 'Discover the story behind Kuwait\'s premier scientific and technical student club, where innovation meets education and students become tomorrow\'s leaders.',
                'about.vision': 'Vision',
                'about.vision.text': 'To be the leading platform for scientific and technical excellence among university students in Kuwait and the region.',
                'about.mission': 'Mission',
                'about.mission.text': 'To inspire, educate, and empower students through innovative programs, workshops, and competitions that develop their technical skills and scientific thinking.',

                // Courses Section
                'courses.title': 'PREVIOUS COURSES & WORKSHOPS',
                'courses.cybersecurity.title': 'Cybersecurity Course',
                'courses.cybersecurity.description': 'Introduced basics of digital security, cyber threats, and protection methods with practical training.',
                'courses.energy.title': 'Sustainable-energy Workshop',
                'courses.energy.description': 'Explored renewable energy concepts and practical solutions for building a more sustainable future.',
                'courses.ai.title': 'Application of Artificial Intelligence Workshop',
                'courses.ai.description': 'Introduced real-world uses of AI and provided hands-on activities to explore its role in technology and innovation.',
                'courses.learn': 'LEARN MORE',

                // Events Section
                'events.title': 'UPCOMING EVENTS & WORKSHOPS',
                'events.learn': 'LEARN MORE',

                // Development Center
                'development.title': 'SELF-DEVELOPMENT CENTER',
                'development.description': 'The center provides more than 1000 courses in multiple fields such as Robotics, artificial intelligence, energy, medicine, and business, offered by top universities and leading global companies.',
                'development.ai': 'AI',
                'development.robotics': 'Robotics',
                'development.medicine': 'Medicine',
                'development.business': 'Business',
                'development.energy': 'Energy',

                // Membership
                'membership.title': 'MEMBERSHIP & APPLICATION',
                'membership.description': 'Join our community of innovators and be part of the future of technology and science.',
                'membership.apply': 'Apply Now',
                'membership.benefits': 'Benefits',
                'membership.benefit1': 'Access to exclusive workshops and courses',
                'membership.benefit2': 'Networking opportunities with industry professionals',
                'membership.benefit3': 'Participation in competitions and challenges',
                'membership.benefit4': 'Mentorship programs',

                // Contact
                'contact.title': 'CONTACT US',
                'contact.description': 'Get in touch with us for any questions or inquiries.',
                'contact.email': 'Email',
                'contact.phone': 'Phone',
                'contact.address': 'Address',
                'contact.send': 'Send Message',
                'contact.send.direct': 'Send Email Directly',

                // Footer
                'footer.description': 'Madaar - Scientific & Technical Student Club',
                'footer.copyright': '© 2024 Madaar. All rights reserved.',

                // Registration
                'registration.title': 'EVENT REGISTRATION',
                'registration.description': 'Register for our upcoming events and workshops.',
                'registration.form.title': 'Registration Form',
                'registration.details.title': 'Event Details',
                'registration.history.title': 'Registration History',
                'registration.name': 'Full Name',
                'registration.email': 'Email Address',
                'registration.phone': 'Phone Number',
                'registration.university': 'University',
                'registration.major': 'Major',
                'registration.year': 'Academic Year',
                'registration.experience': 'Experience Level',
                'registration.interests': 'Areas of Interest',
                'registration.submit': 'Submit Registration',
                'registration.success': 'Registration Successful!',
                'registration.success.message': 'Thank you for registering. We will contact you soon with more details.',

                // Admin
                'admin.title': 'ADMIN PANEL',
                'admin.members.current': 'Current Members:',
                'admin.members.max': 'Maximum Members:',
                'admin.update': 'Update Settings',

                // Wallet Card
                'wallet.title': 'Apple Wallet ID Card',
                'wallet.description': 'Generate your personalized Madaar ID card for Apple Wallet.',
                'wallet.generate': 'Generate Card',
                'wallet.preview': 'Preview',
                'wallet.download': 'Download',

                // Common
                'common.loading': 'Loading...',
                'common.error': 'An error occurred',
                'common.success': 'Success',
                'common.cancel': 'Cancel',
                'common.save': 'Save',
                'common.edit': 'Edit',
                'common.delete': 'Delete',
                'common.close': 'Close'
            },
            ar: {
                // Navigation
                'nav.home': 'الرئيسية',
                'nav.about': 'من نحن',
                'nav.courses': 'الدورات',
                'nav.events': 'الفعاليات',
                'nav.development': 'مركز التطوير',
                'nav.membership': 'العضوية',
                'nav.contact': 'اتصل بنا',
                'nav.team': 'الفريق',
                'nav.achievements': 'الإنجازات',
                'nav.gallery': 'المعرض',

                // Hero Section
                'hero.title': 'ابتكر.<br>تعلم.<br>تواصل.',
                'hero.description': 'مدار هو أول نادي علمي وتقني للطلاب في الجامعة، تأسس لإلهام وتجهيز الطلاب في جميع مجالات العلوم والهندسة والتكنولوجيا. من خلال ورش العمل والتحديات والمشاركة المحلية والدولية، يبني مدار جيلاً من المبتكرين المستعدين للقيادة بالمعرفة والخيال.',
                'hero.join': 'انضم إلينا',
                'hero.learn': 'اعرف المزيد',

                // About Section
                'about.title': 'حول مدار',
                'about.description': 'اكتشف القصة وراء النادي العلمي والتقني الطلابي الرائد في الكويت، حيث يلتقي الابتكار بالتعليم ليصبح الطلاب قادة الغد.',
                'about.vision': 'الرؤية',
                'about.vision.text': 'أن نكون المنصة الرائدة للتميز العلمي والتقني بين طلاب الجامعات في الكويت والمنطقة.',
                'about.mission': 'الرسالة',
                'about.mission.text': 'إلهام وتعليم وتمكين الطلاب من خلال برامج وورش عمل وتحديات مبتكرة تنمي مهاراتهم التقنية والتفكير العلمي.',

                // Courses Section
                'courses.title': 'الدورات وورش العمل السابقة',
                'courses.cybersecurity.title': 'دورة الأمن السيبراني',
                'courses.cybersecurity.description': 'قدمت أساسيات الأمن الرقمي والتهديدات السيبرانية وطرق الحماية مع التدريب العملي.',
                'courses.energy.title': 'ورشة الطاقة المستدامة',
                'courses.energy.description': 'استكشفت مفاهيم الطاقة المتجددة والحلول العملية لبناء مستقبل أكثر استدامة.',
                'courses.ai.title': 'ورشة تطبيقات الذكاء الاصطناعي',
                'courses.ai.description': 'قدمت الاستخدامات الواقعية للذكاء الاصطناعي وأنشطة عملية لاستكشاف دوره في التكنولوجيا والابتكار.',
                'courses.learn': 'اعرف المزيد',

                // Events Section
                'events.title': 'الفعاليات وورش العمل القادمة',
                'events.learn': 'اعرف المزيد',

                // Development Center
                'development.title': 'مركز التطوير الذاتي',
                'development.description': 'يوفر المركز أكثر من 1000 دورة في مجالات متعددة مثل الروبوتات والذكاء الاصطناعي والطاقة والطب والأعمال، مقدمة من أفضل الجامعات والشركات العالمية الرائدة.',
                'development.ai': 'الذكاء الاصطناعي',
                'development.robotics': 'الروبوتات',
                'development.medicine': 'الطب',
                'development.business': 'الأعمال',
                'development.energy': 'الطاقة',

                // Membership
                'membership.title': 'العضوية والتقديم',
                'membership.description': 'انضم إلى مجتمعنا من المبتكرين وكن جزءاً من مستقبل التكنولوجيا والعلوم.',
                'membership.apply': 'تقدم الآن',
                'membership.benefits': 'الفوائد',
                'membership.benefit1': 'الوصول إلى ورش العمل والدورات الحصرية',
                'membership.benefit2': 'فرص التواصل مع المهنيين في الصناعة',
                'membership.benefit3': 'المشاركة في المسابقات والتحديات',
                'membership.benefit4': 'برامج الإرشاد',

                // Contact
                'contact.title': 'اتصل بنا',
                'contact.description': 'تواصل معنا لأي استفسارات أو أسئلة.',
                'contact.email': 'البريد الإلكتروني',
                'contact.phone': 'الهاتف',
                'contact.address': 'العنوان',
                'contact.send': 'إرسال الرسالة',
                'contact.send.direct': 'إرسال بريد إلكتروني مباشر',

                // Footer
                'footer.description': 'مدار - النادي العلمي والتقني للطلاب',
                'footer.copyright': '© 2024 مدار. جميع الحقوق محفوظة.',

                // Registration
                'registration.title': 'تسجيل الفعاليات',
                'registration.description': 'سجل في فعالياتنا وورش العمل القادمة.',
                'registration.form.title': 'نموذج التسجيل',
                'registration.details.title': 'تفاصيل الفعالية',
                'registration.history.title': 'تاريخ التسجيل',
                'registration.name': 'الاسم الكامل',
                'registration.email': 'عنوان البريد الإلكتروني',
                'registration.phone': 'رقم الهاتف',
                'registration.university': 'الجامعة',
                'registration.major': 'التخصص',
                'registration.year': 'السنة الأكاديمية',
                'registration.experience': 'مستوى الخبرة',
                'registration.interests': 'مجالات الاهتمام',
                'registration.submit': 'إرسال التسجيل',
                'registration.success': 'تم التسجيل بنجاح!',
                'registration.success.message': 'شكراً لك على التسجيل. سنتواصل معك قريباً بمزيد من التفاصيل.',

                // Admin
                'admin.title': 'لوحة الإدارة',
                'admin.members.current': 'الأعضاء الحاليون:',
                'admin.members.max': 'الحد الأقصى للأعضاء:',
                'admin.update': 'تحديث الإعدادات',

                // Wallet Card
                'wallet.title': 'بطاقة هوية Apple Wallet',
                'wallet.description': 'أنشئ بطاقة هوية مدار المخصصة لـ Apple Wallet.',
                'wallet.generate': 'إنشاء البطاقة',
                'wallet.preview': 'معاينة',
                'wallet.download': 'تحميل',

                // Common
                'common.loading': 'جاري التحميل...',
                'common.error': 'حدث خطأ',
                'common.success': 'نجح',
                'common.cancel': 'إلغاء',
                'common.save': 'حفظ',
                'common.edit': 'تعديل',
                'common.delete': 'حذف',
                'common.close': 'إغلاق'
            }
        };
    }

    toggleLanguage() {
        const newLanguage = this.currentLanguage === 'en' ? 'ar' : 'en';
        this.applyLanguage(newLanguage);
    }

    applyLanguage(language) {
        this.currentLanguage = language;
        this.storeLanguage(language);
        
        // Update button text
        this.updateLanguageButton();
        
        // Apply RTL/LTR direction
        this.applyDirection(language);
        
        // Translate all elements
        this.translatePage();
        
        // Dispatch custom event
        window.dispatchEvent(new CustomEvent('languageChanged', {
            detail: { language: language }
        }));
    }

    updateLanguageButton() {
        if (this.languageToggle) {
            const buttonText = this.currentLanguage === 'en' ? 'E' : 'ع';
            this.languageToggle.textContent = buttonText;
            this.languageToggle.setAttribute('title', 
                this.currentLanguage === 'en' ? 'Switch to Arabic' : 'Switch to English'
            );
        }
    }

    applyDirection(language) {
        const html = document.documentElement;
        const body = document.body;
        
        if (language === 'ar') {
            html.setAttribute('dir', 'rtl');
            html.setAttribute('lang', 'ar');
            body.classList.add('rtl');
            body.classList.remove('ltr');
        } else {
            html.setAttribute('dir', 'ltr');
            html.setAttribute('lang', 'en');
            body.classList.add('ltr');
            body.classList.remove('rtl');
        }
    }

    translatePage() {
        // Find all elements with data-translate attribute
        const elements = document.querySelectorAll('[data-translate]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            const translation = this.getTranslation(key);
            
            if (translation) {
                if (element.tagName === 'INPUT' && element.type === 'text') {
                    element.placeholder = translation;
                } else if (element.tagName === 'INPUT' && element.type === 'email') {
                    element.placeholder = translation;
                } else if (element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else {
                    element.innerHTML = translation;
                }
            }
        });
    }

    getTranslation(key) {
        return this.translations[this.currentLanguage]?.[key] || key;
    }

    detectSystemLanguage() {
        // Check if user hasn't set a preference and detect system language
        if (!this.getStoredLanguage()) {
            const systemLang = navigator.language || navigator.userLanguage;
            if (systemLang.startsWith('ar')) {
                this.applyLanguage('ar');
            }
        }
    }

    // Public method to get current language
    getCurrentLanguage() {
        return this.currentLanguage;
    }

    // Public method to translate text programmatically
    translate(key) {
        return this.getTranslation(key);
    }
}

// Initialize language manager
const languageManager = new LanguageManager();

// Export for use in other scripts
window.languageManager = languageManager;
