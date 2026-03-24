import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";

/**
 * Design Philosophy: Cinematic Orientalism with Warm Desert Tones
 * - Dynamic slideshow with cinematic transitions
 * - Full-screen viewing mode with zoom effects
 * - Grouped by categories: Mountains, Culture, Desert, Historical Sites
 * - Vintage film aesthetic with grain overlays
 */

const galleryImages = [
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/content_fan_mountain_s_e7fb4104.jpg",
    title: "Fann Mountains",
    category: "Mountains",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/tajikistan-western-pamir-1-1-1536x864_8a01ccf6.jpg",
    title: "Western Pamir Landscape",
    category: "Mountains",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Karakul_41_ebab6c70.jpg",
    title: "Karakul Lake",
    category: "Mountains",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/photo_2025-04-21_22-43-20-2_020b951c.jpg",
    title: "Alpine Peaks",
    category: "Mountains",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Hisor-Fortress-featured_image_da259926.jpg",
    title: "Hisor Fortress",
    category: "Historical Sites",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Istaravshan-2_af221efc.jpg",
    title: "Istaravshan Historic City",
    category: "Culture",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Panjakent-Samarkand-Border-Crossing-5-1024x683-1_d6b92305.jpg",
    title: "Panjakent Ancient City",
    category: "Historical Sites",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/photo_2025-04-21_10-55-40_117528d5.jpg",
    title: "Yagnob Valley",
    category: "Culture",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/content_the_health_spa_7c27770d.jpg",
    title: "Garm Chashma Hot Spring",
    category: "Nature",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/IMG_9869-scaled_2fb53d03.jpg",
    title: "Ajina-teppa Buddhist Site",
    category: "Historical Sites",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/photo_2025-04-21_17-28-03_fc7a0988.jpg",
    title: "Oxus Temple Complex",
    category: "Historical Sites",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/photo_2025-04-21_17-44-55_2dbd04b1.jpg",
    title: "Khoja Mashad",
    category: "Culture",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Khorog-Tajikistan-the-site-of-the-University-of-Central-Asias-second-campus-and-the_a6d29835.png",
    title: "Khorog Valley",
    category: "Mountains",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/photo_2025-04-21_22-41-23_d8b25571.jpg",
    title: "Salt Mountain",
    category: "Nature",
  },
  {
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/14_5a9d7c48.jpg",
    title: "Ancient Petroglyphs",
    category: "Historical Sites",
  },
];

const categories = ["All", "Mountains", "Nature", "Culture", "Historical Sites"];

function FullscreenViewer({
  image,
  onClose,
  onNext,
  onPrev,
}: {
  image: (typeof galleryImages)[0];
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onNext, onPrev]);

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:opacity-70 transition-opacity"
      >
        <X size={32} />
      </button>

      <img
        src={image.url}
        alt={image.title}
        className="max-w-4xl max-h-[90vh] object-contain"
      />

      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:opacity-70 transition-opacity"
      >
        <ChevronLeft size={40} />
      </button>

      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:opacity-70 transition-opacity"
      >
        <ChevronRight size={40} />
      </button>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-center">
        <p className="font-playfair text-xl mb-2">{image.title}</p>
        <p className="font-lato text-sm opacity-70">{image.category}</p>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
  const [autoPlay, setAutoPlay] = useState(true);

  const filteredImages =
    selectedCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  useEffect(() => {
    if (!autoPlay || fullscreenIndex === null) return;

    const interval = setInterval(() => {
      setFullscreenIndex((prev) => {
        if (prev === null) return 0;
        return (prev + 1) % filteredImages.length;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay, fullscreenIndex, filteredImages.length]);

  const handleNextImage = () => {
    if (fullscreenIndex !== null) {
      setFullscreenIndex((prev) => {
        if (prev === null) return 0;
        return (prev + 1) % filteredImages.length;
      });
    }
  };

  const handlePrevImage = () => {
    if (fullscreenIndex !== null) {
      setFullscreenIndex((prev) => {
        if (prev === null) return 0;
        return prev === 0 ? filteredImages.length - 1 : prev - 1;
      });
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Page Header */}
      <section className="py-16 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-foreground mb-4">
            Gallery
          </h1>
          <p className="text-xl text-muted-foreground font-lato max-w-2xl">
            Immerse yourself in the cinematic beauty of Tajikistan through our curated collection
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 border-b border-border">
        <div className="container">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setFullscreenIndex(null);
                }}
                className={`px-6 py-2 rounded font-lato font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, idx) => (
              <div
                key={idx}
                className="relative group cursor-pointer overflow-hidden rounded border border-border hover:shadow-lg transition-shadow"
                onClick={() => {
                  setFullscreenIndex(idx);
                  setAutoPlay(true);
                }}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 film-grain opacity-20" />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                  <h3 className="text-white font-playfair font-bold text-lg mb-1">
                    {image.title}
                  </h3>
                  <p className="text-white/80 font-lato text-sm mb-3">
                    {image.category}
                  </p>
                  <div className="flex items-center gap-2 text-white/70">
                    <Maximize2 size={16} />
                    <span className="text-sm">Click to view</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Viewer */}
      {fullscreenIndex !== null && (
        <FullscreenViewer
          image={filteredImages[fullscreenIndex]}
          onClose={() => setFullscreenIndex(null)}
          onNext={handleNextImage}
          onPrev={handlePrevImage}
        />
      )}

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Ready to Experience This Beauty?
          </h2>
          <p className="text-lg font-lato mb-8 max-w-2xl mx-auto">
            Contact us to book your unforgettable Tajikistan adventure
          </p>
          <a
            href="https://wa.link/ilvyha"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded hover:opacity-90 transition-opacity font-lato font-bold text-lg"
          >
            Start Your Journey
            <ChevronRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
}
