'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/98 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="text-2xl font-display font-bold tracking-[0.15em] hover:text-accent-secondary transition">
          SURGERBOY
        </Link>
        
        <div className="hidden md:flex items-center gap-12">
          <Link href="/" className="text-foreground text-sm font-medium uppercase tracking-wide hover:text-accent-secondary transition">
            Home
          </Link>
          <Link href="/collections" className="text-foreground text-sm font-medium uppercase tracking-wide hover:text-accent-secondary transition">
            Collection
          </Link>
          <Link href="/about" className="text-foreground text-sm font-medium uppercase tracking-wide hover:text-accent-secondary transition">
            About
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border md:hidden">
            <div className="flex flex-col gap-6 p-6">
              <Link href="/" className="text-foreground text-sm font-medium uppercase tracking-wide hover:text-accent-secondary transition">
                Home
              </Link>
              <Link href="/collections" className="text-foreground text-sm font-medium uppercase tracking-wide hover:text-accent-secondary transition">
                Collection
              </Link>
              <Link href="/about" className="text-foreground text-sm font-medium uppercase tracking-wide hover:text-accent-secondary transition">
                About
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
