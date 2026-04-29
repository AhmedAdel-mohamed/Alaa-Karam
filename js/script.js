// Generated from inline <script> in portfolio_alaa_karam.html

// =============================================
//  THEME TOGGLE
// =============================================
function toggleTheme() {
    document.body.classList.toggle('cute-mode');
    const icon = document.querySelector('.toggle-icon');
    const text = document.querySelector('.toggle-text');

    if (document.body.classList.contains('cute-mode')) {
        icon.textContent = '🌸';
        text.textContent = (window.__i18nLang === 'en') ? 'Night mode' : 'الوضع الليلي';
        localStorage.setItem('theme', 'cute');
    } else {
        icon.textContent = '🌙';
        text.textContent = (window.__i18nLang === 'en') ? 'Cute mode' : 'الوضع اللطيف';
        localStorage.setItem('theme', 'dark');
    }
}

if (localStorage.getItem('theme') === 'cute') {
    document.body.classList.add('cute-mode');
    document.querySelector('.toggle-icon').textContent = '🌸';
    document.querySelector('.toggle-text').textContent = (localStorage.getItem('lang') === 'en') ? 'Night mode' : 'الوضع الليلي';
}

// =============================================
//  LANGUAGE TOGGLE (AR / EN)
// =============================================
const I18N = {
    ar: {
        title: 'الاء كرم | AI Engineer Portfolio',
        'logo': 'الاء',
        'nav.home': 'الرئيسية',
        'nav.about': 'عني',
        'nav.skills': 'المهارات',
        'nav.projects': 'المشاريع',
        'nav.contact': 'تواصل',
        'theme.cute': 'الوضع اللطيف',
        'status.available': 'متاحة للعمل',
        'name': 'الاء كرم',
        'role': 'AI Engineer | Machine Learning & Deep Learning',
        'cta.cv': 'السيرة الذاتية',
        'cta.whatsapp': 'واتساب',
        'badge.freelance': 'متاحة للعمل الحر',
        'hero.title': 'مهندسة <span>ذكاء اصطناعي</span><br>محترفة',
        'hero.subtitle': 'أبني نماذج AI وأنظمة تعلم آلي قوية باستخدام Python وTensorFlow وPyTorch.<br>أحول البيانات إلى ذكاء حقيقي بكود نظيف وأداء عالي.',
        'hero.btn.projects': 'شاهد أعمالي',
        'hero.btn.contact': 'تواصل معي',
        'about.title': 'من أنا؟',
        'about.subtitle': 'مهندسة ذكاء اصطناعي شغوفة ببناء أنظمة AI المتطورة',
        'about.name': 'الاء كرم',
        'about.p1': 'مهندسة ذكاء اصطناعي متخصصة في Machine Learning و Deep Learning، بخبرة قوية في تصميم وبناء نماذج AI للتعرف على الصور، معالجة اللغات الطبيعية، وأنظمة التوصيات. أركز على كتابة كود نظيف وقابل للتطوير باستخدام Python وأحدث Frameworks في مجال الـ AI.',
        'about.p2': 'أستمتع بتحليل البيانات وتحويلها إلى نماذج ذكية تحل مشاكل حقيقية. دائماً متحمسة للتعلم ومتابعة أحدث الأبحاث في عالم الذكاء الاصطناعي.',
        'stats.years': 'سنوات خبرة',
        'stats.projects': 'مشروع AI',
        'stats.models': 'نموذج منشور',
        'highlights.title': 'ماذا أقدّم؟',
        'highlights.subtitle': '3 نقاط مختصرة عن أسلوب عملي وخدماتي',
        'highlights.h1': 'حلول سريعة وخفيفة',
        'highlights.p1': 'أهتم بالأداء وتجربة المستخدم، وأنفّذ أفكارك بشكل أنيق بدون ثِقَل على الموقع.',
        'highlights.h2': 'نماذج دقيقة وقابلة للتطوير',
        'highlights.p2': 'من التدريب إلى النشر: كود منظّم، نتائج قابلة للقياس، وتجارب واضحة للـML.',
        'highlights.h3': 'جودة واعتمادية',
        'highlights.p3': 'أركز على الاستقرار، التوثيق، ونسخ الإصدارات علشان المشروع يفضل شغال بثقة.',
        'skills.title': 'المهارات التقنية',
        'skills.subtitle': 'أدواتي المفضلة لبناء نماذج AI رائعة',
        'projects.title': 'المشاريع',
        'projects.subtitle': 'بعض من أعمالي الأخيرة في مجال الذكاء الاصطناعي',
        'contact.title': 'تواصلي معي',
        'contact.subtitle': 'لدي فكرة مشروع AI؟ دعينا نتحدث عنها!',
        'contact.h3': 'مستعدة للعمل معك!',
        'contact.p1': 'سواء كان لديك مشروع AI جديد أو تحتاج إلى تطوير نموذج موجود، أنا هنا لمساعدتك في تحويل أفكارك إلى ذكاء اصطناعي حقيقي.',
        'contact.location': 'مصر (جاهزة للانتقال)',
        'form.name': 'الاسم',
        'form.email': 'البريد الإلكتروني',
        'form.subject': 'الموضوع',
        'form.message': 'الرسالة...',
        'form.submit': 'إرسال الرسالة',
        'footer.love': 'صُنع بـ كل حب',
        'footer.rights': 'جميع الحقوق محفوظة © 2026 | الاء كرم'
    },
    en: {
        title: 'Alaa Karam | AI Engineer Portfolio',
        'logo': 'Alaa',
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.skills': 'Skills',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',
        'theme.cute': 'Cute mode',
        'status.available': 'Available for work',
        'name': 'Alaa Karam',
        'role': 'AI Engineer | Machine Learning & Deep Learning',
        'cta.cv': 'Resume',
        'cta.whatsapp': 'WhatsApp',
        'badge.freelance': 'Available for freelance',
        'hero.title': 'AI <span>Engineer</span><br>Professional',
        'hero.subtitle': 'I build robust AI and machine learning systems using Python, TensorFlow, and PyTorch.<br>I turn data into real intelligence with clean code and high performance.',
        'hero.btn.projects': 'View my work',
        'hero.btn.contact': 'Contact me',
        'about.title': 'Who am I?',
        'about.subtitle': 'An AI engineer passionate about building advanced AI systems',
        'about.name': 'Alaa Karam',
        'about.p1': 'AI Engineer specialized in Machine Learning and Deep Learning, with strong experience designing and building AI models for computer vision, natural language processing, and recommender systems. I focus on clean, scalable Python code using modern AI frameworks.',
        'about.p2': 'I enjoy analyzing data and turning it into smart models that solve real problems. Always excited to learn and keep up with the latest research in AI.',
        'stats.years': 'Years of experience',
        'stats.projects': 'AI projects',
        'stats.models': 'Published models',
        'highlights.title': 'What I offer',
        'highlights.subtitle': '3 quick highlights about how I work',
        'highlights.h1': 'Fast and lightweight solutions',
        'highlights.p1': 'I care about performance and UX, delivering elegant results without slowing your site down.',
        'highlights.h2': 'Accurate, scalable models',
        'highlights.p2': 'From training to deployment: clean code, measurable results, and reproducible ML experiments.',
        'highlights.h3': 'Quality and reliability',
        'highlights.p3': 'Stability, documentation, and versioning—so your project stays dependable.',
        'skills.title': 'Technical skills',
        'skills.subtitle': 'My favorite tools for building great AI',
        'projects.title': 'Projects',
        'projects.subtitle': 'Some of my recent AI work',
        'contact.title': 'Get in touch',
        'contact.subtitle': 'Have an AI project idea? Let’s talk!',
        'contact.h3': 'Ready to work with you!',
        'contact.p1': 'Whether you have a new AI project or need to improve an existing model, I’m here to help turn your ideas into real AI.',
        'contact.location': 'Egypt (open to relocation)',
        'form.name': 'Name',
        'form.email': 'Email',
        'form.subject': 'Subject',
        'form.message': 'Message...',
        'form.submit': 'Send message',
        'footer.love': 'Made with all love',
        'footer.rights': 'All rights reserved © 2026 | Alaa Karam'
    }
};

