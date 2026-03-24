import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Design Philosophy: Cinematic Orientalism with Warm Desert Tones
 * - Asymmetric layouts with staggered content
 * - Dynamic image carousels with cinematic transitions
 * - Warm color palette with vintage aesthetic
 * - Smooth animations and parallax effects
 */

const destinations = {
  north: {
    title: "Northern Tajikistan",
    description: "Explore the verdant valleys and ancient cultural heritage of northern Tajikistan",
    regions: [
      {
        name: "Fann Mountains",
        description: "Stunning alpine peaks with pristine lakes and hiking trails",
        activities: ["⛰️ Trekking", "🏔️ Mountaineering", "📸 Photography"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/content_fan_mountain_s_e7fb4104.jpg",
        ],
      },
      {
        name: "Khujand",
        description: "Historic city with ancient fortresses and vibrant bazaars",
        activities: ["🏛️ History", "🛍️ Culture", "🍽️ Cuisine"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Hisor-Fortress-featured_image_da259926.jpg",
        ],
      },
      {
        name: "Panjakent",
        description: "Ancient Silk Road city with archaeological treasures",
        activities: ["🏛️ Archaeology", "📚 History", "🎨 Art"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Panjakent-Samarkand-Border-Crossing-5-1024x683-1_d6b92305.jpg",
        ],
      },
      {
        name: "Yagnob Valley",
        description: "Remote valley preserving ancient traditions and languages",
        activities: ["🌿 Nature", "🏛️ Culture", "🥾 Trekking"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/photo_2025-04-21_10-55-40_117528d5.jpg",
        ],
      },
      {
        name: "Istaravshan",
        description: "Medieval city with traditional crafts and historic bazaars",
        activities: ["🏛️ History", "🎨 Crafts", "🛍️ Shopping"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Istaravshan-2_af221efc.jpg",
        ],
      },
      {
        name: "Rudaki Mausoleum",
        description: "Sacred site honoring the great Persian poet Rudaki",
        activities: ["🏛️ History", "📚 Literature", "🙏 Spirituality"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/14_5a9d7c48.jpg",
        ],
      },
    ],
  },
  south: {
    title: "Southern Tajikistan",
    description: "Discover ancient Buddhist monasteries and sacred historical sites",
    regions: [
      {
        name: "Ajina-teppa Buddhist Monastery",
        description: "Ancient Buddhist site with significant archaeological findings",
        activities: ["🏛️ History", "🧘 Spirituality", "📚 Culture"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/IMG_9869-scaled_2fb53d03.jpg",
        ],
      },
      {
        name: "Tahti Sangin Oxus Temple",
        description: "Ancient temple complex on the banks of the Oxus River",
        activities: ["🏛️ Archaeology", "🌊 Nature", "📸 Photography"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/photo_2025-04-21_17-28-03_fc7a0988.jpg",
        ],
      },
      {
        name: "Chiluchor-Chashma",
        description: "Natural springs with therapeutic mineral waters",
        activities: ["🌿 Nature", "💆 Wellness", "🏊 Bathing"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/content_the_health_spa_7c27770d.jpg",
        ],
      },
      {
        name: "Khoja Mashad Complex",
        description: "Sacred Islamic site with stunning architectural heritage",
        activities: ["🏛️ Architecture", "🙏 Spirituality", "📸 Photography"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/photo_2025-04-21_17-44-55_2dbd04b1.jpg",
        ],
      },
      {
        name: "Khoja Mumin Salt Mountain",
        description: "Unique geological formation with therapeutic salt deposits",
        activities: ["🌿 Geology", "💆 Wellness", "📸 Photography"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/photo_2025-04-21_22-41-23_d8b25571.jpg",
        ],
      },
      {
        name: "Mausoleum Mir Said Ali Khamadoni",
        description: "Important Islamic shrine and pilgrimage site",
        activities: ["🏛️ History", "🙏 Spirituality", "🎨 Art"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Khorog-Tajikistan-the-site-of-the-University-of-Central-Asias-second-campus-and-the_a6d29835.png",
        ],
      },
    ],
  },
  pamir: {
    title: "Pamir Region",
    description: "Experience the raw majesty of the Roof of the World",
    regions: [
      {
        name: "Botanical Garden of Pamir",
        description: "Alpine botanical garden showcasing unique mountain flora",
        activities: ["🌿 Nature", "🌸 Botany", "📸 Photography"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/tajikistan-western-pamir-1-1-1536x864_8a01ccf6.jpg",
        ],
      },
      {
        name: "Garm Chashma Hot Spring",
        description: "Natural thermal springs in pristine mountain setting",
        activities: ["💆 Wellness", "🌿 Nature", "🏊 Bathing"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/content_the_health_spa_7c27770d.jpg",
        ],
      },
      {
        name: "Peak Ismoili Somoni",
        description: "Tajikistan's highest peak at 7,495 meters",
        activities: ["⛰️ Mountaineering", "🧗 Climbing", "🏔️ Trekking"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/photo_2025-04-21_22-43-20-2_020b951c.jpg",
        ],
      },
      {
        name: "Khorog",
        description: "Gateway to the Wakhan Corridor with stunning vistas",
        activities: ["🌿 Nature", "🏔️ Trekking", "📸 Photography"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Khorog-Tajikistan-the-site-of-the-University-of-Central-Asias-second-campus-and-the_a6d29835.png",
        ],
      },
      {
        name: "Wakhan Valley",
        description: "Remote and pristine valley with unique ecosystems",
        activities: ["🌿 Nature", "🦌 Wildlife", "🥾 Trekking"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Karakul_41_ebab6c70.jpg",
        ],
      },
      {
        name: "Pamir Petroglyphs",
        description: "Ancient rock carvings depicting historical scenes",
        activities: ["🏛️ History", "📚 Culture", "📸 Photography"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/14_5a9d7c48.jpg",
        ],
      },
      {
        name: "Karakul Lake",
        description: "High-altitude alpine lake surrounded by snow-capped peaks",
        activities: ["🌿 Nature", "📸 Photography", "🏕️ Camping"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Karakul_41_ebab6c70.jpg",
        ],
      },
      {
        name: "Sarez Lake",
        description: "Dramatic glacial lake nestled in mountain wilderness",
        activities: ["🌿 Nature", "🏕️ Camping", "📸 Photography"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/tajikistan-western-pamir-1-1-1536x864_8a01ccf6.jpg",
        ],
      },
      {
        name: "Yamchun and Kahkaha Fortress",
        description: "Historic fortress ruins overlooking the Panj River",
        activities: ["🏛️ History", "📸 Photography", "🥾 Hiking"],
        images: [
          "https://d2xsxph8kpxj0f.cloudfront.net/310519663471935056/kkNV3oHoKx6VtuuJp9Pdbs/Hisor-Fortress-featured_image_da259926.jpg",
        ],
      },
    ],
  },
};

