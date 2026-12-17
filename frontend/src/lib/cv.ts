// CV content that only exists on the CV (summary, education, skills, per-job bullet points).
// Jobs, dates, roles and companies come from lib/experience.ts + the site translations, so the
// site and the PDF can't disagree. After editing anything here, run `npm run cv` to rebuild
// the three PDFs (a test fails if they're out of date).
// No "@/" imports: Node (the generator script, tests) loads this file directly.

export type CvLanguage = 'en' | 'uz' | 'ru';

export interface CvContent {
  name: string;
  title: string;
  location: string;
  /** {years} is replaced with the computed number of years */
  summary: string[];
  labels: {
    summary: string;
    experience: string;
    education: string;
    skills: string;
    personal: string;
    present: string;
    month: [one: string, few: string, many: string];
    updated: string;
  };
  education: { school: string; degree: string; period: string; lines: string[] }[];
  skills: { label: string; items: string }[];
  personal: { title: string; text: string }[];
  /** Bullet points per job, keyed by the experience id ("exp3" for exp3_role / exp3_comp) */
  jobs: Record<string, string[]>;
}

export const CV_CONTACT = {
  phone: '+998 99 817 47 46',
  email: 'artikovrozik52@gmail.com',
  website: 'artikov.dev',
  github: 'Artikov-dev',
  linkedin: 'artikovdev',
};

