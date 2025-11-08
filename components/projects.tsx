export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "ই-কমার্স প্ল্যাটফর্ম",
      description: "একটি সম্পূর্ণ ই-কমার্স সমাধান যা পণ্য ব্যবস্থাপনা, কার্ট এবং নিরাপদ পেমেন্ট ইন্টিগ্রেশন সমর্থন করে।",
      image: "/ecommerce-shopping-platform.jpg",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      color: "from-primary to-purple-600",
    },
    {
      id: 2,
      title: "সোশ্যাল মিডিয়া অ্যাপ্লিকেশন",
      description: "ব্যবহারকারীদের সংযোগ করতে, কন্টেন্ট শেয়ার করতে এবং সম্প্রদায় তৈরি করতে সক্ষম একটি আধুনিক প্ল্যাটফর্ম।",
      image: "/social-media-interface.png",
      tags: ["Next.js", "Firebase", "Tailwind", "Real-time"],
      color: "from-blue-600 to-accent",
    },
    {
      id: 3,
      title: "প্রকল্প ব্যবস্থাপনা সরঞ্জাম",
      description: "দলগত সহযোগিতার জন্য একটি শক্তিশালী টুল যা কাজ ট্র্যাকিং, সময় ব্যবস্থাপনা এবং রিপোর্টিং প্রদান করে।",
      image: "/project-management-dashboard.png",
      tags: ["Next.js", "PostgreSQL", "TypeScript", "Real-time"],
      color: "from-emerald-600 to-teal-600",
    },
  ]

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-28 bg-muted px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">আমার প্রকল্পসমূহ</h2>
          <div className="w-16 h-1 bg-accent rounded-full"></div>
        </div>

        <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
          এখানে আমার সম্প্রতি সম্পন্ন কিছু প্রকল্প রয়েছে যা আমার দক্ষতা এবং সৃজনশীলতা প্রদর্শন করে।
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project) => (
            <a
              key={project.id}
              href="#"
              className="group bg-background rounded-2xl overflow-hidden border border-border hover:border-primary/50 card-hover block h-full"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-muted to-muted h-48 sm:h-56">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                ></div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm sm:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
