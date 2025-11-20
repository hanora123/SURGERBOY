'use client'

import { motion } from 'framer-motion'

export function Story() {
  return (
    <section className="py-24 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto px-6 relative z-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-accent-secondary text-xs tracking-[0.3em] uppercase mb-4 font-semibold">
              The Philosophy
            </p>
            <h2 className="text-5xl md:text-6xl font-display font-black mb-8">
              No Compromises
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed text-lg font-medium">
              SURGERBOY exists where high fashion meets street culture. We reject mass production. Every piece is a statement—singular, uncompromising, and authentic.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg font-medium">
              When you wear SURGERBOY, you own something that will never exist again. Premium materials. Meticulous craftsmanship. Zero replicas. This is what real exclusivity looks like.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-96"
          >
            <img
              src="https://images.unsplash.com/photo-1515562141207-8b17a71d187a?q=80&w=1600&auto=format&fit=crop"
              alt="Craftsmanship detail"
              className="w-full h-full object-cover rounded-[16px] ring-1 ring-accent-primary/20 shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
            />
            <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-accent-secondary flex items-center justify-center border-4 border-accent-primary shadow-xl">
              <span className="text-background text-sm font-display font-bold text-center leading-tight">Hand<br/>Made</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
