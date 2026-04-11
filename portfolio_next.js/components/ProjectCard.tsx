interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
}

export default function ProjectCard({ title, description, tags }: ProjectCardProps) {
  return (
    <div className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-sky-400/50 transition-all duration-300">
      <h3 className="text-xl font-bold text-white mb-2 transition-colors">
        {title}
      </h3>
      <p className="text-gray-400 text-sm mb-4 leading-relaxed">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="text-[10px] font-bold tracking-widest uppercase px-2 py-1 bg-sky-400/10 text-sky-400 rounded">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}