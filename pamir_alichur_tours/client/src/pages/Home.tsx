import { Link } from "wouter";
import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";

/**
 * Design Philosophy: Cinematic Orientalism with Warm Desert Tones
 * - Full-screen hero with parallax and cinematic depth
 * - Warm terracotta and burnt sienna palette
 * - Smooth fade-in animations for text elements
 * - Vintage film grain overlay for nostalgic aesthetic
 */

const heroImages = [
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/content_fan_mountain_s_e7fb4104.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/tajikistan-western-pamir-1-1-1536x864_8a01ccf6.jpg",
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/photo_2025-04-21_22-43-20-2_020b951c.jpg",
];

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImages[currentImageIndex]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `translateY(${scrollY * 0.5}px)`,
            transition: "background-image 1s ease-in-out",
          }}
        >
          {/* Film Grain Overlay */}
          <div className="absolute inset-0 film-grain opacity-30" />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container text-center text-white px-4">
          <h1 className="fade-in-up text-5xl md:text-7xl font-playfair font-bold mb-6 leading-tight">
            Discover the Pamir
          </h1>
          <p className="fade-in-up text-xl md:text-2xl font-lato font-light mb-12 max-w-2xl mx-auto" style={{ animationDelay: "0.2s" }}>
            Experience the majestic mountains and pristine deserts of Tajikistan through cinematic journeys
          </p>
          
          <div className="fade-in-up flex flex-col sm:flex-row gap-6 justify-center" style={{ animationDelay: "0.4s" }}>
            <Link href="/destinations" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded hover:opacity-90 transition-all hover:gap-3 font-lato font-medium text-lg">
              Explore Destinations
              <ChevronRight size={20} />
            </Link>
            <Link href="/gallery" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/20 text-white border-2 border-white rounded hover:bg-white/30 transition-all hover:gap-3 font-lato font-medium text-lg backdrop-blur-sm">
              View Gallery
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-background">
        <div className="container max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-6">
              Premium Travel Experiences
            </h2>
            <p className="text-lg text-muted-foreground font-lato leading-relaxed">
              Pamir Alichur Tours specializes in curated, immersive journeys through Tajikistan's most breathtaking landscapes. From the snow-capped peaks of the Pamir Mountains to the vast desert expanses, we craft unforgettable cinematic adventures tailored to your desires.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              { icon: "⛰️", title: "Adventure", desc: "Trekking, climbing, and exploration of pristine wilderness" },
              { icon: "🏛️", title: "Culture", desc: "Immerse in ancient traditions and historical heritage sites" },
              { icon: "🌿", title: "Nature", desc: "Discover biodiversity and untouched natural landscapes" },
            ].map((item, idx) => (
              <div key={idx} className="text-center p-8 bg-card rounded border border-border hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-playfair font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground font-lato">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">Ready for Your Journey?</h2>
          <p className="text-lg font-lato mb-8 max-w-2xl mx-auto">
            Connect with us on WhatsApp to plan your perfect Tajikistan adventure
          </p>
          <a
            href="https://wa.link/ilvyha"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded hover:opacity-90 transition-opacity font-lato font-bold text-lg"
          >
            Contact via WhatsApp
            <ChevronRight size={20} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-playfair font-bold text-lg mb-4">Pamir Alichur Tours</h3>
              <p className="font-lato text-sm opacity-80">Premium travel experiences in Tajikistan</p>
            </div>
            <div>
              <h4 className="font-playfair font-bold mb-4">Quick Links</h4>
              <div className="flex flex-col gap-2 font-lato text-sm">
                <Link href="/" className="hover:opacity-80 transition-opacity">Home</Link>
                <Link href="/destinations" className="hover:opacity-80 transition-opacity">Destinations</Link>
                <Link href="/gallery" className="hover:opacity-80 transition-opacity">Gallery</Link>
              </div>
            </div>
            <div>
              <h4 className="font-playfair font-bold mb-4">Contact</h4>
              <div className="flex flex-col gap-2 font-lato text-sm">
                <a href="tel:+992003115403" className="hover:opacity-80 transition-opacity">+992 (0) 03115403</a>
                <a href="mailto:pamiralichurtours@gmail.com" className="hover:opacity-80 transition-opacity">pamiralichurtours@gmail.com</a>
              </div>
            </div>
            <div>
              <h4 className="font-playfair font-bold mb-4">Follow Us</h4>
              <div className="flex flex-col gap-2 font-lato text-sm">
                <a href="https://wa.link/ilvyha" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">WhatsApp</a>
                <a href="https://www.instagram.com/pamir_alichur_tours/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">Instagram</a>
              </div>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-center font-lato text-sm opacity-70">
            <p>&copy; 2026 Pamir Alichur Tours. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
