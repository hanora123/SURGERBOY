'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const items = [
  {
    id: 1,
    title: 'Black Oversized Parka',
    image: 'https://images.unsplash.com/photo-1548883354-c5f71e802c5a?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Signature Red Bomber',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Gold Accented Tee',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Ivory Oversized Shirt',
    image: 'https://images.unsplash.com/photo-1479065476818-424362c3a18e?q=80&w=1600&auto=format&fit=crop',
  },
]

export function Gallery() {
  return (
    <section className="py-24 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-accent-secondary text-xs tracking-[0.3em] uppercase mb-4 font-semibold">
            Latest Drops
          </p>
          <h2 className="text-6xl md:text-7xl font-display font-black mb-6">Featured Pieces</h2>
          <p className="text-muted-foreground max-w-3xl text-lg">
            Each piece is singular. Handcrafted with precision. No mass production. No compromises.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <Link href={`/product/${item.id}`}>
                <div className="relative overflow-hidden aspect-square mb-6 rounded-[18px] ring-1 ring-accent-primary/20 shadow-lg">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-black/50 flex items-center justify-center"
                  >
                    <div className="text-center">
                      <span className="text-accent-secondary text-lg font-display font-bold tracking-wide uppercase">
                        1/1 Drop
                      </span>
                    </div>
                  </motion.div>
                </div>
                <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-accent-secondary transition">
                  {item.title}
                </h3>
                <p className="text-muted-foreground font-medium">Limited edition piece</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Link
            href="/collections"
            className="inline-block px-12 py-4 bg-accent-secondary text-background font-display font-bold tracking-[0.1em] uppercase hover:bg-accent-primary transition-colors"
          >
            View All Drops
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
