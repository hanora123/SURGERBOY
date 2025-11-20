'use client'

import { motion } from 'framer-motion'
import { FormEvent, useState } from 'react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setEmail('')
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section className="py-24 bg-card border-t border-b border-border">
      <div className="max-w-2xl mx-auto px-6 text-center relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-accent-secondary text-xs tracking-[0.3em] uppercase mb-4 font-semibold">
            Exclusive Access
          </p>
          <h2 className="text-5xl md:text-6xl font-display font-black mb-6">
            Join the Circle
          </h2>
          <p className="text-muted-foreground mb-12 text-lg font-medium">
            Get first access to new drops, behind-the-scenes content, and exclusive previews. Be part of something rare.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-4 bg-background border-2 border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent-secondary transition font-medium"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="px-8 py-4 bg-accent-secondary text-background font-display font-black tracking-[0.1em] uppercase hover:bg-accent-primary transition-colors"
            >
              {submitted ? '✓ IN' : 'Subscribe'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
