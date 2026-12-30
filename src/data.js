export const github = 'https://github.com/omerkr0'

export const projects = [
  {
    id: 'returnsaver',
    number: '01',
    name: 'ReturnSaver AI',
    type: 'Full stack',
    label: 'Founder & developer · Active product',
    description: 'An analytics product that helps Shopify merchants understand why items are returned and decide what to improve.',
    problem: 'Refund and return records explain what happened, but the reasons are often scattered across data files and customer feedback.',
    approach: 'Built a complete SaaS workflow around uploading and analyzing return data, identifying recurring reasons by product, and recommending concrete changes to product descriptions or size guides.',
    evidence: 'Explore the public product and its example report to see the workflow. The report is illustrative, not a customer result.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Python', 'FastAPI', 'Pandas', 'Supabase'],
    live: 'https://returnsaver.co',
    demo: 'https://www.returnsaver.co/demo-report',
    graphic: 'analytics',
    graphicTitle: 'Understand the return',
    graphicSteps: ['Return data', 'Reason analysis', 'Action plan'],
  },
  {
    id: 'user-management',
    number: '02',
    name: 'User Management App',
    type: 'Full stack',
    label: 'Full-stack project · REST API',
    description: 'A user administration application with a Next.js interface, a Go backend and SQLite persistence.',
    problem: 'A useful administration screen needs a clear interface and a dependable boundary between browser and database.',
    approach: 'Separated the frontend and backend, implemented record management through the Go API, and stored user records with SQLite.',
    evidence: 'The repository includes the Next.js frontend, Go handlers and database layer, with setup instructions for running them locally.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Go', 'SQLite'],
    github: github + '/user-management-app',
    graphic: 'records',
    graphicTitle: 'Application architecture',
    graphicSteps: ['Next.js UI', 'Go API', 'SQLite'],
  },
  {
    id: 'star-wars',
    number: '03',
    name: 'Star Wars Explorer',
    type: 'Frontend',
    label: 'Frontend project · API explorer',
    description: 'A starship explorer with search by name or model and a dedicated route for viewing a ship’s details.',
    problem: 'A remote catalog becomes much easier to explore when users can search and move quickly between results and details.',
    approach: 'Used a React interface and Axios to retrieve data, React Router for navigation, and Context API for state shared across views.',
    evidence: 'The original repository contains the search, list, detail and pagination components.',
    tech: ['React', 'Axios', 'React Router', 'Context API', 'React Bootstrap', 'Framer Motion'],
    github: github + '/star-wars-app',
    graphic: 'orbit',
    graphicTitle: 'Explore a remote catalog',
    graphicSteps: ['Fetch', 'Search', 'Details'],
  },
  {
    id: 'quiz',
    number: '04',
    name: 'Developer Quiz',
    type: 'Frontend',
    label: 'Frontend project · Learning',
    description: 'An interactive quiz for practicing software development topics and reviewing the results.',
    problem: 'Practicing technical concepts is more engaging with an interactive flow than with a static list of questions.',
    approach: 'Created a question-and-answer flow with React, separate screens for the quiz and results, and Tailwind CSS for the UI.',
    evidence: 'The original repository includes question data, quiz components and a results screen.',
    tech: ['React', 'React Router', 'Vite', 'Tailwind CSS'],
    github: github + '/react-quiz-app',
    graphic: 'quiz',
    graphicTitle: 'Practice and review',
    graphicSteps: ['Question', 'Answer', 'Results'],
  },
  {
    id: 'todo',
    number: '05',
    name: 'Todo App',
    type: 'Frontend',
    label: 'Frontend project · Productivity',
    description: 'A React task-list application built around adding and managing tasks with validated forms.',
    problem: 'A productivity tool needs an interface that is quick to use and avoids invalid input.',
    approach: 'Used React for task-list interactions, Formik and Yup for form and input validation, and UUIDs for record identifiers.',
    evidence: 'The project source is available on GitHub.',
    tech: ['React', 'Formik', 'Yup', 'UUID'],
    github: github + '/react-todo-app',
    graphic: 'tasks',
    graphicTitle: 'Organize daily work',
    graphicSteps: ['Capture', 'Organize', 'Complete'],
  },
]

export const categories = ['All projects', 'Full stack', 'Frontend']

export function filterProjects(category) {
  return category === 'All projects' ? projects : projects.filter(project => project.type === category)
}

export const skills = [
  { title: 'Interfaces', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'HTML & CSS'] },
  { title: 'Services & data', items: ['Python', 'FastAPI', 'Go', 'SQLite', 'Supabase', 'Pandas'] },
  { title: 'Development', items: ['Git', 'GitHub', 'Vite', 'REST APIs'] },
]

export const timeline = [
  {
    date: 'Current',
    name: 'ReturnSaver AI',
    role: 'Founder & developer',
    detail: 'Designed and built a full-stack SaaS product for ecommerce return analysis.',
  },
  {
    date: 'Oct 2022 – Feb 2023',
    name: 'Mobimenti',
    role: 'Volunteer software developer',
    detail: 'Contributed to frontend development tasks using React.',
  },
  {
    date: '2023',
    name: 'FMSS / Patika.dev',
    role: 'Frontend React Practicum',
    detail: 'Completed the frontend bootcamp and submitted a graduation project.',
  },
  {
    date: '2020 – 2022',
    name: 'Kırşehir Ahi Evran University',
    role: 'Web design & coding',
    detail: 'Associate-level education.',
  },
]