function DestinationCarousel({ region }: { region: (typeof destinations.north.regions)[0] }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % region.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + region.images.length) % region.images.length);
  };

  return (
    <div className="bg-card rounded border border-border overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image Carousel */}
      <div className="relative h-64 md:h-80 overflow-hidden bg-muted">
        <img
          src={region.images[currentImageIndex]}
          alt={region.name}
          className="w-full h-full object-cover transition-opacity duration-500"
        />
        <div className="absolute inset-0 film-grain opacity-20" />

        {/* Carousel Controls */}
        {region.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-playfair font-bold text-foreground mb-3">{region.name}</h3>
        <p className="text-muted-foreground font-lato mb-4">{region.description}</p>

        {/* Activities */}
        <div className="flex flex-wrap gap-2 mb-6">
          {region.activities.map((activity, idx) => (
            <span key={idx} className="px-3 py-1 bg-muted text-foreground rounded-full text-sm font-lato">
              {activity}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <a
          href="https://wa.link/ilvyha"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition-opacity font-lato font-medium"
        >
          Book via WhatsApp
          <ChevronRight size={16} />
        </a>
      </div>
    </div>
  );
}

export default function Destinations() {
  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Page Header */}
      <section className="py-16 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-foreground mb-4">
            Explore Destinations
          </h1>
          <p className="text-xl text-muted-foreground font-lato max-w-2xl">
            Discover the diverse regions of Tajikistan, from ancient cultural heritage to pristine natural wonders
          </p>
        </div>
      </section>

      {/* Northern Tajikistan */}
      <section className="py-20 border-b border-border">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
              {destinations.north.title}
            </h2>
            <p className="text-lg text-muted-foreground font-lato max-w-3xl">
              {destinations.north.description}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.north.regions.map((region, idx) => (
              <DestinationCarousel key={idx} region={region} />
            ))}
          </div>
        </div>
      </section>

      {/* Southern Tajikistan */}
      <section className="py-20 border-b border-border">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
              {destinations.south.title}
            </h2>
            <p className="text-lg text-muted-foreground font-lato max-w-3xl">
              {destinations.south.description}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.south.regions.map((region, idx) => (
              <DestinationCarousel key={idx} region={region} />
            ))}
          </div>
        </div>
      </section>

      {/* Pamir Region */}
      <section className="py-20">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
              {destinations.pamir.title}
            </h2>
            <p className="text-lg text-muted-foreground font-lato max-w-3xl">
              {destinations.pamir.description}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.pamir.regions.map((region, idx) => (
              <DestinationCarousel key={idx} region={region} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Plan Your Adventure Today
          </h2>
          <p className="text-lg font-lato mb-8 max-w-2xl mx-auto">
            Contact us on WhatsApp to customize your perfect Tajikistan journey
          </p>
          <a
            href="https://wa.link/ilvyha"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded hover:opacity-90 transition-opacity font-lato font-bold text-lg"
          >
            Book Your Tour
            <ChevronRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
}
