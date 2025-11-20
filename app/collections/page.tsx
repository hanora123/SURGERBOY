'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { motion } from 'framer-motion'
import Link from 'next/link'

const allItems = [
  {
    id: 1,
    title: 'Obsidian Coat',
    image: '/luxury-black-handmade-coat.jpg',
    material: 'Premium Wool Blend',
  },
  {
    id: 2,
    title: 'Crimson Essence',
    image: '/luxury-deep-red-jacket.jpg',
    material: 'Hand-dyed Silk',
  },
  {
    id: 3,
    title: 'Golden Hour Piece',
    image: '/luxury-gold-detailed-garment.jpg',
    material: 'Organic Cotton',
  },
  {
    id: 4,
    title: 'Ivory Statement',
    image: '/luxury-off-white-handmade-dress.jpg',
    material: 'Linen & Silk',
  },
  {
    id: 5,
    title: 'Midnight Elegance',
    image: '/luxury-midnight-blue-handmade-piece.jpg',
    material: 'Merino Wool',
  },
  {
    id: 6,
    title: 'Ember Drape',
    image: '/luxury-rust-red-flowing-garment.jpg',
    material: 'Recycled Silk',
  },
  {
    id: 7,
    title: 'Pearl Whisper',
    image: '/luxury-pearl-white-delicate-piece.jpg',
    material: 'Hand-woven Cotton',
  },
  {
    id: 8,
    title: 'Shadow Form',
    image: '/luxury-charcoal-grey-tailored-piece.jpg',
    material: 'Wool Twill',
  },
]

export default function Collections() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-12 bg-background min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <h1 className="text-6xl font-serif mb-6">Collections</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Browse our complete collection of one-of-one handmade pieces. Each item is uniquely crafted and will never be reproduced.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {allItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="group"
              >
                <Link href={`/product/${item.id}`}>
                  <div className="relative overflow-hidden aspect-[3/4] mb-4">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur px-3 py-1.5">
                      <span className="text-accent-gold text-xs font-serif tracking-widest">1/1</span>
                    </div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-black/30 flex items-end justify-start p-6"
                    >
                      <div className="text-foreground">
                        <p className="text-xs text-accent-gold tracking-widest mb-2">AVAILABLE</p>
                        <h3 className="font-serif text-lg">{item.title}</h3>
                      </div>
                    </motion.div>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg mb-1 group-hover:text-accent-gold transition">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.material}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
