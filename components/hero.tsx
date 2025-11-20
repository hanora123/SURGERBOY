'use client'

import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="min-h-screen bg-background flex items-center justify-center pt-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-accent-secondary text-xs tracking-[0.3em] mb-6 uppercase font-semibold">
            Limited Edition / 1 of 1 Only
          </p>
          <h1 className="text-7xl md:text-8xl font-display font-black mb-8 text-balance leading-tight">
            Handcrafted<br/>Streetwear
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
            Exclusive pieces designed at the intersection of high fashion and street culture. Each piece is meticulously crafted. Zero replicas. Pure authenticity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-96 md:h-[500px] mt-16 rounded-[24px] overflow-hidden ring-1 ring-accent-primary/20 shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-accent-secondary/10 to-transparent opacity-60 pointer-events-none"></div>
          <div className="absolute -inset-8 bg-gradient-to-tr from-accent-primary/10 to-transparent blur-3xl pointer-events-none"></div>
          <img
            src="https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=1600&auto=format&fit=crop"
            alt="Hero fashion piece"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12"
        >
          <p className="text-xs tracking-widest uppercase text-muted-foreground animate-pulse font-semibold">
            ↓ Scroll to Explore ↓
          </p>
        </motion.div>
      </div>
    </section>
  )
}
