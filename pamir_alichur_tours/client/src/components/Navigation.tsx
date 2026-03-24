import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="text-2xl font-playfair font-bold text-primary">
            Pamir Alichur
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-foreground hover:text-primary transition-colors font-lato">
            Home
          </Link>
          <Link href="/destinations" className="text-foreground hover:text-primary transition-colors font-lato">
            Destinations
          </Link>
          <Link href="/gallery" className="text-foreground hover:text-primary transition-colors font-lato">
            Gallery
          </Link>
          <a 
            href="https://wa.link/ilvyha" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition-opacity font-lato font-medium"
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-muted rounded transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container py-4 flex flex-col gap-4">
            <Link href="/" className="text-foreground hover:text-primary transition-colors font-lato py-2">
              Home
            </Link>
            <Link href="/destinations" className="text-foreground hover:text-primary transition-colors font-lato py-2">
              Destinations
            </Link>
            <Link href="/gallery" className="text-foreground hover:text-primary transition-colors font-lato py-2">
              Gallery
            </Link>
            <a 
              href="https://wa.link/ilvyha" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition-opacity font-lato font-medium text-center"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
