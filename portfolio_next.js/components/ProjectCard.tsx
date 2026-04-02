interface ProjectProps {
  title: string;
  description: string;
  tags: string[];
}

export default function ProjectCard({ title, description, tags }: ProjectProps) {
  return (
    <div className="group p-8 bg-gray-900/50 border border-white/10 rounded-2xl hover:border-accent/50 transition-all duration-300">
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-6">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="px-3 py-1 text-[10px] font-bold tracking-widest uppercase bg-gray-800 text-gray-400 rounded-full border border-white/5">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}