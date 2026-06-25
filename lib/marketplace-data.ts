import {
  Bot,
  Code2,
  ImageIcon,
  Mic,
  PenLine,
  Video,
  Music,
  Brain,
  Sparkles,
  Briefcase,
  Workflow,
  Search,
  LayoutGrid,
  CheckSquare,
  type LucideIcon,
} from "lucide-react"

export type ActionKind = "web" | "ide"

export type AiProduct = {
  id: string
  name: string
  tagline: string
  category: string
  rating: number
  reviews: number
  installs: string
  price: string
  icon: LucideIcon
  /** tailwind classes for the icon tile background + foreground */
  tint: string
  verified: boolean
  action: ActionKind
}

export type Category = {
  name: string
  icon: LucideIcon
  tint: string
}

/** Filter chips used by the explore grid */
export const categories = [
  "All",
  "Chatbots",
  "Coding",
  "Image Gen",
  "Video",
  "Audio",
  "Writing",
  "Productivity",
] as const

/** Rich category tiles shown in the "Top Categories" row */
export const topCategories: Category[] = [
  { name: "Chatbots", icon: Bot, tint: "bg-sky-500/15 text-sky-400" },
  { name: "Writing", icon: PenLine, tint: "bg-amber-500/15 text-amber-400" },
  { name: "Image Generation", icon: ImageIcon, tint: "bg-pink-500/15 text-pink-400" },
  { name: "Video Generation", icon: Video, tint: "bg-rose-500/15 text-rose-400" },
  { name: "Code Assistants", icon: Code2, tint: "bg-primary/15 text-primary" },
  { name: "Productivity", icon: CheckSquare, tint: "bg-emerald-500/15 text-emerald-400" },
  { name: "Automation Agents", icon: Workflow, tint: "bg-teal-500/15 text-teal-400" },
  { name: "Business", icon: Briefcase, tint: "bg-blue-500/15 text-blue-400" },
  { name: "Research", icon: Search, tint: "bg-cyan-500/15 text-cyan-400" },
  { name: "Audio & Voice", icon: Mic, tint: "bg-violet-500/15 text-violet-400" },
]

export const products: AiProduct[] = [
  {
    id: "chatmind-ai",
    name: "ChatMind AI",
    tagline: "AI Chat Assistant",
    category: "Chatbots",
    rating: 4.8,
    reviews: 2300,
    installs: "120K installs",
    price: "$12/mo",
    icon: Bot,
    tint: "bg-primary/15 text-primary",
    verified: true,
    action: "web",
  },
  {
    id: "writeflow-ai",
    name: "WriteFlow AI",
    tagline: "AI Writing Assistant",
    category: "Writing",
    rating: 4.7,
    reviews: 1800,
    installs: "95K installs",
    price: "$9/mo",
    icon: PenLine,
    tint: "bg-violet-500/15 text-violet-400",
    verified: true,
    action: "web",
  },
  {
    id: "codegenius",
    name: "CodeGenius",
    tagline: "AI Code Assistant",
    category: "Coding",
    rating: 4.9,
    reviews: 3100,
    installs: "150K installs",
    price: "$19/mo",
    icon: Code2,
    tint: "bg-slate-500/20 text-slate-300",
    verified: true,
    action: "ide",
  },
  {
    id: "artify-ai",
    name: "Artify AI",
    tagline: "AI Image Generator",
    category: "Image Gen",
    rating: 4.6,
    reviews: 1200,
    installs: "80K installs",
    price: "$15/mo",
    icon: ImageIcon,
    tint: "bg-pink-500/15 text-pink-400",
    verified: true,
    action: "web",
  },
  {
    id: "vidgen-ai",
    name: "VidGen AI",
    tagline: "AI Video Generator",
    category: "Video",
    rating: 4.5,
    reviews: 980,
    installs: "60K installs",
    price: "$24/mo",
    icon: Video,
    tint: "bg-rose-500/15 text-rose-400",
    verified: true,
    action: "web",
  },
  {
    id: "taskpilot",
    name: "TaskPilot",
    tagline: "AI Productivity Agent",
    category: "Productivity",
    rating: 4.7,
    reviews: 1600,
    installs: "70K installs",
    price: "$11/mo",
    icon: CheckSquare,
    tint: "bg-emerald-500/15 text-emerald-400",
    verified: true,
    action: "web",
  },
  {
    id: "vox-ai",
    name: "VoxAI",
    tagline: "Lifelike voice synthesis & cloning",
    category: "Audio",
    rating: 4.8,
    reviews: 2033,
    installs: "55K installs",
    price: "$14/mo",
    icon: Mic,
    tint: "bg-violet-500/15 text-violet-400",
    verified: true,
    action: "web",
  },
  {
    id: "syntax-x",
    name: "Syntax X",
    tagline: "Autonomous refactoring agent",
    category: "Coding",
    rating: 4.9,
    reviews: 1765,
    installs: "40K installs",
    price: "$29/mo",
    icon: Brain,
    tint: "bg-slate-500/20 text-slate-300",
    verified: false,
    action: "ide",
  },
  {
    id: "harmony",
    name: "Harmony",
    tagline: "AI music & soundtrack composer",
    category: "Audio",
    rating: 4.5,
    reviews: 980,
    installs: "28K installs",
    price: "$11/mo",
    icon: Music,
    tint: "bg-amber-500/15 text-amber-400",
    verified: false,
    action: "web",
  },
  {
    id: "muse",
    name: "Muse",
    tagline: "Brand-ready logo & icon generator",
    category: "Image Gen",
    rating: 4.6,
    reviews: 1320,
    installs: "33K installs",
    price: "$13/mo",
    icon: Sparkles,
    tint: "bg-pink-500/15 text-pink-400",
    verified: false,
    action: "web",
  },
  {
    id: "automate-x",
    name: "Automate X",
    tagline: "No-code automation agent builder",
    category: "Productivity",
    rating: 4.4,
    reviews: 760,
    installs: "21K installs",
    price: "$22/mo",
    icon: Workflow,
    tint: "bg-teal-500/15 text-teal-400",
    verified: false,
    action: "web",
  },
  {
    id: "ghost-writer",
    name: "Ghostwriter",
    tagline: "SEO blog posts on autopilot",
    category: "Writing",
    rating: 4.6,
    reviews: 2410,
    installs: "47K installs",
    price: "$16/mo",
    icon: PenLine,
    tint: "bg-violet-500/15 text-violet-400",
    verified: true,
    action: "web",
  },
]

/** The first 6 are featured in the "Popular AI Apps" row */
export const popularProducts = products.slice(0, 6)
