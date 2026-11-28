// ✏️ Add a skill by adding a string to an `items` array. Add a group by adding an object.
// No proficiency percentages on purpose: only list what is on your resume.
// `icon` is a lucide-react icon name registered in components/TechStack.jsx.
export const skillGroups = [
  { id: 'languages', title: 'Programming Languages', icon: 'Code2', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'Core Java'] },
  { id: 'frontend', title: 'Frontend Development', icon: 'Layout', items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Redux', 'Axios', 'Chart.js'] },
  { id: 'backend', title: 'Backend Development', icon: 'Server', items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'JWT', 'SQLAlchemy'] },
  { id: 'databases', title: 'Databases', icon: 'Database', items: ['MongoDB', 'PostgreSQL', 'MySQL'] },
  { id: 'ai', title: 'AI and Agentic AI', icon: 'BrainCircuit', items: ['LangChain', 'LangGraph', 'RAG', 'Gemini', 'ChatGPT', 'Mistral AI', 'AI Orchestration'] },
  { id: 'tools', title: 'Cloud and Developer Tools', icon: 'Cloud', items: ['Git', 'GitHub', 'Linux', 'MongoDB Atlas', 'Cloudinary', 'Netlify', 'Vercel', 'Render', 'AWS'] },
  { id: 'data', title: 'Data Science and Visualization', icon: 'ChartNoAxesCombined', items: ['Pandas', 'Matplotlib', 'R', 'ggplot2', 'Power BI', 'Tableau'] },
]
