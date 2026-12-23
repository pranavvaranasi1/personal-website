export type ProjectKey = 'variant-labs' | 'adapt' | 'medicast' | 'willie' | 'switchboard' | 'acting'

export interface Project {
  key: ProjectKey
  name: string
  tagline: string
  role: string
  year: string
  description: string
  story: string
  stack: string[]
  links?: { label: string; href: string }[]
  award?: string
}

export const projects: Project[] = [
  {
    key: 'variant-labs',
    name: 'Variant Labs',
    tagline: 'A TechBio AI copilot for protein scientists.',
    role: 'Side project',
    year: '2024 — Now',
    description: `An AI copilot that lets protein scientists run AlphaFold2, Chai-2, and Boltz-2 without managing GPU infra. Chat with an agent. Get a prediction. Get a Marimo notebook back so the analysis is reproducible.`,
    story: `My brother and I were watching scientists waste days fighting Modal, CUDA, and Python environments before they could even start their actual work. The interesting part of biology was the last thing they got to. We started building Variant to flip that on weekends: open the chat, describe what you want, get a result, get a notebook. The hard parts are the agent orchestration (CrewAI, five specialized agents), the GPU side (Boltz-2 on A100s, ESM3 on A10Gs, AlphaFold2 on A100s via Modal), and not lying to scientists about what the model knows. It's still very much a side thing, but we like working on it together.`,
    stack: ['React', 'TypeScript', 'FastAPI', 'CrewAI', 'Modal', 'Supabase', 'Marimo'],
  },
  {
    key: 'adapt',
    name: 'Adapt',
    tagline: 'A fitness app where you train with friends, not against an algorithm.',
    role: 'Builder',
    year: '2023 — 2024',
    description: `iOS fitness app with social challenges, video clips, and HealthKit integration. Real friends, real workouts, no calorie math.`,
    story: `Most fitness apps optimize for retention. Notifications about your streak. Pop-ups about your goal. The goal here was simpler: get you off the app and into the gym with someone you actually know. The social loop is structured around weekly challenges with friends. You finish, you record a clip, you post it back. The app rewards completing, not opening.`,
    stack: ['Swift', 'SwiftUI', 'UIKit', 'HealthKit', 'Firebase', 'AWS Amplify', 'MessageKit'],
  },
  {
    key: 'medicast',
    name: 'Medicast',
    tagline: 'AI-generated podcasts for doctors who don\'t have time to read research papers.',
    role: 'Builder',
    year: '2024 — Now',
    description: `iOS app that generates a personalized podcast in your medical specialty. Tell it cardiology, you get cardiology. Push notification when it's ready. Listen on your commute.`,
    story: `My dad is an electrophysiologist. He works 14-hour days and reads journals on the dinner table at 11pm. He once told me he wishes papers came as podcasts. So I built it. The backend pulls recent literature, summarizes it for a chosen detail level, generates audio, and pushes it to your phone. The hard parts were notification routing per user (Pusher Beams + a backend auth endpoint) and making the audio not sound like a robot reading a Wikipedia article.`,
    stack: ['Swift', 'SwiftUI', 'AWS Lambda', 'Pusher Beams', 'OpenAI', 'ElevenLabs'],
    award: '1st place, Meta Llama-sponsored hackathon at SXSW, Austin (with his brother Kesav and friend Zanir).',
  },
  {
    key: 'willie',
    name: 'W.I.L.L.I.E.',
    tagline: 'The AI agent race director for Northwestern Formula Racing.',
    role: 'Hackathon team project',
    year: '2026',
    description: `W.I.L.L.I.E. stands for Wildcat Intelligence for Lap Data, Logistics, Insights, and Efficiency. It is an AI agent for the Northwestern Formula Racing team, built for the race engineer, the operations manager and the driver. It reads car sensor data and finds what matters (Analyze), builds interactive data visualizations (Visualize), manages the budget for all supplies (Budget), and tracks every supply order (Procure).`,
    story: `Two problems drove it. First, "Why was my lap so slow?": the team had a pile of data from the car and no idea what to do with it. Second, no place to track orders: about 100 students were placing orders, and a messy Google Sheet was tracking a $100K budget. The app includes a lap-by-lap race playback with findings it surfaces from a run, and a Race Director chat that answers questions with results computed from that run. It won 1st place at the Replit hackathon.`,
    stack: [],
    award: '1st place, Replit hackathon.',
  },
  {
    key: 'switchboard',
    name: 'Switchboard',
    tagline: 'One launcher that turns every AI step into evidence.',
    role: 'Capstone team project (Per Scholas × Kellogg)',
    year: 'December 2026',
    description: `Switchboard was the final deliverable of a Per Scholas × Kellogg capstone (Northwestern MBAi/MSAI 490), built by a team of five: Saahithi Budharaju, Minjun Gao, Winnie Li, Xiang Li and Pranav Varanasi. Per Scholas is a nonprofit workforce-training organization.`,
    story: `The problem: leaders cannot place any of nine AI assistants, because the Google Admin Console sees accounts, not assistants. It shows no usage per Gem, no view of conversations, and no record of which steps finished, so leaders cannot decide which assistants to promote, scale, repair or retire. Switchboard is one launcher that logs every AI step as evidence for that decision. A demo video and the final presentation are on the Projects page.`,
    stack: [],
    links: [{ label: 'Demo video', href: 'https://pranavtech.me/projects/switchboard/demo.mp4' }],
  },
  {
    key: 'acting',
    name: 'Acting',
    tagline: "Don't Look Up was the best side quest.",
    role: 'Background actor',
    year: '2021 — 2022',
    description: `Acting was a way to be in rooms I'd otherwise never be in. The biggest was Don't Look Up: a few seconds in the mission control scenes with Leonardo DiCaprio and Jonah Hill.`,
    story: `Smaller credits along the way: a Bank of America corporate training video, and a local commercial where I played a dad with a baby stroller.`,
    stack: [],
  },
]
