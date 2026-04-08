"use client";

import Navbar from '../components/Navbar';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import { Mail, CheckCircle2, Code2, Wrench } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-black text-gray-100 min-h-screen font-sans antialiased selection:bg-accent/30">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 pt-32 lg:pt-0">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* 左側：固定プロフィールセクション */}
          <section className="lg:w-1/3 lg:h-screen lg:sticky lg:top-0 flex flex-col justify-center py-12 lg:py-0">
            <div className="w-24 h-24 rounded-full bg-gray-800 border border-white/10 mb-8 overflow-hidden">
              <img 
                src="/icon.png" 
                alt="Profile Icon" 
                className="w-full h-full object-cover"
                onError={(e) => (e.currentTarget.style.display = 'none')} 
              />
              {/* 画像がない時の仮アイコン */}
              <Code2 className="text-gray-600" size={40} />
            </div>

            <h1 className="text-4xl font-black tracking-tighter text-white mb-4">
              Your Name
            </h1>
            <p className="text-lg text-sky-400 font-bold mb-6">
              Student Engineer
            </p>
            <p className="text-gray-400 leading-relaxed mb-8 max-w-sm">
              大阪を拠点に活動しています。Next.jsとTypeScriptを用いて、シンプルで使いやすいWebサイトを作るのが好きです。
            </p>

            <div className="flex gap-4">
              <a href="mailto:your-email@example.com" className="p-3 bg-white/5 border border-white/10 rounded-full hover:border-sky-400 transition-colors text-white">
                <Mail size={20} />
              </a>
            </div>
          </section>

          {/* 右側：スクロールするコンテンツセクション */}
          <section className="lg:w-2/3 py-12 lg:py-32">
            <div className="space-y-32">
              
              {/* 1. 取得資格 */}
              <div id="qualifications">
                <SectionTitle title="Qualifications" subtitle="取得資格" />
                <ul className="space-y-4">
                  <li className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:border-sky-400/50 transition-colors">
                    <CheckCircle2 className="text-sky-400" size={20} />
                    <div>
                      <p className="text-white font-bold">基本情報技術者試験</p>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">Passed in 2025</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:border-sky-400/50 transition-colors">
                    <CheckCircle2 className="text-sky-400" size={20} />
                    <div>
                      <p className="text-white font-bold">ITパスポート</p>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">Passed in 2024</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* 2. 言語・ツール */}
              <div id="skills">
                <SectionTitle title="Languages & Tools" subtitle="言語・ツール" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                      <Code2 className="text-sky-400" size={18} /> Languages
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {["TypeScript", "JavaScript", "Python", "Java", "C"].map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-gray-900 border border-white/10 rounded-md text-sm text-gray-400">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                      <Wrench className="text-sky-400" size={18} /> Tools
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {["Next.js", "React", "Tailwind CSS", "Git", "VS Code"].map((tool) => (
                        <span key={tool} className="px-3 py-1 bg-gray-900 border border-white/10 rounded-md text-sm text-gray-400">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Projects */}
              <div id="projects">
                <SectionTitle title="Selected Projects" subtitle="プロジェクト" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ProjectCard 
                    title="Portfolio Site" 
                    description="Next.jsとTailwind CSSを使用して作成したポートフォリオサイト。レスポンシブ対応済み。"
                    tags={["Next.js", "TypeScript", "Tailwind CSS"]}
                  />
                  <ProjectCard 
                    title="Dragon Quest Tool" 
                    description="ドラクエXの調理職人向けの計算ツール。Pythonでロジックを組んでいます。"
                    tags={["Python", "React"]}
                  />
                </div>
              </div>

              <footer className="mt-32 pt-12 border-t border-white/5 text-xs text-gray-600 tracking-widest uppercase">
                &copy; {new Date().getFullYear()} Your Name. Built with Next.js.
              </footer>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}