'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <>
      <Navbar />
      <main className="bg-background min-h-screen pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-6">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20 text-center"
          >
            <p className="text-accent-gold text-sm tracking-[0.2em] uppercase mb-4">
              About Surgerboy
            </p>
            <h1 className="text-6xl font-serif mb-6">
              Creation Without Limitation
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Every collection is born from a singular vision: to create pieces that transcend fashion and become objects of desire, each one a masterwork that will never be replicated.
            </p>
          </motion.div>

          {/* Story Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20 border-t border-b border-border py-16"
          >
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-serif mb-6">The Philosophy</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Surgerboy was founded on a simple principle: true luxury exists in exclusivity, not mass production. In a world saturated with clothing, we create singularities—pieces that are born once and never replicated.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Each garment is a collaboration between our master craftsperson and the vision of that particular moment. It is a piece of wearable art that belongs to its owner alone.
                </p>
              </div>
              <div className="relative h-96">
                <img
                  src="/placeholder.svg?height=400&width=500"
                  alt="Studio workspace"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Values Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-4xl font-serif mb-12 text-center">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-12">
              {[
                {
                  title: 'Exclusivity',
                  description: 'Each piece is 1/1. Once created, it is never made again. Ownership means singular possession.',
                },
                {
                  title: 'Craftsmanship',
                  description: 'Hand-tailored, hand-sewn, hand-finished. Every stitch carries intention and mastery.',
                },
                {
                  title: 'Integrity',
                  description: 'We use only premium materials sourced ethically. Quality is never compromised for price.',
                },
              ].map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <h3 className="text-2xl font-serif mb-4 text-accent-gold">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Founder Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-card border border-border p-12 text-center"
          >
            <div className="mb-8 inline-block">
              <img
                src="/placeholder.svg?height=200&width=200"
                alt="Founder"
                className="w-48 h-48 rounded-full mx-auto"
              />
            </div>
            <h3 className="text-3xl font-serif mb-2">Meet the Creator</h3>
            <p className="text-accent-gold font-serif text-sm tracking-widest uppercase mb-6">Founder & Master Craftsperson</p>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              With over 20 years of experience in haute couture, our founder brings a meticulous approach to every creation. Each piece reflects not just technical mastery, but a deep understanding of luxury as a philosophy.
            </p>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}
