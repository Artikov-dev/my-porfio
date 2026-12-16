import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'en' | 'uz' | 'ru';

interface I18nContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string; // basic translation helper
}

const I18nContext = createContext<I18nContextProps | undefined>(undefined);

// Define basic static translations here if needed
const translations = {
  en: {
    home: 'Home',
    welcome: 'Welcome',
    projects: 'Projects',
    blog: 'Blog',
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    contact: 'Contact',
    
    // Hero
    hero_title1: 'Full Stack',
    hero_title2: 'Web Developer',
    hero_subtitle: 'I specialize in building responsive frontend interfaces and scalable backend systems using modern JavaScript technologies. My goal is to create clean, efficient, and impactful digital solutions.',
    explore_projects: 'Explore Projects',
    view_resume: 'View Resume',
    download_cv: 'Download CV',
    resume_no_preview: 'The preview isn’t available in this browser. Open or download the PDF to view the resume.',
    resume_open: 'Open PDF',
    resume_back: 'Back to portfolio',
    resume_language: 'CV language',
    resume_contacts: 'Contacts',
    resume_loading: 'Loading CV…',
    resume_page: 'CV page {n}',
    
    // Blog & Modal
    quick_read: 'Quick Read',
    min_read: 'min read',
    views: 'views',
    share: 'Share',
    copied: 'Link copied to clipboard!',
    close: 'Close',
    published_on: 'Published on',
    
    // About
    about_me: 'About Me',
    about_p1: 'I am a passionate Full Stack Developer with a strong interest in building modern, responsive, and user-friendly web applications. My primary technologies include HTML, CSS, JavaScript, TypeScript, React, Tailwind CSS, Node.js, Express.js, and MongoDB. I enjoy transforming ideas into real-world digital products while continuously learning new technologies and improving my development skills.',
    about_p2: 'I have experience developing both frontend and backend applications, creating REST APIs, implementing authentication systems, integrating third-party APIs, and designing responsive user interfaces. I focus on writing clean, maintainable, and scalable code while following modern development practices such as Git version control, component-based architecture, and responsive design principles.',
    about_p3: 'My goal is to become a highly skilled software engineer by working on challenging projects, collaborating with talented teams, and continuously expanding my knowledge. I am always eager to learn, solve complex problems, and build applications that provide meaningful value and excellent user experiences.',
    
    // Skills
    tech_stack: 'Tech Stack',
    skills_title: 'Skills & Expertise',
    frontend_dev: 'Frontend Development',
    backend_eng: 'Backend Engineering',
    arch_devops: 'Architecture & DevOps',
    
    // Experience
    work_experience: 'Experience',
    exp1_role: 'Frontend Developer',
    exp1_comp: 'Lova Company',
    exp1_desc: 'Contributed to the development of responsive web applications by building reusable UI components with HTML, CSS, JavaScript, and React. Worked closely with backend developers to integrate REST APIs, optimize application performance, and improve user experience while collaborating in an agile team environment.',
    exp2_role: 'Frontend Mentor',
    exp2_comp: 'PDP Junior',
    exp2_desc: 'Mentored more than 20 students in frontend development, teaching HTML, CSS, JavaScript, and modern web development practices. Guided students through project-based learning, strengthened their problem-solving skills, and supported them in building real-world applications.',
    exp3_role: 'Frontend Developer',
    exp3_comp: 'MohirLab Inc.',
    exp3_desc: 'Developed and maintained modern web applications using React, TypeScript, and JavaScript. Implemented reusable components, integrated REST APIs, fixed bugs, optimized application performance, and collaborated with cross-functional teams to deliver scalable solutions.',
    exp4_role: 'Quality Control Specialist',
    exp4_comp: 'PDP University',
    exp4_desc: 'Worked in the Education Quality Control Department, monitoring academic processes, preparing analytical reports, and contributing to improvements in internal educational systems through data analysis and quality assurance activities.',
    exp5_role: 'Frontend Developer Intern',
    exp5_comp: 'Anorbank',
    exp5_desc: 'Completed a Frontend Developer internship, taking part in the development of the bank\'s digital products and improving user interfaces.',
    exp6_role: 'Teacher',
    exp6_comp: 'ALTIORA ACADEMY',
    exp6_desc: 'Teaching students at ALTIORA ACADEMY.',
    exp7_role: 'Teacher',
    exp7_comp: 'AL BERUNIY Linguistics (ABIS School)',
    exp7_desc: 'Teaching students at AL BERUNIY Linguistics ABIS School.',
    
    // Contact
    get_in_touch: 'Get In Touch',
    contact_desc: 'Whether you have a question or want to discuss a complex architecture problem, my inbox is always open. Connect with me on your favorite platform!',
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    send_message: 'Send Message',
    
    // Projects Preview
    featured_eng: 'My Projects',
    featured_desc: 'A selection of recent web applications and systems I have developed.',
    view_all_projects: 'View All Projects',
    view_online: 'Live Demo',
    view_github: 'Source Code',
    
    // Resume / CV
    cv_title1: 'My',
    cv_title2: 'CV',
    
    // Github Activity
    github_title: 'Open Source Contributions',
    github_days: 'Days I Code',
    github_desc: 'Consistent efforts build great products. Here is a snapshot of my daily coding activity on GitHub.',
    
    // 3D Workspace Room
    workspace_badge: 'Interactive 3D Experience',
    workspace_title: 'Virtual Developer Workspace',
    workspace_desc: 'Explore my virtual high-performance coding setup in 3D. Click objects to interact, switch RGB lighting, and change room moods.',
    workspace_nav: '3D Room',

    // Live chat & music player
    chat_title: 'Live Chat',
    chat_welcome: 'Hi {name}! How can I help you today?',
    chat_not_delivered: 'Not delivered — please try again',
    viewing_now: 'viewing now',
    error_title: 'Oops! Something went wrong.',
    error_text: 'Sorry, an unexpected error occurred. Please reload the page or go back to the home page.',
    error_reload: 'Reload',
    error_home: 'Home page',
    term_welcome: 'Welcome to Roma OS v2.0.0',
    term_help_hint: 'Type "help" to see available commands.',
    term_help_whoami: 'Display my short bio',
    term_help_skills: 'List my technical skills',
    term_help_projects: 'Go to projects page',
    term_help_resume: 'View my interactive resume',
    term_help_clear: 'Clear the terminal',
    term_help_exit: 'Close the terminal',
    term_not_found: 'command not found: {cmd}. Type "help" for a list of commands.',
    term_open: 'Open terminal (~)',
    term_close: 'Close terminal',
    chat_reply_time: 'I usually reply within a few minutes',
    chat_enter_name: 'Enter your name to start',
    chat_your_name: 'Your Name',
    chat_start: 'Start Chatting',
    chat_placeholder: 'Type a message...',
    chat_open: 'Open live chat',
    chat_close: 'Close live chat',
    chat_send: 'Send message',

    home_seo_title: "Full-Stack Engineer",
    hero_tw1: "I build high-performance web systems",
    hero_tw2: "I specialize in React & Node.js",
    hero_tw3: "Let's build something amazing",
    blog_badge: "Engineering & Architecture",
    present: "Present",
    form_title: "Or send me a message",
    form_name: "Your name",
    form_email: "Email",
    form_subject: "Subject (optional)",
    form_message: "Message",
    form_send: "Send message",
    form_success: "Thanks! Your message has been sent — I'll reply soon.",
    form_error: "Message could not be sent. Please try again or email me directly.",
    form_rate_limited: "Too many messages. Please try again later.",
    music_play: 'Play music',
    music_pause: 'Pause music',
    music_mute: 'Mute',
    music_unmute: 'Unmute',

    // UI/UX refresh
    eyebrow_about: "About",
    eyebrow_workspace: "Playground",
    eyebrow_skills: "Stack",
    eyebrow_github: "Activity",
    eyebrow_experience: "Career",
    eyebrow_projects: "Work",
    eyebrow_contact: "Contact",
    hero_location: "Tashkent, Uzbekistan",
    hero_lead: "I build fast, reliable web applications — from React interfaces to Node.js APIs and PostgreSQL databases.",
    stat_years: "years of experience",
    stat_teams: "teams & companies",
    stat_projects: "projects in portfolio",
    about_title: "About Me",
    fact_location: "Location",
    fact_now: "Currently",
    fact_focus: "Focus",
    fact_focus_val: "Full-stack web: React, TypeScript, Node.js",
    fact_cv: "Resume",
    skills_desc: "The tools I build with, grouped by how often I use them.",
    skills_daily: "Daily drivers",
    skills_confident: "Confident",
    skills_familiar: "Working knowledge",
    exp_current: "Now",
    exp_desc: "Where I have worked and what I did there.",
    project_featured: "Featured",
    project_details: "Details",
    project_back: "All projects",
    project_all: "All",
    project_not_found: "Project not found",
    project_about: "About the project",
    project_stack: "Tech stack",
    project_links: "Links",
    projects_page_desc: "Web applications and systems I have designed and built.",
    projects_empty: "No projects use this technology yet.",
    copy_email: "Copy email",
    email_copied: "Email copied!",
    contact_or: "Or message me directly",
    form_sent_title: "Message sent!",
    form_sent_text: "Thanks for reaching out — I'll get back to you soon.",
    form_send_another: "Send another message",
    footer_cta: "Have a project in mind?",
    footer_cta_btn: "Let's talk",
    footer_rights: "All rights reserved.",
    footer_time: "Tashkent",
    footer_built: "Built with React, TypeScript & Tailwind CSS",
    footer_nav: "Navigation",
    footer_social: "Elsewhere",
    sound_on: "Turn interface sounds on",
    sound_off: "Turn interface sounds off",
    blog_desc: "Practical engineering articles on full-stack architecture, performance, and modern web systems.",
    nf_title: "Page not found",
    nf_desc: "The page you are looking for does not exist or has been moved.",
    nf_back: "Back to home",
    nf_cmd: "command not found",
    code_copy: "Copy",
    code_copied: "Copied",
    workspace_load: "Open the 3D room",
    workspace_load_hint: "Interactive WebGL scene (~1 MB) — loads when you tap.",
    github_follow: "Follow",
    github_contrib: "Contribution calendar",
    skip_to_content: "Skip to content",
    resume: "Resume"
  },
  uz: {
    home: 'Asosiy',
    welcome: 'Xush kelibsiz',
    projects: 'Loyihalar',
    blog: 'Blog',
    about: 'Men Haqimda',
    skills: 'Ko\'nikmalar',
    experience: 'Tajriba',
    contact: 'Aloqa',
    
    // Hero
    hero_title1: 'Full Stack',
    hero_title2: 'Veb Dasturchi',
    hero_subtitle: 'Men zamonaviy JavaScript texnologiyalaridan foydalangan holda moslashuvchan frontend interfeyslari va kengayishga moyil backend tizimlarini yaratishga ixtisoslashganman. Mening maqsadim — toza, samarali va ta\'sirchan raqamli yechimlar yaratishdir.',
    explore_projects: 'Loyihalarni Ko\'rish',
    view_resume: 'Rezyumeni Ko\'rish',
    download_cv: 'CV Yuklab Olish',
    resume_no_preview: 'Bu brauzerda oldindan ko‘rish imkoni yo‘q. Rezyumeni ko‘rish uchun PDF faylni oching yoki yuklab oling.',
    resume_open: 'PDF ni ochish',
    resume_back: 'Portfolioga qaytish',
    resume_language: 'CV tili',
    resume_contacts: 'Kontaktlar',
    resume_loading: 'CV yuklanmoqda…',
    resume_page: 'CV, {n}-sahifa',
    
    // Blog & Modal
    quick_read: 'Tezkor O\'qish',
    min_read: 'daqiqalik mutolaa',
    views: 'ko\'rishlar',
    share: 'Ulashish',
    copied: 'Havola nusxalandi!',
    close: 'Yopish',
    published_on: 'Chop etilgan sana',
    
    // About
    about_me: 'Men Haqimda',
    about_p1: 'Men zamonaviy, moslashuvchan va qulay veb-ilovalarni yaratishga qiziqishi baland, o\'z kasbiga ishtiyoqmand Full Stack dasturchiman. Asosiy texnologiyalarim HTML, CSS, JavaScript, TypeScript, React, Tailwind CSS, Node.js, Express.js va MongoDB ni o\'z ichiga oladi. Yangi texnologiyalarni doimiy o\'rganish va o\'z mahoratimni oshirish orqali g\'oyalarni haqiqiy raqamli mahsulotlarga aylantirishdan zavq olaman.',
    about_p2: 'Menda frontend va backend ilovalarini ishlab chiqish, REST API\'lar yaratish, autentifikatsiya tizimlarini joriy etish, uchinchi tomon API\'larini integratsiya qilish va moslashuvchan foydalanuvchi interfeyslarini loyihalash bo\'yicha tajriba mavjud. Men Git versiya nazorati, komponentli arxitektura va moslashuvchan dizayn tamoyillari kabi zamonaviy dasturlash amaliyotlariga rioya qilgan holda, toza, qo\'llab-quvvatlanadigan va kengaytirilishi oson bo\'lgan kod yozishga asosiy e\'tiborni qarataman.',
    about_p3: 'Mening maqsadim — murakkab loyihalarda ishlash, iqtidorli jamoalar bilan hamkorlik qilish va bilimlarimni doimiy ravishda kengaytirish orqali yuqori malakali dasturiy ta\'minot muhandisi bo\'lish. Men har doim o\'rganishga, murakkab muammolarni hal qilishga va foydalanuvchilarga foydali hamda ajoyib tajriba taqdim etadigan ilovalarni qurishga tayyorman.',
    
    // Skills
    tech_stack: 'Texnologiyalar',
    skills_title: 'Ko\'nikmalar va Malaka',
    frontend_dev: 'Frontend Dasturlash',
    backend_eng: 'Backend Muhandisligi',
    arch_devops: 'Arxitektura va DevOps',
    
    // Experience
    work_experience: 'Tajriba',
    exp1_role: 'Frontend Dasturchi',
    exp1_comp: 'Lova Company',
    exp1_desc: 'HTML, CSS, JavaScript va React yordamida qayta foydalaniladigan UI komponentlarini yaratish orqali moslashuvchan veb-ilovalarni ishlab chiqishga hissa qo\'shdim. Agile jamoa muhitida REST API\'larni integratsiya qilish, ilova tezligini optimallashtirish va foydalanuvchi tajribasini yaxshilash uchun backend dasturchilar bilan yaqindan hamkorlik qildim.',
    exp2_role: 'Frontend Mentor',
    exp2_comp: 'PDP Junior',
    exp2_desc: '20 dan ortiq o\'quvchilarga frontend dasturlash bo\'yicha ustozlik qildim, HTML, CSS, JavaScript va zamonaviy veb-dasturlash amaliyotlarini o\'rgatdim. O\'quvchilarni loyihaga asoslangan ta\'lim orqali yo\'naltirdim, ularning muammolarni hal qilish ko\'nikmalarini mustahkamladim va haqiqiy loyihalarni yaratishda qo\'llab-quvvatladim.',
    exp3_role: 'Frontend Dasturchi',
    exp3_comp: 'MohirLab Inc.',
    exp3_desc: 'React, TypeScript va JavaScript yordamida zamonaviy veb-ilovalarni ishlab chiqdim va qo\'llab-quvvatladim. Qayta foydalaniladigan komponentlarni joriy qildim, REST API\'larni integratsiya qildim, xatolarni tuzatdim, ilova samaradorligini optimallashtirdim va kengaytirilishi oson bo\'lgan yechimlarni taqdim etish uchun jamoalar bilan hamkorlik qildim.',
    exp4_role: 'Sifat Nazorati Mutaxassisi',
    exp4_comp: 'PDP University',
    exp4_desc: 'Ta\'lim sifatini nazorat qilish bo\'limida ishladim, akademik jarayonlarni monitoring qildim, tahliliy hisobotlar tayyorladim hamda ma\'lumotlarni tahlil qilish va sifat kafolati faoliyati orqali ichki ta\'lim tizimlarini takomillashtirishga hissa qo\'shdim.',
    exp5_role: 'Frontend Dasturchi (Stajyor)',
    exp5_comp: 'Anorbank',
    exp5_desc: 'Frontend dasturchi sifatida stajirovka o\'tadim, bankning raqamli mahsulotlarini rivojlantirish hamda foydalanuvchi interfeyslarini yaxshilashda ishtirok etdim.',
    exp6_role: 'Ustoz',
    exp6_comp: 'ALTIORA ACADEMY',
    exp6_desc: 'ALTIORA ACADEMY\'da o\'quvchilarga dars beraman.',
    exp7_role: 'Ustoz',
    exp7_comp: 'AL BERUNIY Linguistics (ABIS School)',
    exp7_desc: 'AL BERUNIY Linguistics ABIS School\'da o\'quvchilarga dars beraman.',
    
    // Contact
    get_in_touch: 'Bog\'lanish',
    contact_desc: 'Savollaringiz bo\'lsa yoki murakkab arxitektura muammosini muhokama qilmoqchi bo\'lsangiz, men doim ochiqman. O\'zingizga qulay platformada men bilan bog\'laning!',
    name: 'Ism',
    email: 'Elektron pochta',
    subject: 'Mavzu',
    message: 'Xabar',
    send_message: 'Xabarni Jo\'natish',
    
    // Projects Preview
    featured_eng: 'Mening Loyihalarim',
    featured_desc: 'Men yaratgan so\'nggi veb-ilovalar va tizimlarning ayrimlari bilan tanishing.',
    view_all_projects: 'Barcha Loyihalarni Ko\'rish',
    view_online: 'Saytni Ko\'rish',
    view_github: 'Kodni Ko\'rish',
    
    // Resume / CV
    cv_title1: 'Mening',
    cv_title2: 'CV yim',
    
    // Github Activity
    github_title: 'Ochiq Kodga Hissa (Open Source)',
    github_days: 'Dasturlash Kunlarim',
    github_desc: 'Doimiy intilish buyuk mahsulotlarni yaratadi. Bu yerda GitHub dagi kunlik dasturlash faolligim aks etgan.',
    
    // 3D Workspace Room
    workspace_badge: 'Interaktiv 3D Tajriba',
    workspace_title: 'Virtual Dasturchi Xonasi',
    workspace_desc: 'Mening 3D virtual ish joyimni kashf eting. Obyektlarni bosib interaktiv boshqaring, RGB chiroqlarni va xona muhitini o\'zgartiring.',
    workspace_nav: '3D Xona',

    // Live chat & music player
    chat_title: 'Jonli chat',
    chat_welcome: 'Salom, {name}! Sizga qanday yordam bera olaman?',
    chat_not_delivered: 'Yetkazilmadi — qayta urinib ko\'ring',
    viewing_now: 'hozir saytda',
    error_title: 'Voy! Nimadir xato ketdi.',
    error_text: 'Kechirasiz, kutilmagan xatolik yuz berdi. Sahifani yangilang yoki bosh sahifaga qayting.',
    error_reload: 'Yangilash',
    error_home: 'Bosh sahifa',
    term_welcome: 'Roma OS v2.0.0 ga xush kelibsiz',
    term_help_hint: 'Buyruqlar ro\'yxati uchun "help" deb yozing.',
    term_help_whoami: 'Qisqacha men haqimda',
    term_help_skills: 'Texnik ko\'nikmalarim',
    term_help_projects: 'Loyihalar sahifasiga o\'tish',
    term_help_resume: 'Interaktiv rezyume',
    term_help_clear: 'Terminalni tozalash',
    term_help_exit: 'Terminalni yopish',
    term_not_found: 'buyruq topilmadi: {cmd}. Ro\'yxat uchun "help" deb yozing.',
    term_open: 'Terminalni ochish (~)',
    term_close: 'Terminalni yopish',
    chat_reply_time: 'Odatda bir necha daqiqada javob beraman',
    chat_enter_name: 'Boshlash uchun ismingizni kiriting',
    chat_your_name: 'Ismingiz',
    chat_start: 'Suhbatni boshlash',
    chat_placeholder: 'Xabar yozing...',
    chat_open: 'Jonli chatni ochish',
    chat_close: 'Jonli chatni yopish',
    chat_send: 'Xabarni yuborish',

    home_seo_title: "Full-Stack Dasturchi",
    hero_tw1: "Yuqori unumdor veb-tizimlar yarataman",
    hero_tw2: "React va Node.js bo'yicha mutaxassisman",
    hero_tw3: "Keling, ajoyib narsa yarataylik",
    blog_badge: "Muhandislik va Arxitektura",
    present: "Hozirgacha",
    form_title: "Yoki menga xabar yuboring",
    form_name: "Ismingiz",
    form_email: "Email",
    form_subject: "Mavzu (ixtiyoriy)",
    form_message: "Xabar",
    form_send: "Yuborish",
    form_success: "Rahmat! Xabaringiz yuborildi — tez orada javob beraman.",
    form_error: "Xabar yuborilmadi. Qayta urinib ko'ring yoki to'g'ridan-to'g'ri emailga yozing.",
    form_rate_limited: "Juda ko'p xabar yuborildi. Keyinroq urinib ko'ring.",
    music_play: 'Musiqani yoqish',
    music_pause: "Musiqani to'xtatish",
    music_mute: "Ovozni o'chirish",
    music_unmute: 'Ovozni yoqish',

    // UI/UX refresh
    eyebrow_about: "Men haqimda",
    eyebrow_workspace: "Playground",
    eyebrow_skills: "Stack",
    eyebrow_github: "Faollik",
    eyebrow_experience: "Karyera",
    eyebrow_projects: "Ishlar",
    eyebrow_contact: "Aloqa",
    hero_location: "Toshkent, O'zbekiston",
    hero_lead: "Tez va ishonchli veb-ilovalar yarataman — React interfeyslaridan Node.js API va PostgreSQL bazalarigacha.",
    stat_years: "yillik tajriba",
    stat_teams: "jamoa va kompaniya",
    stat_projects: "portfoliodagi loyiha",
    about_title: "Men Haqimda",
    fact_location: "Joylashuv",
    fact_now: "Hozir",
    fact_focus: "Yo'nalish",
    fact_focus_val: "Full-stack veb: React, TypeScript, Node.js",
    fact_cv: "Rezyume",
    skills_desc: "Ishlatadigan texnologiyalarim — qanchalik tez-tez qo'llashimga qarab guruhlangan.",
    skills_daily: "Har kuni ishlataman",
    skills_confident: "Bemalol ishlayman",
    skills_familiar: "Tanishman",
    exp_current: "Hozir",
    exp_desc: "Qayerlarda ishlaganim va nima qilganim.",
    project_featured: "Asosiy loyiha",
    project_details: "Batafsil",
    project_back: "Barcha loyihalar",
    project_all: "Barchasi",
    project_not_found: "Loyiha topilmadi",
    project_about: "Loyiha haqida",
    project_stack: "Texnologiyalar",
    project_links: "Havolalar",
    projects_page_desc: "Men loyihalagan va yaratgan veb-ilovalar va tizimlar.",
    projects_empty: "Bu texnologiya bilan hali loyiha yo'q.",
    copy_email: "Emailni nusxalash",
    email_copied: "Email nusxalandi!",
    contact_or: "Yoki to'g'ridan-to'g'ri yozing",
    form_sent_title: "Xabar yuborildi!",
    form_sent_text: "Murojaatingiz uchun rahmat — tez orada javob beraman.",
    form_send_another: "Yana xabar yuborish",
    footer_cta: "Loyihangiz bormi?",
    footer_cta_btn: "Gaplashamiz",
    footer_rights: "Barcha huquqlar himoyalangan.",
    footer_time: "Toshkent",
    footer_built: "React, TypeScript va Tailwind CSS bilan yaratilgan",
    footer_nav: "Navigatsiya",
    footer_social: "Ijtimoiy tarmoqlar",
    sound_on: "Interfeys tovushlarini yoqish",
    sound_off: "Interfeys tovushlarini o'chirish",
    blog_desc: "Dasturlash, arxitektura, yuqori unumdorlik va yangi texnologiyalar bo'yicha amaliy maqolalar.",
    nf_title: "Sahifa topilmadi",
    nf_desc: "Kechirasiz, siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan.",
    nf_back: "Asosiy sahifaga qaytish",
    nf_cmd: "buyruq topilmadi",
    code_copy: "Nusxalash",
    code_copied: "Nusxalandi",
    workspace_load: "3D xonani ochish",
    workspace_load_hint: "Interaktiv WebGL sahna (~1 MB) — bosganingizda yuklanadi.",
    github_follow: "Kuzatish",
    github_contrib: "Faollik kalendari",
    skip_to_content: "Asosiy kontentga o'tish",
    resume: "Rezyume"
  },
  ru: {
    home: 'Главная',
    welcome: 'Добро пожаловать',
    projects: 'Проекты',
    blog: 'Блог',
    about: 'Обо мне',
    skills: 'Навыки',
    experience: 'Опыт',
    contact: 'Контакты',
    
    // Hero
    hero_title1: 'Full Stack',
    hero_title2: 'Веб-разработчик',
    hero_subtitle: 'Я специализируюсь на создании адаптивных frontend-интерфейсов и масштабируемых backend-систем с использованием современных JavaScript-технологий. Моя цель — создавать чистые, эффективные и впечатляющие цифровые решения.',
    explore_projects: 'Смотреть Проекты',
    view_resume: 'Смотреть Резюме',
    download_cv: 'Скачать Резюме',
    resume_no_preview: 'Предпросмотр недоступен в этом браузере. Откройте или скачайте PDF, чтобы посмотреть резюме.',
    resume_open: 'Открыть PDF',
    resume_back: 'Назад к портфолио',
    resume_language: 'Язык резюме',
    resume_contacts: 'Контакты',
    resume_loading: 'Загрузка резюме…',
    resume_page: 'Резюме, страница {n}',
    
    // Blog & Modal
    quick_read: 'Быстрое Чтение',
    min_read: 'мин чтения',
    views: 'просмотров',
    share: 'Поделиться',
    copied: 'Ссылка скопирована!',
    close: 'Закрыть',
    published_on: 'Опубликовано',
    
    // About
    about_me: 'Обо мне',
    about_p1: 'Я страстный Full Stack разработчик с сильным интересом к созданию современных, адаптивных и удобных веб-приложений. Мои основные технологии включают HTML, CSS, JavaScript, TypeScript, React, Tailwind CSS, Node.js, Express.js и MongoDB. Мне нравится превращать идеи в реальные цифровые продукты, постоянно изучая новые технологии и совершенствуя свои навыки разработки.',
    about_p2: 'У меня есть опыт разработки как frontend, так и backend приложений, создания REST API, внедрения систем аутентификации, интеграции сторонних API и проектирования адаптивных пользовательских интерфейсов. Я сосредотачиваюсь на написании чистого, поддерживаемого и масштабируемого кода, следуя современным практикам разработки, таким как контроль версий Git, компонентная архитектура и принципы адаптивного дизайна.',
    about_p3: 'Моя цель — стать высококвалифицированным инженером-программистом, работая над сложными проектами, сотрудничая с талантливыми командами и постоянно расширяя свои знания. Я всегда стремлюсь учиться, решать сложные проблемы и создавать приложения, которые приносят реальную пользу и обеспечивают отличный пользовательский опыт.',
    
    // Skills
    tech_stack: 'Технологии',
    skills_title: 'Навыки и Экспертиза',
    frontend_dev: 'Frontend Разработка',
    backend_eng: 'Backend Инженерия',
    arch_devops: 'Архитектура и DevOps',
    
    // Experience
    work_experience: 'Опыт',
    exp1_role: 'Frontend Разработчик',
    exp1_comp: 'Lova Company',
    exp1_desc: 'Внес вклад в разработку адаптивных веб-приложений путем создания переиспользуемых UI-компонентов с помощью HTML, CSS, JavaScript и React. Тесно сотрудничал с backend-разработчиками для интеграции REST API, оптимизации производительности приложений и улучшения пользовательского опыта в гибкой командной среде (Agile).',
    exp2_role: 'Frontend Ментор',
    exp2_comp: 'PDP Junior',
    exp2_desc: 'Был наставником более 20 студентов по frontend-разработке, обучая HTML, CSS, JavaScript и современным практикам веб-разработки. Направлял студентов через проектное обучение, укреплял их навыки решения проблем и помогал в создании реальных приложений.',
    exp3_role: 'Frontend Разработчик',
    exp3_comp: 'MohirLab Inc.',
    exp3_desc: 'Разрабатывал и поддерживал современные веб-приложения с использованием React, TypeScript и JavaScript. Внедрял переиспользуемые компоненты, интегрировал REST API, исправлял ошибки, оптимизировал производительность приложений и сотрудничал с кросс-функциональными командами для предоставления масштабируемых решений.',
    exp4_role: 'Специалист по Контролю Качества',
    exp4_comp: 'PDP University',
    exp4_desc: 'Работал в отделе контроля качества образования, контролируя академические процессы, подготавливая аналитические отчеты и внося вклад в улучшение внутренних образовательных систем посредством анализа данных и мероприятий по обеспечению качества.',
    exp5_role: 'Frontend-разработчик (Стажер)',
    exp5_comp: 'Anorbank',
    exp5_desc: 'Прошёл стажировку в качестве frontend-разработчика, участвовал в разработке цифровых продуктов банка и улучшении пользовательских интерфейсов.',
    exp6_role: 'Преподаватель',
    exp6_comp: 'ALTIORA ACADEMY',
    exp6_desc: 'Преподаю в ALTIORA ACADEMY.',
    exp7_role: 'Преподаватель',
    exp7_comp: 'AL BERUNIY Linguistics (ABIS School)',
    exp7_desc: 'Преподаю в AL BERUNIY Linguistics ABIS School.',
    
    // Contact
    get_in_touch: 'Связаться',
    contact_desc: 'Если у вас есть вопрос или вы хотите обсудить сложную архитектурную задачу, я всегда открыт. Свяжитесь со мной на вашей любимой платформе!',
    name: 'Имя',
    email: 'Email',
    subject: 'Тема',
    message: 'Сообщение',
    send_message: 'Отправить',
    
    // Projects Preview
    featured_eng: 'Мои Проекты',
    featured_desc: 'Ознакомьтесь с подборкой недавних веб-приложений и систем, которые я разработал.',
    view_all_projects: 'Смотреть Все Проекты',
    view_online: 'Посмотреть Сайт',
    view_github: 'Исходный Код',
    
    // Resume / CV
    cv_title1: 'Моё',
    cv_title2: 'Резюме',
    
    // Github Activity
    github_title: 'Вклад в Open Source',
    github_days: 'Дни Программирования',
    github_desc: 'Постоянные усилия создают отличные продукты. Вот снимок моей ежедневной активности на GitHub.',
    
    // 3D Workspace Room
    workspace_badge: 'Интерактивный 3D Опыт',
    workspace_title: 'Виртуальное Рабочее Пространство',
    workspace_desc: 'Исследуйте мое рабочее место в 3D. Нажимайте на объекты, меняйте RGB-подсветку и переключайте атмосферу комнаты.',
    workspace_nav: '3D Комната',

    // Live chat & music player
    chat_title: 'Онлайн-чат',
    chat_welcome: 'Привет, {name}! Чем могу помочь?',
    chat_not_delivered: 'Не доставлено — попробуйте ещё раз',
    viewing_now: 'сейчас на сайте',
    error_title: 'Ой! Что-то пошло не так.',
    error_text: 'Извините, произошла непредвиденная ошибка. Обновите страницу или вернитесь на главную.',
    error_reload: 'Обновить',
    error_home: 'Главная',
    term_welcome: 'Добро пожаловать в Roma OS v2.0.0',
    term_help_hint: 'Введите "help", чтобы увидеть список команд.',
    term_help_whoami: 'Коротко обо мне',
    term_help_skills: 'Мои технические навыки',
    term_help_projects: 'Перейти к проектам',
    term_help_resume: 'Интерактивное резюме',
    term_help_clear: 'Очистить терминал',
    term_help_exit: 'Закрыть терминал',
    term_not_found: 'команда не найдена: {cmd}. Введите "help" для списка команд.',
    term_open: 'Открыть терминал (~)',
    term_close: 'Закрыть терминал',
    chat_reply_time: 'Обычно отвечаю в течение нескольких минут',
    chat_enter_name: 'Введите имя, чтобы начать',
    chat_your_name: 'Ваше имя',
    chat_start: 'Начать чат',
    chat_placeholder: 'Введите сообщение...',
    chat_open: 'Открыть онлайн-чат',
    chat_close: 'Закрыть онлайн-чат',
    chat_send: 'Отправить сообщение',

    home_seo_title: "Full-Stack Разработчик",
    hero_tw1: "Создаю высокопроизводительные веб-системы",
    hero_tw2: "Специализируюсь на React и Node.js",
    hero_tw3: "Давайте создадим что-то крутое",
    blog_badge: "Инженерия и Архитектура",
    present: "Настоящее время",
    form_title: "Или напишите мне сообщение",
    form_name: "Ваше имя",
    form_email: "Email",
    form_subject: "Тема (необязательно)",
    form_message: "Сообщение",
    form_send: "Отправить",
    form_success: "Спасибо! Сообщение отправлено — скоро отвечу.",
    form_error: "Не удалось отправить сообщение. Попробуйте ещё раз или напишите на email.",
    form_rate_limited: "Слишком много сообщений. Попробуйте позже.",
    music_play: 'Включить музыку',
    music_pause: 'Поставить на паузу',
    music_mute: 'Выключить звук',
    music_unmute: 'Включить звук',

    // UI/UX refresh
    eyebrow_about: "Обо мне",
    eyebrow_workspace: "Playground",
    eyebrow_skills: "Стек",
    eyebrow_github: "Активность",
    eyebrow_experience: "Карьера",
    eyebrow_projects: "Работы",
    eyebrow_contact: "Контакты",
    hero_location: "Ташкент, Узбекистан",
    hero_lead: "Создаю быстрые и надёжные веб-приложения — от интерфейсов на React до API на Node.js и баз PostgreSQL.",
    stat_years: "опыт, лет",
    stat_teams: "команды и компании",
    stat_projects: "проекты в портфолио",
    about_title: "Обо мне",
    fact_location: "Город",
    fact_now: "Сейчас",
    fact_focus: "Направление",
    fact_focus_val: "Full-stack веб: React, TypeScript, Node.js",
    fact_cv: "Резюме",
    skills_desc: "Технологии, с которыми я работаю, — сгруппированы по тому, как часто я их использую.",
    skills_daily: "Использую каждый день",
    skills_confident: "Уверенно владею",
    skills_familiar: "Знаком",
    exp_current: "Сейчас",
    exp_desc: "Где я работал и чем занимался.",
    project_featured: "Главный проект",
    project_details: "Подробнее",
    project_back: "Все проекты",
    project_all: "Все",
    project_not_found: "Проект не найден",
    project_about: "О проекте",
    project_stack: "Технологии",
    project_links: "Ссылки",
    projects_page_desc: "Веб-приложения и системы, которые я спроектировал и разработал.",
    projects_empty: "Проектов с этой технологией пока нет.",
    copy_email: "Скопировать email",
    email_copied: "Email скопирован!",
    contact_or: "Или напишите напрямую",
    form_sent_title: "Сообщение отправлено!",
    form_sent_text: "Спасибо, что написали — скоро отвечу.",
    form_send_another: "Отправить ещё",
    footer_cta: "Есть идея проекта?",
    footer_cta_btn: "Давайте обсудим",
    footer_rights: "Все права защищены.",
    footer_time: "Ташкент",
    footer_built: "Сделано на React, TypeScript и Tailwind CSS",
    footer_nav: "Навигация",
    footer_social: "Соцсети",
    sound_on: "Включить звуки интерфейса",
    sound_off: "Выключить звуки интерфейса",
    blog_desc: "Практические статьи о веб-разработке, системной архитектуре и современных технологиях.",
    nf_title: "Страница не найдена",
    nf_desc: "Извините, такой страницы нет или она была перемещена.",
    nf_back: "Вернуться на главную",
    nf_cmd: "команда не найдена",
    code_copy: "Копировать",
    code_copied: "Скопировано",
    workspace_load: "Открыть 3D-комнату",
    workspace_load_hint: "Интерактивная WebGL-сцена (~1 МБ) — загрузится по нажатию.",
    github_follow: "Подписаться",
    github_contrib: "Календарь активности",
    skip_to_content: "Перейти к содержимому",
    resume: "Резюме"
  }
};

const SUPPORTED: Language[] = ['en', 'uz', 'ru'];

// A shared link (?lang=uz) first, then the saved choice, then the browser language, then English
const getInitialLanguage = (): Language => {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang') as Language | null;
    if (fromUrl && SUPPORTED.includes(fromUrl)) return fromUrl;
  } catch {
    // no window (tests / SSR)
  }
  try {
    const saved = localStorage.getItem('language') as Language | null;
    if (saved && SUPPORTED.includes(saved)) return saved;
  } catch {
    // storage blocked (private mode etc.)
  }
  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase() as Language;
  return SUPPORTED.includes(browser) ? browser : 'en';
};

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    try {
      localStorage.setItem('language', language);
    } catch {
      // ignore
    }
    // Screen readers and browser translation rely on the page language
    document.documentElement.lang = language;
    // Keep a ?lang= link in step with the language picked on the page, so it stays shareable
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang') && url.searchParams.get('lang') !== language) {
      url.searchParams.set('lang', language);
      window.history.replaceState(window.history.state, '', url);
    }
  }, [language]);

  const t = (key: string) => {
    // @ts-ignore
    return translations[language][key] || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used within an I18nProvider');
  return context;
};
