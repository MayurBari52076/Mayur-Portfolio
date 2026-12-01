// ✏️ ADD A PROJECT = add one object to this array. No component changes needed.
//
// Required: slug, title, category, tech[], summary, features[], links, caseStudy
// links.github / links.live: leave '' until you have the real URL. Empty links render
// as a disabled "Add link" button, so nothing is ever invented.
//
// Architecture diagram (editable SVG): edit `architecture.nodes` and `architecture.edges`.
//   node: { id, label, sub, x, y, w, h, tone: 'lime' | 'light' | 'dark' }
//   edge: { from, to, label, both: true|false }   (from/to are node ids)
// viewBox is `architecture.width` x `architecture.height`.
//
// preview.type: 'tasks' | 'finance' picks a built-in illustrative preview (see ProjectPreview.jsx).
// To use a real screenshot instead, set preview.image to a path like '/images/taskflow.png'.

export const projects = [
  {
    slug: 'taskflow',
    index: '01',
    title: 'TaskFlow',
    subtitle: 'Collaborative Task Management Platform',
    category: 'Full Stack Development / Real-Time Applications',
    tech: ['Next.js', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Socket.io', 'JWT', 'Cloudinary', 'Nodemailer', 'Chart.js', 'Framer Motion', 'REST APIs'],
    summary:
      'A real-time task platform with role-based teams, unlimited nested subtasks, per-task chat, live notifications and an analytics dashboard.',
    features: [
      'Secure JWT authentication with access and refresh tokens',
      'Bcrypt password hashing',
      'Role-based access control: Owner, Collaborator, Viewer',
      'Email-based team invitations using Nodemailer',
      'Task and subtask CRUD with unlimited nesting',
      'Automatic task progress rollup',
      'Full-text search, filtering and sorting',
      'Real-time per-task chat with typing indicators, read receipts and online presence',
      'Live notifications',
      'File sharing using Multer and Cloudinary',
      'Analytics dashboard using Chart.js',
      'Cross-task activity timeline',
      'Helmet, CORS and rate limiting',
    ],
    deployment: 'Frontend on Vercel, backend on Render, database on MongoDB Atlas.',
    preview: { type: 'tasks', image: '' },
    links: { github: 'https://github.com/MayurBari52076/taskFlow', live: 'https://taskflow-teal-omega.vercel.app/' },
    caseStudy: {
      overview:
        'TaskFlow is a full-stack collaborative task management platform. Teams create tasks, break them into nested subtasks, talk in real time inside each task, and track progress from an analytics dashboard.',
      problem:
        'Task tools usually split planning, discussion and file sharing across separate apps. TaskFlow keeps them in one place: every task has its own chat, files and activity trail, and permissions decide who can change what.',
      authentication:
        'Users sign in with JWT access and refresh tokens, and passwords are hashed with bcrypt. Access is governed by three roles: Owner, Collaborator and Viewer. Teammates join through secure email invitations sent with Nodemailer.',
      realtime:
        'Socket.io powers per-task chat, typing indicators, read receipts, online presence and live notifications, so collaborators see changes without refreshing.',
      database:
        'Data is stored in MongoDB Atlas and modelled with Mongoose. Tasks support unlimited nested subtasks, and progress automatically rolls up from subtasks to their parent task. Full-text search, filtering and sorting work across the task data.',
      security:
        'The API is hardened with Helmet, CORS configuration and rate limiting, on top of hashed passwords, token-based auth and role checks.',
      challenges: [
        'Modelling unlimited nested subtasks while keeping parent progress accurate.',
        'Keeping chat, presence and notifications consistent across collaborators in real time.',
        'Enforcing Owner, Collaborator and Viewer permissions consistently across the API.',
      ],
      implementation:
        'The Next.js frontend is deployed on Vercel and talks to an Express API on Render over REST and WebSockets. MongoDB Atlas stores the data, Cloudinary stores shared files, and Chart.js renders the analytics dashboard.',
    },
    architecture: {
      width: 900, height: 440,
      nodes: [
        { id: 'client', label: 'Next.js + React', sub: 'Framer Motion, Chart.js. Vercel', x: 20, y: 170, w: 210, h: 100, tone: 'lime' },
        { id: 'api', label: 'Express.js REST API', sub: 'JWT auth, RBAC, Helmet, CORS, rate limit. Render', x: 340, y: 40, w: 250, h: 110, tone: 'light' },
        { id: 'socket', label: 'Socket.io', sub: 'Chat, typing, presence, notifications', x: 340, y: 290, w: 250, h: 100, tone: 'dark' },
        { id: 'db', label: 'MongoDB Atlas', sub: 'Mongoose models', x: 700, y: 30, w: 180, h: 90, tone: 'dark' },
        { id: 'cloud', label: 'Cloudinary', sub: 'File sharing via Multer', x: 700, y: 170, w: 180, h: 90, tone: 'dark' },
        { id: 'mail', label: 'Nodemailer', sub: 'Team invitations', x: 700, y: 310, w: 180, h: 90, tone: 'dark' },
      ],
      edges: [
        { from: 'client', to: 'api', label: 'REST over HTTPS', both: true },
        { from: 'client', to: 'socket', label: 'WebSocket', both: true },
        { from: 'api', to: 'db', label: 'Mongoose', both: true },
        { from: 'api', to: 'cloud', label: 'Multer upload', both: false },
        { from: 'api', to: 'mail', label: 'Invite email', both: false },
      ],
    },
  },
  {
    slug: 'smart-expense-manager',
    index: '02',
    title: 'Smart Expense Manager',
    subtitle: 'AI-Powered Personal Finance Application',
    category: 'AI / Full Stack Development / FinTech',
    tech: ['React.js', 'Vite', 'FastAPI', 'Python', 'MongoDB Atlas', 'JWT', 'REST APIs', 'Hugging Face Transformers', 'Chart.js', 'Cloudinary'],
    summary:
      'A personal finance app with budgets, receipt uploads, interactive dashboards and AI-generated insights from an open-source Hugging Face model.',
    features: [
      'Secure JWT authentication',
      'Expense management',
      'Budget management',
      'Interactive analytics dashboards',
      'Category-wise visualizations',
      'Receipt uploads',
      'AI-powered financial insights using an open-source Hugging Face model',
      'Monthly financial reports',
      'CSV and PDF exports',
      'Responsive UI',
    ],
    deployment: 'Frontend on Vercel, backend on Render.',
    preview: { type: 'finance', image: '' },
    links: { github: 'https://github.com/MayurBari52076/Smart-Expense-Planner', live: 'https://smart-expense-planner-indol.vercel.app/' },
    caseStudy: {
      overview:
        'Smart Expense Manager is a full-stack personal finance application. It tracks expenses and budgets, visualises spending by category, and uses an open-source Hugging Face model to produce financial insights.',
      problem:
        'Spreadsheets show what you spent but rarely explain it. This app combines tracking, budgets and receipts with AI-generated insights and monthly reports you can export.',
      authentication:
        'Users authenticate with JWT. The React frontend sends the token to the FastAPI backend with each request.',
      realtime: '',
      database:
        'Expenses, budgets and user data are stored in MongoDB Atlas. Receipt files are stored with Cloudinary.',
      security: 'Protected API routes use JWT authentication.',
      challenges: [
        'Connecting the FastAPI backend to a Hugging Face Transformers model for insights.',
        'Turning raw transactions into category-wise dashboards and monthly reports.',
        'Generating CSV and PDF exports from the same data.',
      ],
      implementation:
        'A React + Vite frontend on Vercel calls a FastAPI backend on Render. MongoDB Atlas stores the data, Cloudinary holds receipts, Chart.js draws the dashboards, and a Hugging Face model provides the AI insights.',
    },
    architecture: {
      width: 900, height: 400,
      nodes: [
        { id: 'client', label: 'React + Vite', sub: 'Chart.js dashboards. Vercel', x: 20, y: 150, w: 210, h: 100, tone: 'lime' },
        { id: 'api', label: 'FastAPI', sub: 'Python, JWT, REST. Render', x: 340, y: 140, w: 240, h: 120, tone: 'light' },
        { id: 'db', label: 'MongoDB Atlas', sub: 'Expenses, budgets, users', x: 700, y: 20, w: 180, h: 90, tone: 'dark' },
        { id: 'ai', label: 'Hugging Face', sub: 'Transformers model for insights', x: 700, y: 150, w: 180, h: 100, tone: 'dark' },
        { id: 'cloud', label: 'Cloudinary', sub: 'Receipt uploads', x: 700, y: 290, w: 180, h: 90, tone: 'dark' },
      ],
      edges: [
        { from: 'client', to: 'api', label: 'REST + JWT', both: true },
        { from: 'api', to: 'db', label: 'Read / write', both: true },
        { from: 'api', to: 'ai', label: 'Insight request', both: true },
        { from: 'api', to: 'cloud', label: 'Receipts', both: false },
      ],
    },
  },
]
