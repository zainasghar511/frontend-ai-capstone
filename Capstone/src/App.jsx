import React, { useState } from 'react';
import { Sparkles, Code2, Layers, CheckCircle2, ArrowRight } from 'lucide-react';

export default function CapstoneShowcase() {
  const [activeTab, setActiveTab] = useState('projects');

  const projects = [
    {
      title: 'AI Movie Agent MVP',
      category: 'Vercel AI SDK & Tool Runner',
      desc: 'Generative UI tool runner featuring live movie search, Zod schema validation, and responsive grid layout.',
      link: 'https://github.com/zainasghar511/ai-agent-mvp.git'
    },
    {
      title: '3D Product Configurator',
      category: 'React Three Fiber & GLSL',
      desc: 'Interactive 3D geometry viewer with real-time material color switching, wireframe toggling, and robust WebGL context handling.',
      link: 'https://github.com/zainasghar511/react-three-fiber.git'
    },
    {
      title: 'React Movie Recommendation App',
      category: 'External APIs & State Management',
      desc: 'Dynamic movie discovery portal featuring category filters, fallback data handling, and optimized asynchronous hooks.',
      link: 'https://github.com/zainasghar511/react-movie-app.git'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold tracking-wide text-lg bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Muhammad Zain | Frontend AI Engineer
            </span>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">
            FlyRank Capstone Portfolio
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4 sm:text-5xl bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Engineering Modern Web Experiences
          </h1>
          <p className="text-slate-400 text-base leading-relaxed">
            Showcasing advanced frontend architectures, reactive 3D graphics, and production-grade AI integrations built during the FlyRank Engineering Internship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {projects.map((proj, idx) => (
            <div 
              key={idx}
              className="group relative bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2 block">
                  {proj.category}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {proj.desc}
                </p>
              </div>
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                <span>View Repository</span>
                <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-indigo-950/40 via-purple-950/40 to-slate-900 border border-indigo-500/20 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
              <CheckCircle2 className="h-8 w-8 text-indigo-400" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Certifications & Requirements Verified</h4>
              <p className="text-slate-400 text-sm">All 20/20 Anthropic courses completed, hours logged, and deliverables prepared.</p>
            </div>
          </div>
          <div className="text-xs font-mono text-slate-400 bg-slate-950/60 px-4 py-3 rounded-xl border border-slate-800">
            Status: Ready for Final Review 🚀
          </div>
        </div>
      </main>
    </div>
  );
}