export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-16 relative z-20">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-display text-xl font-black mb-6 tracking-tight">SURGERBOY</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Exclusive one-of-one pieces. Zero mass production. Pure craftsmanship.
            </p>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-6 uppercase tracking-[0.15em] text-sm">Collection</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="/collections" className="hover:text-accent-secondary transition">All Items</a></li>
              <li><a href="#" className="hover:text-accent-secondary transition">New Drops</a></li>
              <li><a href="#" className="hover:text-accent-secondary transition">Archive</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-6 uppercase tracking-[0.15em] text-sm">About</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="/about" className="hover:text-accent-secondary transition">Our Story</a></li>
              <li><a href="#" className="hover:text-accent-secondary transition">Contact</a></li>
              <li><a href="#" className="hover:text-accent-secondary transition">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-bold mb-6 uppercase tracking-[0.15em] text-sm">Social</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-accent-secondary transition">Instagram</a></li>
              <li><a href="#" className="hover:text-accent-secondary transition">Twitter</a></li>
              <li><a href="#" className="hover:text-accent-secondary transition">TikTok</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-muted-foreground text-xs uppercase tracking-wide">
          <p>&copy; 2025 SURGERBOY. 1/1 Only. All Pieces Limited Edition.</p>
        </div>
      </div>
    </footer>
  )
}
