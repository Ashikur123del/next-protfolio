"use client"

import type React from "react"

import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-primary/5 to-accent/5 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            আসুন একসাথে কিছু তৈরি করি
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            আপনার পরবর্তী প্রকল্প সম্পর্কে আলোচনা করতে আমার সাথে যোগাযোগ করুন। আমি সবসময় নতুন সুযোগের জন্য আগ্রহী।
          </p>
        </div>

        <div className="bg-background rounded-2xl p-8 sm:p-10 lg:p-12 border border-border shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-foreground font-semibold mb-3">আপনার নাম</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="আপনার সম্পূর্ণ নাম"
                  className="w-full px-5 py-3 bg-muted border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-foreground font-semibold mb-3">ইমেইল ঠিকানা</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="আপনার ইমেইল"
                  className="w-full px-5 py-3 bg-muted border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-foreground font-semibold mb-3">বিষয়</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="প্রকল্পের শিরোনাম বা বিষয় কী?"
                className="w-full px-5 py-3 bg-muted border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-foreground font-semibold mb-3">আপনার বার্তা</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="আপনার প্রকল্প সম্পর্কে আমাকে বলুন..."
                rows={6}
                className="w-full px-5 py-3 bg-muted border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-bold text-lg btn-hover transition-all shadow-lg"
            >
              বার্তা পাঠান
            </button>
          </form>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-8 text-center">
          <div>
            <p className="text-muted-foreground mb-2">ইমেইল</p>
            <a
              href="mailto:hello@example.com"
              className="text-primary font-semibold hover:text-accent transition-colors"
            >
              hello@example.com
            </a>
          </div>
          <div className="hidden sm:block w-px bg-border"></div>
          <div>
            <p className="text-muted-foreground mb-2">ফোন</p>
            <a href="tel:+8801234567890" className="text-primary font-semibold hover:text-accent transition-colors">
              +880 1234 567890
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