export const CV: Record<CvLanguage, CvContent> = {
  en: {
    name: "Ro'zimuhammadkhon Artikov",
    title: 'Frontend / Full Stack Junior Developer',
    location: 'Tashkent, Uzbekistan',
    summary: [
      'I have more than {years} years of practical experience in frontend and backend development. I have confident knowledge of modern web technologies and frameworks and pay particular attention to building dynamic, responsive web applications.',
      'I have worked effectively in teams, led frontend work in small teams and actively taken part in building web applications. Hackathons taught me to make fast decisions and solve problems under tight time limits.',
      'I have broadened my knowledge of mobile development (Kotlin, Java) and backend technologies (FastAPI). Alongside development I teach programming, which sharpens my ability to explain complex topics clearly. I am open to learning, new ideas and professional growth.',
    ],
    labels: {
      summary: 'About me',
      experience: 'Work experience',
      education: 'Education',
      skills: 'Technical skills',
      personal: 'Personal skills',
      present: 'Present',
      month: ['month', 'months', 'months'],
      updated: 'Updated',
    },
    education: [
      {
        school: 'PDP University',
        degree: "Bachelor's degree (in progress)",
        period: 'September 2024 — Present',
        lines: [
          'Field of study: Information and Digital Technologies',
          'Specialization: Software Development and Programming (Full Stack Web Development)',
        ],
      },
    ],
    skills: [
      { label: 'Frontend', items: 'React, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Zustand, TanStack Query' },
      { label: 'Backend', items: 'Node.js, Express.js, REST APIs, FastAPI (basic)' },
      { label: 'Databases', items: 'PostgreSQL, MongoDB, SQL' },
      { label: 'Tools', items: 'Git, GitHub, Postman, responsive design' },
    ],
    personal: [
      { title: 'Teamwork and project management', text: 'Worked in small teams, including a six-person project team, coordinating work and building the frontend. Hackathons strengthened fast decision-making and solving complex tasks.' },
      { title: 'Leadership', text: 'Took part in organising the work process, coordinating tasks and making the team more efficient.' },
      { title: 'Teaching and mentoring', text: 'Taught more than 20 students the basics of programming and web development; now teaching at two schools.' },
      { title: 'Continuous learning', text: 'Constantly deepening my frontend (React, TypeScript) and backend (FastAPI) knowledge.' },
      { title: 'Mobile and cross-platform thinking', text: 'Learning the basics of mobile development (Kotlin, Java) for a broader view of cross-platform apps.' },
      { title: 'Clean architecture and performance', text: 'Practical experience applying Clean Architecture, optimising code and improving web app performance.' },
    ],
    jobs: {
      exp6: ['Teaching students at ALTIORA ACADEMY.'],
      exp7: ['Teaching students at AL BERUNIY Linguistics ABIS School.'],
      exp5: [
        'Worked with TanStack Query to manage server data and API requests.',
        'Took part in API integration and processing the received data on the client side.',
        'Handled asynchronous requests, loading states and error handling.',
        'Gained practical experience building frontend solutions in the banking sector.',
      ],
      exp4: [
        'Worked in the department of quality control of the educational process.',
        'Took part in monitoring academic processes and preparing analytical reports.',
        'Carried out analytical tasks aimed at improving internal educational systems.',
      ],
      exp3: [
        'Took part in developing web applications and supporting existing projects.',
        'Built and optimised user interfaces with React and JavaScript.',
        'Integrated APIs and ensured stable interaction between frontend and backend.',
        'Developed new features and fixed bugs together with the team.',
      ],
      exp2: [
        'Ran practical frontend development classes for more than 20 students.',
        'Taught project development with HTML, CSS and JavaScript.',
        'Helped students develop programming skills and solve practical tasks.',
      ],
      exp1: [
        'Built responsive user interfaces with HTML, CSS and JavaScript.',
        'Worked with backend APIs and integrated the frontend with server-side logic.',
        'Optimised existing functionality and improved application performance with the team.',
      ],
    },
  },

  uz: {
    name: "Ro'zimuhammadxon Artikov",
    title: 'Frontend / Full Stack Junior Developer',
    location: "Toshkent, O'zbekiston",
    summary: [
      "Frontend va backend dasturlash sohasida {years} yildan ortiq amaliy tajribaga egaman. Zamonaviy veb-texnologiyalar va freymvorklar bo'yicha ishonchli bilimga egaman, dinamik va moslashuvchan veb-ilovalar yaratishga alohida e'tibor qarataman.",
      "Jamoada samarali ishlash tajribasiga ega bo'ldim, kichik jamoalarda frontend jarayonlariga rahbarlik qildim va veb-ilovalarni ishlab chiqishda faol ishtirok etdim. Xakatonlar cheklangan vaqtda tez qaror qabul qilish va vazifalarni samarali hal qilishni o'rgatdi.",
      "Mobil dasturlash (Kotlin, Java) va backend texnologiyalari (FastAPI) bo'yicha bilimlarimni kengaytirdim. Dasturlash bilan birga dars beraman — bu murakkab mavzularni sodda tushuntirish ko'nikmamni oshiradi. O'rganishga, yangiliklarga va kasbiy o'sishga ochiqman.",
    ],
    labels: {
      summary: "O'zim haqimda",
      experience: 'Ish tajribasi',
      education: "Ta'lim",
      skills: "Texnik ko'nikmalar",
      personal: "Shaxsiy ko'nikmalar",
      present: 'hozirgacha',
      month: ['oy', 'oy', 'oy'],
      updated: 'Yangilangan',
    },
    education: [
      {
        school: 'PDP University',
        degree: "Bakalavriat (o'qish jarayonida)",
        period: 'Sentabr 2024 — hozirgacha',
        lines: [
          "Yo'nalish: Axborot va raqamli texnologiyalar",
          "Mutaxassislik: Dasturiy ta'minot ishlab chiqish va dasturlash (Full Stack Web Development)",
        ],
      },
    ],
    skills: [
      { label: 'Frontend', items: 'React, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Zustand, TanStack Query' },
      { label: 'Backend', items: "Node.js, Express.js, REST API, FastAPI (boshlang'ich)" },
      { label: "Ma'lumotlar bazalari", items: 'PostgreSQL, MongoDB, SQL' },
      { label: 'Vositalar', items: 'Git, GitHub, Postman, moslashuvchan dizayn' },
    ],
    personal: [
      { title: 'Jamoaviy ish va loyiha boshqaruvi', text: "Kichik jamoalarda, jumladan olti kishilik loyiha jamoasida ishladim, jarayonlarni muvofiqlashtirdim va frontend qismini yaratdim. Xakatonlar tez qaror qabul qilish ko'nikmamni mustahkamladi." },
      { title: 'Liderlik', text: 'Ish jarayonini tashkil etish, vazifalarni muvofiqlashtirish va jamoa samaradorligini oshirishda ishtirok etdim.' },
      { title: 'Ustozlik va bilim ulashish', text: "20 dan ortiq talabaga dasturlash va veb-dasturlash asoslarini o'rgatdim; hozir ikki maktabda dars beraman." },
      { title: "Uzluksiz o'rganish", text: 'Frontend (React, TypeScript) va backend (FastAPI) bilimlarimni doimiy oshirib boraman.' },
      { title: 'Mobil va kross-platforma tafakkuri', text: "Mobil dasturlash asoslarini (Kotlin, Java) o'rganmoqdaman." },
      { title: 'Toza arxitektura va unumdorlik', text: "Clean Architecture tamoyillarini qo'llash, kodni optimallashtirish va unumdorlikni oshirish bo'yicha amaliy tajribam bor." },
    ],
    jobs: {
      exp6: ["ALTIORA ACADEMY'da o'quvchilarga dars beraman."],
      exp7: ["AL BERUNIY Linguistics ABIS School'da o'quvchilarga dars beraman."],
      exp5: [
        "Server ma'lumotlarini boshqarish va API so'rovlari uchun TanStack Query bilan ishladim.",
        "API integratsiyasi va olingan ma'lumotlarni mijoz tomonida qayta ishlashda ishtirok etdim.",
        "Asinxron so'rovlar, yuklanish holatlari va xatoliklarni qayta ishlash bilan ishladim.",
        "Bank sohasida frontend yechimlarini ishlab chiqish bo'yicha amaliy tajriba oldim.",
      ],
      exp4: [
        "Ta'lim jarayoni sifatini nazorat qilish bo'limida ishladim.",
        'Akademik jarayonlar monitoringi va tahliliy hisobotlar tayyorlashda ishtirok etdim.',
        "Ichki ta'lim tizimlarini takomillashtirishga qaratilgan tahliliy vazifalarni bajardim.",
      ],
      exp3: [
        "Veb-ilovalarni ishlab chiqish va mavjud loyihalarni qo'llab-quvvatlashda ishtirok etdim.",
        'React va JavaScript yordamida foydalanuvchi interfeyslarini yaratdim va optimallashtirdim.',
        "API integratsiyasini amalga oshirdim, frontend va backend o'rtasida barqaror aloqani ta'minladim.",
        'Jamoa bilan yangi funksiyalarni ishlab chiqdim va xatoliklarni tuzatdim.',
      ],
      exp2: [
        "20 dan ortiq talaba uchun frontend bo'yicha amaliy mashg'ulotlar o'tkazdim.",
        "HTML, CSS va JavaScript yordamida loyihalar yaratishni o'rgatdim.",
        "Talabalarga dasturlash ko'nikmalarini rivojlantirish va amaliy masalalarni hal qilishda yordam berdim.",
      ],
      exp1: [
        'HTML, CSS va JavaScript yordamida moslashuvchan interfeyslar yaratdim.',
        'Backend API bilan ishladim va frontendni server mantiqi bilan integratsiya qildim.',
        'Jamoa bilan mavjud funksionallikni optimallashtirdim va unumdorlikni oshirdim.',
      ],
    },
  },

  ru: {
    name: "Ро'зимуҳаммадхон Артиков",
    title: 'Frontend / Full Stack Junior Developer',
    location: 'Ташкент, Узбекистан',
    summary: [
      'Имею более {years} лет практического опыта во frontend- и backend-разработке. Уверенно владею современными веб-технологиями и фреймворками, уделяю особое внимание созданию динамичных и адаптивных веб-приложений.',
      'Эффективно работал в командах, руководил frontend-процессами в небольших командах и активно участвовал в разработке веб-приложений. Хакатоны научили быстро принимать решения и решать задачи в условиях ограниченного времени.',
      'Расширил знания в мобильной разработке (Kotlin, Java) и backend-технологиях (FastAPI). Параллельно с разработкой преподаю программирование — это развивает умение просто объяснять сложные темы. Открыт к обучению, новому и профессиональному росту.',
    ],
    labels: {
      summary: 'Обо мне',
      experience: 'Опыт работы',
      education: 'Образование',
      skills: 'Технические навыки',
      personal: 'Личные навыки',
      present: 'настоящее время',
      month: ['месяц', 'месяца', 'месяцев'],
      updated: 'Обновлено',
    },
    education: [
      {
        school: 'PDP University',
        degree: 'Бакалавриат (в процессе обучения)',
        period: 'Сентябрь 2024 — настоящее время',
        lines: [
          'Направление: Информационные и цифровые технологии',
          'Специализация: Разработка программного обеспечения и программирование (Full Stack Web Development)',
        ],
      },
    ],
    skills: [
      { label: 'Frontend', items: 'React, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Zustand, TanStack Query' },
      { label: 'Backend', items: 'Node.js, Express.js, REST API, FastAPI (базовый уровень)' },
      { label: 'Базы данных', items: 'PostgreSQL, MongoDB, SQL' },
      { label: 'Инструменты', items: 'Git, GitHub, Postman, адаптивная вёрстка' },
    ],
    personal: [
      { title: 'Командная работа и управление проектами', text: 'Работал в небольших командах, включая проектную команду из шести человек: координировал процессы и разрабатывал frontend. Хакатоны укрепили навык быстрых решений.' },
      { title: 'Лидерские качества', text: 'Участвовал в организации рабочего процесса, координации задач и повышении эффективности команды.' },
      { title: 'Наставничество и передача знаний', text: 'Обучил более 20 студентов основам программирования и веб-разработки; сейчас преподаю в двух школах.' },
      { title: 'Непрерывное обучение', text: 'Постоянно углубляю знания во frontend (React, TypeScript) и backend (FastAPI).' },
      { title: 'Мобильная разработка', text: 'Изучаю основы мобильной разработки (Kotlin, Java) для более широкого понимания кроссплатформенных приложений.' },
      { title: 'Чистая архитектура и производительность', text: 'Практический опыт применения Clean Architecture, оптимизации кода и повышения производительности.' },
    ],
    jobs: {
      exp6: ['Преподаю в ALTIORA ACADEMY.'],
      exp7: ['Преподаю в AL BERUNIY Linguistics ABIS School.'],
      exp5: [
        'Работал с TanStack Query для управления серверными данными и API-запросами.',
        'Участвовал в интеграции API и обработке данных на стороне клиента.',
        'Работал с асинхронными запросами, состояниями загрузки и обработкой ошибок.',
        'Получил практический опыт разработки frontend-решений в банковской сфере.',
      ],
      exp4: [
        'Работал в отделе контроля качества образовательного процесса.',
        'Участвовал в мониторинге академических процессов и подготовке аналитических отчётов.',
        'Выполнял аналитические задачи по совершенствованию внутренних образовательных систем.',
      ],
      exp3: [
        'Участвовал в разработке веб-приложений и сопровождении существующих проектов.',
        'Создавал и оптимизировал пользовательские интерфейсы на React и JavaScript.',
        'Интегрировал API и обеспечивал стабильное взаимодействие frontend и backend.',
        'Вместе с командой разрабатывал новые функции и исправлял ошибки.',
      ],
      exp2: [
        'Проводил практические занятия по frontend-разработке для более чем 20 студентов.',
        'Обучал разработке проектов на HTML, CSS и JavaScript.',
        'Помогал студентам развивать навыки программирования и решать практические задачи.',
      ],
      exp1: [
        'Создавал адаптивные пользовательские интерфейсы на HTML, CSS и JavaScript.',
        'Работал с backend API и интегрировал frontend с серверной логикой.',
        'Вместе с командой оптимизировал функционал и повышал производительность приложений.',
      ],
    },
  },
};
