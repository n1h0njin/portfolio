import Navbar from '../components/Navbar';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import { Mail, Github } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-black text-gray-100 min-h-screen font-sans antialiased selection:bg-accent/30">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6">
        
        <section id="about" className="pt-40 pb-32 animate-fade-in-up">
          <div className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase border border-sky-400/30 text-sky-400 rounded-full bg-sky-400/5">
            Available for projects
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-8 leading-[0.9]">
            Design.<br />Develop.<br /><span className="text-sky-400">Deliver.</span>
          </h1>
          <p className="max-w-xl text-lg text-gray-400 leading-relaxed mb-10">
            大阪を拠点に活動する学生エンジニアです。モダンなWeb技術を用いて、洗練されたユーザー体験を構築することに情熱を注いでいます。
          </p>
          <div className="flex gap-6">
            <a href="#contact" className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-sky-400 hover:text-white transition-all text-center">
              Start a Conversation
            </a>
          </div>
        </section>

        <section id="projects" className="py-32 border-t border-white/5">
          <SectionTitle title="Selected Works" subtitle="Portfolio" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProjectCard 
              title="AI Image Platform" 
              description="生成AIを活用したストックフォトプラットフォーム。高速な検索とシームレスなUIを実現。"
              tags={["Next.js", "Tailwind", "OpenAI"]}
            />
            <ProjectCard 
              title="Task Management App" 
              description="ミニマルなデザインを追求したタスク管理ツール。直感的な操作感を提供。"
              tags={["React", "Firebase", "TypeScript"]}
            />
          </div>
        </section>

        <section id="contact" className="py-32 border-t border-white/5 text-center">
          <SectionTitle title="Get in Touch" subtitle="Contact" />
          <div className="flex justify-center gap-12 mt-12">
            <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <Github size={20} /> <span>GitHub</span>
            </a>
            <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <Mail size={20} /> <span>Email</span>
            </a>
          </div>
        </section>

      </main>
      <footer className="py-12 border-t border-white/5 text-center text-xs text-gray-600 tracking-widest uppercase">
        &copy; {new Date().getFullYear()} Your Name. Built with Next.js.
      </footer>
    </div>
  );
}