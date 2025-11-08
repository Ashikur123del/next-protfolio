export default function Skills() {
  const skillCategories = [
    {
      icon: "⚛️",
      category: "ফ্রন্টএন্ড ডেভেলপমেন্ট",
      skills: ["React", "Next.js", "Tailwind CSS", "TypeScript", "HTML/CSS", "Responsive Design"],
    },
    {
      icon: "🔧",
      category: "ব্যাকএন্ড ডেভেলপমেন্ট",
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs", "Authentication"],
    },
    {
      icon: "🛠️",
      category: "সরঞ্জাম ও প্রযুক্তি",
      skills: ["Git & GitHub", "Docker", "AWS", "Vercel", "Figma", "CI/CD Pipelines"],
    },
  ]

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-28 bg-background px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">আমার দক্ষতা</h2>
          <div className="w-16 h-1 bg-accent rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.category}
              className="bg-gradient-to-br from-muted to-background p-8 rounded-2xl border border-border hover:border-primary/50 card-hover group"
            >
              <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300">
                {category.icon}
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-6 group-hover:text-primary transition-colors">
                {category.category}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></span>
                    <span className="text-foreground font-medium text-base">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
