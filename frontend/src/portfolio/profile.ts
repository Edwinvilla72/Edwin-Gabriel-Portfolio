import casual from '../../assets/optimized/Casual.webp'
import headshot from '../../assets/optimized/Headshot.webp'
import campus from '../../assets/optimized/ucf-bg.webp'
import childhood from '../../assets/optimized/lilMe.webp'
import resume from '../../assets/files/Edwin-Gabriel_Resume.pdf'

export { childhood, headshot, resume }
export const profiles = [
  { label: 'Who I am', photo: casual, alt: 'Edwin Gabriel Villanueva', title: 'Hey, I’m Edwin.',
    meta: 'Port Saint Lucie → Orlando, FL',
    text: 'I’m Edwin Gabriel Villanueva. I grew up in Port Saint Lucie and studied computer science in Orlando. I like building software people can interact with, from browser agents to dashboards for live events.',
    link: 'How Nintendo got me started', to: '/blog/personal/nintendo-goal-origin' },
  { label: 'Education', photo: campus, alt: 'University of Central Florida campus', title: 'Learning by building.',
    meta: 'UCF · Computer Science · 2026',
    text: 'At UCF, I went from studying data structures to managing a ten-person senior design team. We built browser agents that could follow a request across multiple steps on the web.',
    link: 'See my education', to: '/#journey', view: 1 },
  { label: 'Professional', photo: headshot, alt: 'Professional portrait of Edwin', title: 'Across the stack.',
    meta: 'Full Stack Developer · ETP',
    text: 'I work on live event analytics. I build the React interfaces that operators use and the services that turn streams of audience data into reports.',
    link: 'See my experience', to: '/#journey', view: 0 },
  { label: 'Outside work', photo: childhood, alt: 'Edwin as a child', title: 'Off the clock.',
    meta: 'Music · Poetry · Long drives',
    text: 'I sing, read and write poetry, and spend time with friends. I’m also curious about how the mind works and why certain experiences stay with us.',
    link: 'More about me', to: '/#personal' }
]

export const timelines = [
  [
    { dates: 'Feb 2026 — Present', name: 'Entertainment Technology Partners', role: 'Full Stack Developer',
      detail: 'I build React dashboards for knw. and process live event data with Next.js, AWS Lambda and DynamoDB so operators can track audience engagement.' },
    { dates: 'Jun 2025 — Feb 2026', name: 'Command Post Technologies', role: 'AI Software Engineering Intern',
      detail: 'I integrated agent workflows and real-time dashboards for simulated environments using Python, FastAPI, JavaScript and PostgreSQL.' }
  ],
  [
    { dates: 'Aug 2022 — May 2026', name: 'University of Central Florida', role: 'B.S. in Computer Science',
      detail: '3.57 GPA · Dean’s List · 94/100 on the CS Foundation Exam. I managed Intelligent Browser Agents, a finalist at the 2026 Senior Design Showcase.' },
    { dates: 'May 2019 — Apr 2022', name: 'Indian River State College', role: 'A.A. in General Studies, Computer Science track',
      detail: '3.5 GPA · Dean’s List. I took my first college programming courses here and learned C++.' }
  ]
]
