import { ExternalLink, Youtube } from "lucide-react";

const videos = [
  {
    title: "The Most Comprehensive Vibe Coding Guide with Cursor",
    description: "250 minutes · 4 full projects · all the basics",
    url: "https://www.youtube.com/@RileyBrownAI",
  },
  {
    title: "Build a ChatGPT Clone with Real-Time Voice",
    description: "Voice-only Cursor Composer workflow",
    url: "https://www.youtube.com/@RileyBrownAI",
  },
  {
    title: "6 Best Vibe Coding Tools AT THE SAME TIME",
    description: "Lovable, Bolt, Replit, Cursor, Windsurf, v0",
    url: "https://www.youtube.com/@RileyBrownAI",
  },
  {
    title: "Create a Viral Meme Mobile App in 20 Minutes",
    description: "Multi-step AI workflows + Cursor prompt",
    url: "https://www.youtube.com/@RileyBrownAI",
  },
  {
    title: "Making Millions Building AI Wrappers",
    description: "Image & video models · Replicate · v0",
    url: "https://www.youtube.com/@RileyBrownAI",
  },
  {
    title: "n8n Complete Beginners Guide",
    description: "Agents, webhooks, integrations, HTTP requests",
    url: "https://www.youtube.com/@RileyBrownAI",
  },
  {
    title: "Build a Full-Stack AI App Without Coding",
    description: "From idea to deployed app in one session",
    url: "https://www.youtube.com/@RileyBrownAI",
  },
  {
    title: "Perplexi-Tube: Build a Perplexity for YouTube",
    description: "DeepSeek + Gemini mobile app in 20 minutes",
    url: "https://www.youtube.com/@RileyBrownAI",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center px-4 py-16">
      <div className="flex flex-col items-center gap-3 mb-12">
        <div className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center">
          <Youtube className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Riley Brown</h1>
        <p className="text-zinc-400 text-sm">Vibe Code King · AI Builder</p>
        <a
          href="https://www.youtube.com/@RileyBrownAI"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-zinc-500 hover:text-white transition-colors"
        >
          youtube.com/@RileyBrownAI
        </a>
      </div>

      <div className="w-full max-w-md flex flex-col gap-3">
        {videos.map((video, i) => (
          <a
            key={i}
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-xl border border-zinc-800 px-5 py-4 hover:border-zinc-600 hover:bg-zinc-900 transition-all duration-150"
          >
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-sm font-medium leading-snug truncate">
                {video.title}
              </span>
              <span className="text-xs text-zinc-500 truncate">
                {video.description}
              </span>
            </div>
            <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-zinc-300 shrink-0 transition-colors" />
          </a>
        ))}
      </div>

      <p className="mt-16 text-xs text-zinc-700">@rileybrown_ai</p>
    </main>
  );
}
