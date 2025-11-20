'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function ProductPage({ params }: { params: { id: string } }) {
  const [showConfirm, setShowConfirm] = useState(false)

  const products: Record<string, any> = {
    '1': {
      title: 'Obsidian Coat',
      price: '$4,800',
      image: '/luxury-black-handmade-coat-front.jpg',
      image2: '/luxury-black-handmade-coat-detail.jpg',
      material: 'Premium Wool Blend',
      description: 'A statement coat in pure obsidian black. Hand-tailored with precision, this piece features bespoke construction and subtle gold detailing that catches light with every movement.',
      details: [
        'Hand-tailored in Italy',
        'Premium wool blend fabric',
        'Gold thread accents',
        'Custom fit available',
        'Includes authentication certificate',
      ],
    },
    '2': {
      title: 'Crimson Essence',
      price: '$3,600',
      image: '/luxury-deep-red-jacket.jpg',
      image2: '/luxury-deep-red-jacket-back.jpg',
      material: 'Hand-dyed Silk',
      description: 'An evocative piece in deep crimson. This hand-dyed silk jacket embodies elegance and exclusivity, perfect for those who understand that fashion is a form of art.',
      details: [
        'Hand-dyed in small batches',
        'Pure silk construction',
        'Artisanal stitching',
        'Matches the mood of its creator',
        'Global limited availability',
      ],
    },
    '3': {
      title: 'Golden Hour Piece',
      price: '$5,200',
      image: '/luxury-gold-detailed-garment-front.jpg',
      image2: '/luxury-gold-detailed-garment-side.jpg',
      material: 'Organic Cotton',
      description: 'Intricate embroidery meets contemporary design in this golden-hour piece. Each thread is placed with intention, creating a textile that shifts with light and perspective.',
      details: [
        'Organic cotton base',
        '24-karat gold thread embroidery',
        'Hand-embroidered details',
        '3 months handcrafting process',
        'Fully reversible',
      ],
    },
  }

  const product = products[params.id] || products['1']

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 mb-16">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="relative aspect-[2/3] overflow-hidden bg-card">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="aspect-square bg-card overflow-hidden">
                  <img
                    src={product.image2 || "/placeholder.svg"}
                    alt="Detail view"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square bg-card overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt="Detail view 2"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square bg-card border-2 border-accent-gold flex items-center justify-center">
                  <span className="text-center font-serif text-accent-gold">
                    <div className="text-2xl">1</div>
                    <div className="text-xs tracking-wider">OF</div>
                    <div className="text-2xl">1</div>
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-start"
            >
              <div className="sticky top-32">
                <div className="mb-8">
                  <p className="text-accent-gold text-sm tracking-[0.2em] uppercase mb-4">
                    Exclusive Release
                  </p>
                  <h1 className="text-5xl font-serif mb-4">{product.title}</h1>
                  <p className="text-2xl text-accent-gold mb-6 font-serif">{product.price}</p>
                </div>

                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  {product.description}
                </p>

                <div className="bg-card border border-border p-8 mb-8">
                  <h3 className="font-serif text-lg mb-4 uppercase tracking-wider">
                    Material & Craftsmanship
                  </h3>
                  <p className="text-accent-gold text-sm mb-4 font-serif">{product.material}</p>
                  <ul className="space-y-3">
                    {product.details.map((detail: string, i: number) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-3">
                        <span className="text-accent-gold mt-1">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowConfirm(true)}
                  className="w-full py-4 bg-accent-gold text-background font-serif text-lg tracking-widest uppercase hover:opacity-90 transition mb-4"
                >
                  Request to Purchase
                </motion.button>

                <button className="w-full py-4 border-2 border-accent-gold text-accent-gold font-serif tracking-widest uppercase hover:bg-accent-gold hover:text-background transition">
                  Inquire More Details
                </button>

                {showConfirm && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-6 bg-card border border-accent-gold"
                  >
                    <p className="text-sm mb-4 text-foreground">
                      Thank you for your interest. Our team will contact you within 24 hours to confirm availability and discuss your request.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowConfirm(false)}
                      className="w-full py-2 text-accent-gold text-sm font-serif tracking-widest uppercase border border-accent-gold hover:bg-accent-gold/10 transition"
                    >
                      Close
                    </motion.button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
