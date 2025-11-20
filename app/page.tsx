'use client'

import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Gallery } from '@/components/gallery'
import { Story } from '@/components/story'
import { Newsletter } from '@/components/newsletter'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Gallery />
      <Story />
      <Newsletter />
      <Footer />
    </>
  )
}
