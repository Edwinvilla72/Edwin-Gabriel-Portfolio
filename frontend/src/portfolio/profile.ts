import casual from '../../assets/optimized/Casual.webp'
import headshot from '../../assets/optimized/Headshot.webp'
import raven from '../../assets/album/raven.webp'
import exam from '../../assets/album/exam.webp'
import graduation from '../../assets/album/graduation.webp'
import halloween from '../../assets/album/halloween.webp'
import knight from '../../assets/album/knight.webp'
import walk from '../../assets/album/walk.webp'
import sunglasses from '../../assets/album/sunglasses.webp'
import electronics from '../../assets/album/electronics.webp'
import childhood from '../../assets/optimized/lilMe.webp'
import resume from '../../assets/files/Edwin-Gabriel-Villanueva_Resume.pdf'

export { headshot, resume }

export const album = [
  { src: childhood, caption: 'B-)', alt: 'A childhood photo of Edwin by a Christmas tree' },
  { src: sunglasses, caption: 'This is Raven!', alt: 'Raven wearing aviator sunglasses' },
  { src: raven, caption: 'She\'s smart, cool, and confident', alt: 'Raven lying on a rug with sunglasses tilted to one side' },
  { src: walk, caption: 'She likes squirrels (too much)', alt: 'Raven in a pink floral harness watching a squirrel across the grass' },
  { src: electronics, caption: 'Started messing with arduinos recently :D', alt: 'A microcontroller wired to a breadboard with glowing red LEDs' },
  { src: exam, position: 'center top', caption: 'Got a 94 on my UCF CS Foundation Exam??!', alt: 'My UCF Foundation Exam result on my laptop screen, 94 points' },
  { src: knight, caption: 'Charge on!!', alt: 'Edwin in graduation robes with the UCF Knight statue' },
]
export const profiles = [
  {
    label: 'Who I am', photo: casual, alt: 'Edwin Gabriel Villanueva', title: 'Hey, I’m Edwin.',
    meta: 'Orlando, FL',
    text: 'I’m Edwin Gabriel Villanueva. I am based in Orlando, Florida, and I studied Computer Science at the University of Central Florida (UCF). I am a full stack software engineer, and I love learning from and building projects (web/desktop apps, embedded/distributed systems, etc.).',
    link: 'Life outside work', to: '/#personal'
  },
  {
    label: 'Education', photo: graduation, alt: 'Edwin celebrating graduation in his UCF cap and gown', title: 'Go Knights!',
    meta: 'UCF · Computer Science · 2026',
    text: 'At UCF, I learned to solve problems and lead teams. I went from studying data structures and compilers to managing a ten-person senior design group.',
    link: 'See my education', to: '/#journey', view: 1
  },
  {
    label: 'Professional', photo: headshot, alt: 'Professional portrait of Edwin', title: 'By Day....',
    meta: 'Full Stack Developer · ETP',
    text: 'I work with frontend, backend, and infrastructure for Entertainment Technology Partners. I am the sole developer for KNW and Savvy - live emotion analysis platforms. I also built my first autonomous web agents to generate realistic network traffic for cyber range events with Command Post Technologies.',
    link: 'See my experience', to: '/#journey', view: 0
  },
  {
    label: 'Outside work', photo: childhood, alt: 'Edwin in costume at a Halloween party', title: '...and by night',
    meta: 'Music · Poetry · Long drives',
    text: 'I love to sing, read and write poetry, and spend time with my family. I’m also curious about how the mind works and how our subconscious mind influences every choice we make.',
    link: 'More about me', to: '/#personal'
  }
]

export const timelines = [
  [
    {
      dates: 'Feb 2026 — Present', name: 'Entertainment Technology Partners', role: 'Full Stack Software Engineer',
      detail: 'I am the sole developer of Savvy and KNW, which process live event data with Next.js, AWS Lambda and DynamoDB so operators can track audience engagement. I also build, maintain, and support 5 other internal applications, such as an account payables project, which has taught me Supabase, Azure, and Business Central.'
    },
    {
      dates: 'Jun 2025 — Feb 2026', name: 'Command Post Technologies', role: 'AI Software Engineering Intern',
      detail: 'At Command Post Technologies, I built distributed autonomous agents for simulated environments using Python, FastAPI, JavaScript and PostgreSQL. I also worked on an internal recruitment platform and an AI penetration testing agent.'
    }
  ],
  [
    {
      dates: 'Aug 2022 — May 2026', name: 'University of Central Florida', role: 'B.S. in Computer Science',
      detail: '3.6 GPA · Dean’s List · 94/100 on the CS Foundation Exam. I managed Intelligent Browser Agents, a finalist at the 2026 Senior Design Showcase.'
    },
    {
      dates: 'May 2019 — Apr 2022', name: 'Indian River State College', role: 'A.A. in General Studies, Computer Science track',
      detail: '3.5 GPA · Dean’s List. I took my first college programming courses here and learned C++.'
    }
  ]
]
