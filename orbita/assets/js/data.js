/* === Орбита · Мок-данные === */
window.MOCK = {
  // === Сотрудник (главный демо-юзер) ===
  user: {
    id: 'ivan',
    name: 'Иван Петров',
    initials: 'ИП',
    role: 'Senior Backend Engineer',
    grade: 14,
    department: 'ИТ-кластер · Backend',
    email: 'i.petrov@gazprom-neft.ru',
    targetRole: 'Тех-лид',
    activeCourses: 5,
    completedCourses: 12,
    achievements: 12,
    achievementsTotal: 40,
    gradeProgress: 65,
    nextGradeIn: 2,
    capsuleFill: 60,
    xp: 4280,
    consultationsUsed: 1,
    consultationsTotal: 5,
  },

  // === Скиллы сотрудника (для skill graph) ===
  // level: 0 (нет) - 5 (мастер)
  skills: [
    { id: 'python',     name: 'Python',         level: 5, group: 'backend' },
    { id: 'sysdes',     name: 'System Design',  level: 3, group: 'backend' },
    { id: 'arch',       name: 'Architecture',   level: 2, group: 'backend' },
    { id: 'devops',     name: 'DevOps',         level: 4, group: 'infra' },
    { id: 'cloud',      name: 'Cloud',          level: 3, group: 'infra' },
    { id: 'mentor',     name: 'Менторинг',      level: 1, group: 'soft' },
    { id: 'soft',       name: 'Soft Skills',    level: 2, group: 'soft' },
    { id: 'kafka',      name: 'Kafka',          level: 4, group: 'data' },
  ],

  // === Целевые роли и требуемые уровни ===
  targetRoles: {
    'Тех-лид': {
      duration: '8 месяцев',
      icon: 'ti-users-group',
      requirements: {
        python: 5, sysdes: 5, arch: 5, devops: 4,
        cloud: 4, mentor: 4, soft: 4, kafka: 3,
      },
      description: 'Технический лидер команды из 5–8 разработчиков. Отвечает за архитектуру, найм, развитие команды.',
      courses: [
        { id: 'c-arch', name: 'Системный дизайн на практике', duration: '6 нед.', impact: '+2 Architecture' },
        { id: 'c-ment', name: 'Менторство и обратная связь',  duration: '4 нед.', impact: '+2 Менторинг' },
        { id: 'c-soft', name: 'Soft skills для тех-лидов',    duration: '3 нед.', impact: '+1 Soft Skills' },
      ],
    },
    'Архитектор': {
      duration: '12 месяцев',
      icon: 'ti-building-bridge',
      requirements: {
        python: 4, sysdes: 5, arch: 5, devops: 5,
        cloud: 5, mentor: 3, soft: 3, kafka: 5,
      },
      description: 'Проектирует архитектуру крупных систем. Влияет на технические решения нескольких команд.',
      courses: [
        { id: 'c-arch', name: 'Архитектура корпоративных систем', duration: '8 нед.', impact: '+3 Architecture' },
        { id: 'c-cloud', name: 'Multi-cloud стратегии',           duration: '5 нед.', impact: '+2 Cloud' },
        { id: 'c-kafka', name: 'Event-driven архитектуры',        duration: '4 нед.', impact: '+1 Kafka' },
      ],
    },
    'Product Manager': {
      duration: '14 месяцев',
      icon: 'ti-target-arrow',
      requirements: {
        python: 2, sysdes: 3, arch: 2, devops: 2,
        cloud: 3, mentor: 4, soft: 5, kafka: 2,
      },
      description: 'Управляет продуктовой стратегией. Работает на стыке бизнеса, дизайна и разработки.',
      courses: [
        { id: 'c-pm',   name: 'Product Discovery & Delivery',  duration: '8 нед.', impact: '+3 Soft Skills' },
        { id: 'c-data', name: 'Product Analytics',             duration: '4 нед.', impact: '+2 Analytics' },
        { id: 'c-lead', name: 'Лидерство без формальной власти', duration: '6 нед.', impact: '+2 Менторинг' },
      ],
    },
    'Staff Engineer': {
      duration: '18 месяцев',
      icon: 'ti-trending-up',
      requirements: {
        python: 5, sysdes: 5, arch: 5, devops: 5,
        cloud: 5, mentor: 5, soft: 4, kafka: 4,
      },
      description: 'Глубокая техническая экспертиза, влияние на инженерные практики всего ИТ-кластера.',
      courses: [
        { id: 'c-arch', name: 'Distributed Systems Mastery', duration: '10 нед.', impact: '+3 Architecture' },
        { id: 'c-ment', name: 'Technical Coaching',           duration: '6 нед.', impact: '+3 Менторинг' },
        { id: 'c-perf', name: 'Performance Engineering',     duration: '8 нед.', impact: '+2 System Design' },
      ],
    },
  },

  // === Связи между скиллами (для D3 edges) ===
  skillLinks: [
    { source: 'sysdes', target: 'arch',  weight: 0.8 },
    { source: 'arch',   target: 'cloud', weight: 0.6 },
    { source: 'devops', target: 'cloud', weight: 0.7 },
    { source: 'kafka',  target: 'sysdes', weight: 0.5 },
    { source: 'mentor', target: 'soft',  weight: 0.6 },
    { source: 'python', target: 'sysdes', weight: 0.4 },
  ],

  // === Команда (для дашборда руководителя) ===
  team: [
    { id: 'sidorov',  name: 'Алексей Сидоров',  initials: 'АС', role: 'Middle+ Backend',
      skills: { python: 4, sysdes: 3, arch: 2, devops: 3, cloud: 3, mentor: 2, soft: 3, kafka: 3 },
      readiness: 78, status: 'ready-promo', lastCourse: 'System Design', trend: '+12%' },
    { id: 'petrov',   name: 'Дмитрий Петров',   initials: 'ДП', role: 'Senior Backend',
      skills: { python: 5, sysdes: 4, arch: 3, devops: 4, cloud: 4, mentor: 2, soft: 2, kafka: 4 },
      readiness: 64, status: 'at-risk',     lastCourse: 'DevOps Advanced', trend: '-5%' },
    { id: 'kuznetsova', name: 'Ольга Кузнецова', initials: 'ОК', role: 'Middle Backend',
      skills: { python: 4, sysdes: 2, arch: 1, devops: 2, cloud: 2, mentor: 1, soft: 3, kafka: 2 },
      readiness: 52, status: 'developing',  lastCourse: 'Python Advanced', trend: '+8%' },
    { id: 'smirnov',  name: 'Игорь Смирнов',    initials: 'ИС', role: 'Junior Backend',
      skills: { python: 3, sysdes: 1, arch: 1, devops: 2, cloud: 1, mentor: 0, soft: 2, kafka: 1 },
      readiness: 38, status: 'onboarding',  lastCourse: 'Onboarding Track', trend: '+24%' },
    { id: 'volkova',  name: 'Анна Волкова',     initials: 'АВ', role: 'Senior Backend',
      skills: { python: 5, sysdes: 4, arch: 4, devops: 3, cloud: 4, mentor: 4, soft: 4, kafka: 3 },
      readiness: 82, status: 'mentor',      lastCourse: 'Tech Lead Path', trend: '+6%' },
  ],

  // === Курсы (каталог) ===
  courses: [
    { id: 'c-arch',   name: 'Системный дизайн на практике',  duration: '6 нед.', hours: 24, level: 'Senior',
      tags: ['Architecture','System Design'], progress: 25, status: 'active', category: 'backend',
      cover: 'linear-gradient(135deg, #003D7A, #0055A4)' },
    { id: 'c-ment',   name: 'Менторство и обратная связь',   duration: '4 нед.', hours: 16, level: 'Senior',
      tags: ['Soft Skills','Менторинг'],     progress: 0,  status: 'recommended', category: 'soft',
      cover: 'linear-gradient(135deg, #7B61FF, #00B8D9)' },
    { id: 'c-soft',   name: 'Soft skills для тех-лидов',     duration: '3 нед.', hours: 12, level: 'Senior',
      tags: ['Soft Skills'],                  progress: 0,  status: 'recommended', category: 'soft',
      cover: 'linear-gradient(135deg, #00B8D9, #1B9F6A)' },
    { id: 'c-sec',    name: 'Основы кибербезопасности',      duration: '2 нед.', hours: 8,  level: 'Middle',
      tags: ['Security','Compliance'],        progress: 75, status: 'active', category: 'security',
      cover: 'linear-gradient(135deg, #0F1E33, #003D7A)' },
    { id: 'c-cloud',  name: 'Multi-cloud стратегии',         duration: '5 нед.', hours: 20, level: 'Senior',
      tags: ['Cloud','DevOps'],               progress: 40, status: 'active', category: 'infra',
      cover: 'linear-gradient(135deg, #0055A4, #7B61FF)' },
    { id: 'c-kafka',  name: 'Event-driven архитектуры',      duration: '4 нед.', hours: 16, level: 'Senior',
      tags: ['Kafka','Architecture'],         progress: 0,  status: 'catalog', category: 'data',
      cover: 'linear-gradient(135deg, #E07A1A, #D14343)' },
    { id: 'c-py',     name: 'Python Advanced: внутренности', duration: '6 нед.', hours: 24, level: 'Senior',
      tags: ['Python','Performance'],         progress: 100, status: 'completed', category: 'backend',
      cover: 'linear-gradient(135deg, #1B9F6A, #00B8D9)' },
    { id: 'c-data',   name: 'Product Analytics для инженеров', duration: '3 нед.', hours: 12, level: 'Middle',
      tags: ['Analytics','Product'],          progress: 0,  status: 'catalog', category: 'product',
      cover: 'linear-gradient(135deg, #7B61FF, #003D7A)' },
    { id: 'c-pm',     name: 'Product Discovery & Delivery',  duration: '8 нед.', hours: 32, level: 'Senior',
      tags: ['Product'],                      progress: 0,  status: 'catalog', category: 'product',
      cover: 'linear-gradient(135deg, #00B8D9, #0055A4)' },
    { id: 'c-onb',    name: 'Welcome в ИТ-кластер',          duration: '1 нед.', hours: 4,  level: 'Junior',
      tags: ['Onboarding'],                   progress: 100, status: 'completed', category: 'onboarding',
      cover: 'linear-gradient(135deg, #1B9F6A, #003D7A)' },
  ],

  // === Микрокурсы 5 мин ===
  microCourses: [
    { id: 'm1', name: 'Что такое CAP-теорема за 5 минут', duration: '5 мин', tag: 'System Design' },
    { id: 'm2', name: 'Idempotency keys: краткий гайд',    duration: '5 мин', tag: 'Backend' },
    { id: 'm3', name: 'Git rebase vs merge',                duration: '4 мин', tag: 'Tools' },
    { id: 'm4', name: 'Эффективное код-ревью',              duration: '6 мин', tag: 'Soft' },
    { id: 'm5', name: 'Чек-лист безопасности API',          duration: '5 мин', tag: 'Security' },
  ],

  // === Менторы ===
  mentors: [
    { id: 'm-anna',    name: 'Анна Михайлова',  initials: 'АМ', role: 'Тех-лид · Платформа',
      skills: ['Architecture','Mentoring','System Design'], rating: 4.9, sessions: 47,
      availability: 'today', availabilityText: 'Свободна сегодня',
      pathFrom: 'Senior Backend', pathTo: 'Тех-лид',
      bio: 'Прошла путь Senior → Тех-лид за 9 месяцев. Ведёт 3 команды.', isPro: true },
    { id: 'm-mikh',    name: 'Михаил Орлов',    initials: 'МО', role: 'Архитектор · Данные',
      skills: ['Architecture','Cloud','Kafka'], rating: 4.8, sessions: 62,
      availability: 'this-week', availabilityText: 'Свободен на этой неделе',
      pathFrom: 'Тех-лид', pathTo: 'Архитектор',
      bio: 'Спроектировал event-bus для 12 продуктов кластера.', isPro: true },
    { id: 'm-elena',   name: 'Елена Соколова',  initials: 'ЕС', role: 'Head of Product',
      skills: ['Product','Soft Skills','Leadership'], rating: 4.7, sessions: 38,
      availability: 'busy', availabilityText: 'Занята до пятницы',
      pathFrom: 'Senior Backend', pathTo: 'Product Manager',
      bio: 'Переход из инженерии в продукт за 14 месяцев.', isPro: false },
    { id: 'm-dmitry',  name: 'Дмитрий Лазарев', initials: 'ДЛ', role: 'Staff Engineer',
      skills: ['Architecture','DevOps','Mentoring'], rating: 5.0, sessions: 84,
      availability: 'today', availabilityText: 'Свободен сегодня',
      pathFrom: 'Senior', pathTo: 'Staff',
      bio: 'Принципал-инженер платформы. Менторит 12 человек.', isPro: true },
    { id: 'm-irina',   name: 'Ирина Беляева',   initials: 'ИБ', role: 'Engineering Manager',
      skills: ['Mentoring','Soft Skills','Leadership'], rating: 4.9, sessions: 51,
      availability: 'this-week', availabilityText: 'Свободна со среды',
      pathFrom: 'Тех-лид', pathTo: 'EM',
      bio: 'Управляет 4 командами в кластере.', isPro: false },
  ],

  // === Мои сессии ===
  sessions: [
    { id: 's1', mentor: 'Анна Михайлова', date: 'вчера, 15:00', duration: '45 мин',
      topic: 'План перехода к тех-лиду', status: 'completed', rating: 5 },
    { id: 's2', mentor: 'Михаил Орлов',   date: '23 мая, 11:00', duration: '60 мин',
      topic: 'Архитектурное решение для проекта X', status: 'completed', rating: 5 },
    { id: 's3', mentor: 'Дмитрий Лазарев', date: 'завтра, 14:00', duration: '60 мин',
      topic: 'Обзор технического задания', status: 'upcoming', rating: null },
  ],

  // === Заявки на апрув (для дашборда руководителя) ===
  approvalQueue: [
    { id: 'a1', employee: 'Алексей Сидоров', initials: 'АС',
      course: 'System Design на практике',
      reason: 'Курс закрывает ключевой gap (Architecture, +2 уровня). По данным skill-графа — это последний барьер для повышения до Senior. Связь с задачей GZP-2042 (рефакторинг billing).',
      cost: '0 ₽', duration: '6 нед.', urgency: 'high' },
    { id: 'a2', employee: 'Дмитрий Петров', initials: 'ДП',
      course: 'Soft skills для тех-лидов',
      reason: 'Метрики 1-on-1 показали запрос на развитие коммуникации. Курс соответствует целевой роли Тех-лид. Метрики до/после будут собраны автоматически.',
      cost: '0 ₽', duration: '3 нед.', urgency: 'mid' },
    { id: 'a3', employee: 'Ольга Кузнецова', initials: 'ОК',
      course: 'Python Advanced: внутренности',
      reason: 'Закрывает gap по Performance. Связан с инцидентом INC-771 (медленные ETL).',
      cost: '0 ₽', duration: '6 нед.', urgency: 'low' },
  ],

  // === Достижения (бейджи) ===
  badges: [
    { id: 'b1',  name: 'Первый PR',        icon: 'ti-git-pull-request', unlocked: true },
    { id: 'b2',  name: 'Менторинг 1.0',    icon: 'ti-school',           unlocked: true },
    { id: 'b3',  name: 'Архитектор',       icon: 'ti-building-bridge',  unlocked: false },
    { id: 'b4',  name: 'Code Review Pro',  icon: 'ti-eye-check',        unlocked: true },
    { id: 'b5',  name: '100 PR',           icon: 'ti-git-merge',        unlocked: true },
    { id: 'b6',  name: 'DevOps мастер',    icon: 'ti-server-cog',       unlocked: true },
    { id: 'b7',  name: 'Лектор',           icon: 'ti-microphone',       unlocked: false },
    { id: 'b8',  name: 'Тех. долг − 50%',  icon: 'ti-trending-down',    unlocked: true },
    { id: 'b9',  name: 'Open Source',      icon: 'ti-brand-github',     unlocked: false },
    { id: 'b10', name: 'Security Champion', icon: 'ti-shield-check',    unlocked: true },
    { id: 'b11', name: '1-on-1 ниндзя',    icon: 'ti-users',            unlocked: true },
    { id: 'b12', name: 'Пилот SRE',        icon: 'ti-rocket',           unlocked: false },
  ],

  // === Лидерборд команды ===
  leaderboard: [
    { name: 'Анна Волкова',    xp: 5240, change: '+1' },
    { name: 'Иван Петров',     xp: 4280, change:  '0', isCurrent: true },
    { name: 'Алексей Сидоров', xp: 3960, change: '+2' },
    { name: 'Дмитрий Петров',  xp: 3720, change: '−1' },
    { name: 'Ольга Кузнецова', xp: 2450, change: '+1' },
  ],

  // === Магазин наград ===
  rewards: [
    { id: 'r1', name: 'Чашка кофе в корп. кафе', cost: 200, icon: 'ti-coffee',     bg: 'linear-gradient(135deg,#E07A1A,#D14343)' },
    { id: 'r2', name: 'Мерч ИТ-кластера',         cost: 1500, icon: 'ti-shirt',     bg: 'linear-gradient(135deg,#0055A4,#00B8D9)' },
    { id: 'r3', name: 'Доп. выходной',            cost: 5000, icon: 'ti-calendar-heart', bg: 'linear-gradient(135deg,#7B61FF,#0055A4)' },
    { id: 'r4', name: 'Сессия с экспертом',       cost: 3000, icon: 'ti-user-star', bg: 'linear-gradient(135deg,#1B9F6A,#00B8D9)' },
    { id: 'r5', name: 'Выбор обучения вне списка', cost: 4000, icon: 'ti-school',    bg: 'linear-gradient(135deg,#003D7A,#7B61FF)' },
    { id: 'r6', name: 'Бренд-мерч Газпром Нефть', cost: 2500, icon: 'ti-gift',      bg: 'linear-gradient(135deg,#D14343,#003D7A)' },
  ],

  // === KPI команды (для руководителя) ===
  kpi: {
    teamReadiness:  73,
    coursesProgress: 81,
    turnover:        8.2,
    onboardingDays:  14,
    learningNPS:     47,
  },

  // === AI-инсайты для руководителя ===
  insights: [
    { type: 'good', icon: 'ti-trending-up', title: 'Сидоров готов к повышению',
      text: 'Готовность 78%, закрыт ключевой gap по System Design. Рекомендую инициировать процесс повышения.' },
    { type: 'warn', icon: 'ti-alert-triangle', title: 'У Петрова просели метрики',
      text: 'Тренд −5% за месяц, последний 1-on-1 был 6 недель назад. Рекомендую провести встречу на этой неделе.' },
    { type: 'info', icon: 'ti-info-circle', title: 'Команда отстаёт по DevOps',
      text: 'Средний уровень 2.6/5 при норме 3.5. Орбита рекомендует назначить DevOps Advanced двум сотрудникам в Q3.' },
  ],

  // === План дня (для планера и дашборда) ===
  plan: [
    { id: 'p1', time: '09:00', duration: 30, type: 'meeting', title: 'Daily standup', desc: 'Команда Backend' },
    { id: 'p2', time: '09:30', duration: 90, type: 'task',    title: 'GZP-2042: рефакторинг billing', desc: 'Текущая задача' },
    { id: 'p3', time: '11:00', duration: 30, type: 'learn',   title: 'Курс: Кибербезопасность',       desc: '25% осталось — Орбита подобрала это окно' },
    { id: 'p4', time: '11:30', duration: 60, type: 'meeting', title: '1-on-1 с тимлидом',             desc: 'Обсуждение трека' },
    { id: 'p5', time: '12:30', duration: 60, type: 'break',   title: 'Обед',                          desc: '' },
    { id: 'p6', time: '13:30', duration: 120, type: 'task',   title: 'GZP-2041: код-ревью',           desc: '3 PR в очереди' },
    { id: 'p7', time: '15:30', duration: 30, type: 'learn',   title: 'Микрокурс: idempotency',         desc: '5 мин · окно от Орбиты' },
    { id: 'p8', time: '16:00', duration: 60, type: 'meeting', title: 'Архитектурный комитет',         desc: 'Презентация решения' },
    { id: 'p9', time: '17:00', duration: 60, type: 'task',    title: 'GZP-2043: документация API',     desc: '' },
  ],

  // === FAQ Деп:код для онбординга ===
  onboardingChecklist: [
    { id: 'o1', task: 'Получить VPN-доступ', done: true },
    { id: 'o2', task: 'Настроить корп. почту и Telegram-чат', done: true },
    { id: 'o3', task: 'Пройти курс "Welcome в ИТ-кластер"', done: true },
    { id: 'o4', task: 'Получить доступ к Git и пройти PR-туториал', done: false, active: true },
    { id: 'o5', task: 'Познакомиться с наставником', done: false },
    { id: 'o6', task: 'Прочитать "Стандарт код-ревью"', done: false },
    { id: 'o7', task: 'Закрыть первую задачу из бэклога', done: false },
    { id: 'o8', task: 'Pulse-чек первой недели', done: false },
  ],
};