function applyLang(lang) {
    window.__i18nLang = lang;
    const isEn = lang === 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
    document.title = I18N[lang].title;

    // Toggle button label
    const langText = document.querySelector('.lang-text');
    if (langText) langText.textContent = isEn ? 'AR' : 'EN';

    // Update text nodes
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const value = I18N[lang][key];
        if (typeof value === 'string') el.innerHTML = value;
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const value = I18N[lang][key];
        if (typeof value === 'string') el.setAttribute('placeholder', value);
    });

    // Keep theme label consistent with selected language
    const themeText = document.querySelector('.toggle-text');
    if (themeText) {
        const isCute = document.body.classList.contains('cute-mode');
        themeText.textContent = isCute ? (isEn ? 'Night mode' : 'الوضع الليلي') : (isEn ? 'Cute mode' : 'الوضع اللطيف');
    }

    localStorage.setItem('lang', lang);
}

function toggleLang() {
    const current = localStorage.getItem('lang') || 'ar';
    applyLang(current === 'ar' ? 'en' : 'ar');
}

applyLang(localStorage.getItem('lang') || 'ar');

// =============================================
//  SCROLL ANIMATIONS
// =============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            const skillFills = entry.target.querySelectorAll('.skill-level-fill');
            skillFills.forEach(fill => {
                fill.style.width = fill.getAttribute('data-width');
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    scrollObserver.observe(el);
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// =============================================
//  BACK TO TOP BUTTON
// =============================================
const toTopBtn = document.getElementById('toTopBtn');
const toggleToTop = () => {
    if (!toTopBtn) return;
    if (window.scrollY > 420) toTopBtn.classList.add('show');
    else toTopBtn.classList.remove('show');
};

if (toTopBtn) {
    toTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
        nav.style.boxShadow = 'none';
    }
    toggleToTop();
});

toggleToTop();
