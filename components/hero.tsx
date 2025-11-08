import Link from "next/link"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto w-full text-center">
        <div className="mb-6 inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
          আপনাকে স্বাগতম আমার পোর্টফোলিওতে
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 text-balance leading-tight">
          আমি একজন <span className="gradient-text">সৃজনশীল ডেভেলপার</span> যে স্বপ্নকে বাস্তবে রূপান্তরিত করি
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto text-balance leading-relaxed">
          React, Next.js এবং Tailwind CSS ব্যবহার করে আমি অসাধারণ ডিজিটাল অভিজ্ঞতা তৈরি করি। আপনার ব্র্যান্ডকে পরবর্তী স্তরে নিয়ে যাওয়ার
          জন্য আমি প্রস্তুত।
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
          <Link
            href="#contact"
            className="px-8 sm:px-10 py-4 bg-primary text-primary-foreground rounded-lg font-bold hover:bg-primary/90 btn-hover transition-all w-full sm:w-auto text-base"
          >
            আজই শুরু করুন
          </Link>
          <Link
            href="#projects"
            className="px-8 sm:px-10 py-4 border-2 border-primary text-primary rounded-lg font-bold hover:bg-primary/5 btn-hover transition-all w-full sm:w-auto text-base"
          >
            আমার কাজ দেখুন
          </Link>
        </div>

        <div className="mt-16 animate-bounce">
          <svg
            className="w-6 h-6 mx-auto text-primary opacity-60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
