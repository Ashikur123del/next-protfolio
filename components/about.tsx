export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-28 bg-background px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">আমার সম্পর্কে</h2>
          <div className="w-16 h-1 bg-accent rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-2xl blur-2xl opacity-20"></div>
              <div className="relative bg-muted p-2 rounded-2xl overflow-hidden">
                <img
                  src="/developer-workspace.jpg"
                  alt="Developer workspace"
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            <p className="text-lg text-foreground leading-relaxed">
              আমি একজন অভিজ্ঞ ফুলস্ট্যাক ওয়েব ডেভেলপার যার আধুনিক প্রযুক্তি এবং সৃজনশীল সমাধান নিয়ে আসার প্রতি অগ্রাধিকার রয়েছে। আমার লক্ষ্য
              হল এমন পণ্য তৈরি করা যা শুধুমাত্র সুন্দর নয়, বরং ব্যবহারকারীদের জন্য সত্যিকারের মূল্য প্রদান করে।
            </p>

            <p className="text-lg text-foreground leading-relaxed">
              প্রতিটি প্রকল্পে আমি ক্লায়েন্টের দৃষ্টিভঙ্গি বুঝতে, সেরা অনুশীলন অনুসরণ করতে এবং অসাধারণ ফলাফল প্রদান করতে প্রতিশ্রুতিবদ্ধ।
            </p>

            <div className="pt-6">
              <h3 className="text-2xl font-bold text-foreground mb-6">প্রযুক্তির দক্ষতা</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  "React",
                  "Next.js",
                  "Tailwind CSS",
                  "TypeScript",
                  "JavaScript",
                  "Node.js",
                  "PostgreSQL",
                  "MongoDB",
                  "Git",
                ].map((tech) => (
                  <div
                    key={tech}
                    className="px-4 py-3 bg-primary/10 text-primary rounded-lg text-sm font-semibold text-center card-hover"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
