export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 sm:gap-12 mb-8 sm:mb-12">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 gradient-text">শারহায়াত</h3>
            <p className="text-background/80 leading-relaxed text-sm sm:text-base">
              একজন উদ্ভাবনী ওয়েব ডেভেলপার যে ডিজিটাল সমাধান তৈরিতে বিশ্বাস করে এবং আপনার স্বপ্নকে বাস্তবে রূপান্তরিত করে।
            </p>
          </div>

          <div>
            <h4 className="text-lg sm:text-xl font-semibold mb-4 text-background">দ্রুত লিঙ্ক</h4>
            <ul className="space-y-2 text-background/80">
              {["সম্পর্কে", "প্রকল্প", "দক্ষতা", "যোগাযোগ"].map((link, i) => (
                <li key={link}>
                  <a
                    href={["#about", "#projects", "#skills", "#contact"][i]}
                    className="hover:text-background transition-colors duration-300 text-sm sm:text-base"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg sm:text-xl font-semibold mb-4 text-background">সোশ্যাল মিডিয়া</h4>
            <ul className="space-y-2 text-background/80">
              {["GitHub", "LinkedIn", "Twitter", "Facebook"].map((social) => (
                <li key={social}>
                  <a href="#" className="hover:text-background transition-colors duration-300 text-sm sm:text-base">
                    {social}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <p className="text-center text-background/70 text-sm sm:text-base">
            © {currentYear} শারহায়াত। সকল অধিকার সংরক্ষিত। সাবধানে তৈরি করা হয়েছে React এবং Tailwind CSS দিয়ে।
          </p>
        </div>
      </div>
    </footer>
  )
}
