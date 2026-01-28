import { useState } from 'react';
import Masonry from 'react-responsive-masonry';

interface ActivismImage {
  src: string;
  caption: string;
  description?: string;
  location?: string;
  year?: string;
}

export function ActivismPage() {
  const [selectedImage, setSelectedImage] = useState<ActivismImage | null>(null);

  // 🖼️ CUSTOMIZATION: Replace these images with your own activism/documentary photos
  // Each image object has a "src" property where you can add your image URLs
  const images: ActivismImage[] = [
    {
      src: "/images/malcolm_x.jpg", // 🖼️ Replace with your image
      caption: "malcolm x",
      description: "human rights activist and muslim minister who became an international spokesman for black nationalism and the rights of african americans.",
      location: "queens, new york",
      year: "1964"
    },
    {
      src: "/images/huey_newton.jpg",
      caption: "huey newton",
      description: "co-founder of the black panther party, revolutionary activist who fought for black liberation and community self-defense.",
      year: "1967"
    },
    {
      src: "/images/fred_hampton.jpg",
      caption: "fred hampton",
      description: "chairman of the illinois chapter of the black panther party, assassinated at age 21 by chicago police and the fbi.",
      location: "chicago, illinois",
      year: "1969"
    },
    {
      src: "/images/david_sanchez.jpg",
      caption: "david sanchez",
      description: "co-founder of the brown berets, chicano activist who organized for educational reform and against police brutality in east los angeles.",
      location: "east los angeles",
      year: "unknown"
    },
    {
      src: "/images/cointelpro.png",
      caption: "cointelpro",
      description: "fbi's counterintelligence program that targeted civil rights leaders, black nationalists, and anti-war activists through surveillance, infiltration, and disruption.",
      year: "1956-1971"
    },
    {
      src: "/images/carlos_montes.jpg",
      caption: "carlos montes",
      description: "brown berets leader and chicano activist who organized against police brutality and for educational rights in the chicano community.",
      location: "los angeles, california",
      year: "1968"
    },
    {
      src: "/images/brown_berets.webp",
      caption: "brown berets",
      description: "chicano youth organization that fought for educational reform, against police brutality, and for mexican american civil rights.",
      location: "california",
      year: "unknown"
    },
    {
      src: "/images/operation_wetback.jpg",
      caption: "operation wetback",
      description: "when the us begged for mexicans to come over to work in exchange for homes, money, and citizenship. they were later deported en masse after their work was done, usually under harsh conditions.",
      year: "1954"
    },
    {
      src: "/images/bpp_attack.jpg",
      caption: "attacks on breakfast programs",
      description: "fbi and local police targeted the black panther party's free breakfast program for children, destroying community efforts by pissing on and poisoning the food.",
      year: "1969"
    },
    {
      src: "/images/Tulsaracemassacre.webp",
      caption: "tulsa race massacre",
      description: "the aftermath of one of the wealthiest black communities in america, destroyed with fire by white supremacists. setting back minorities one more time.",
      location: "tulsa, oklahoma",
      year: "1921"
    }
  ];

  return (
    <div className="min-h-[600px] -m-6 p-0 bg-neutral-100">
      {/* Header Section - Just the background image */}
      <div 
        className="border-b-4 border-black py-12 px-8"
        style={{
          backgroundImage: `url("/images/humanafterall_upscaled.jpeg")`,
          backgroundSize: 'cover',
          backgroundPosition: '50% 45%'
        }}
      ></div>
      <div className="relative min-h-screen bg-neutral-100">
        {/* Gallery Content */}
        <div className="relative max-w-7xl mx-auto px-12 py-16">
          <Masonry columnsCount={3} gutter="20px">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative group cursor-pointer overflow-hidden bg-white border border-neutral-300 hover:border-black hover:shadow-2xl transition-all duration-300"
                onClick={() => setSelectedImage(image)}
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.caption}
                    className="w-full h-auto grayscale contrast-110 group-hover:contrast-100 transition-all duration-300"
                    style={{ display: 'block' }}
                  />
                </div>
                
                {/* Caption */}
                <div className="bg-white px-4 py-3 border-t border-neutral-200">
                  <p 
                    className="text-black text-sm mb-1 italic"
                    style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif', fontWeight: 400 }}
                  >
                    {image.caption}
                  </p>
                  {image.year && (
                    <p className="text-neutral-500 text-xs italic" style={{ fontFamily: 'Arial, sans-serif' }}>
                      {image.year}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </Masonry>
        </div>
      </div>

      {/* Expanded Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-8 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="max-w-4xl w-full bg-white relative overflow-y-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-black px-8 py-6 flex justify-between items-center border-b-4 border-black sticky top-0 z-10">
              <h2 
                className="text-white text-2xl lowercase italic"
                style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif', fontWeight: 300, letterSpacing: '0.05em' }}
              >
                {selectedImage.caption}
              </h2>
              <button
                onClick={() => setSelectedImage(null)}
                className="text-white hover:text-neutral-400 text-4xl leading-none transition-colors"
              >
                ×
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8 bg-neutral-50">
              {/* Large Image - Constrained */}
              <div className="mb-8 border-4 border-black">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.caption}
                  className="w-full h-auto max-h-[50vh] object-contain grayscale contrast-110 bg-black"
                />
              </div>

              {/* Image Info Grid */}
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 
                    className="text-black text-sm mb-4 lowercase tracking-wider border-b-2 border-black pb-2 italic"
                    style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif', fontWeight: 300 }}
                  >
                    description
                  </h3>
                  <p className="text-neutral-700 text-sm leading-relaxed italic" style={{ fontFamily: 'Georgia, serif' }}>
                    {selectedImage.description}
                  </p>
                </div>

                <div>
                  <h3 
                    className="text-black text-sm mb-4 lowercase tracking-wider border-b-2 border-black pb-2 italic"
                    style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif', fontWeight: 300 }}
                  >
                    details
                  </h3>
                  <div className="space-y-3 text-sm italic" style={{ fontFamily: 'Arial, sans-serif' }}>
                    {selectedImage.location && (
                      <div className="flex gap-3">
                        <span className="text-neutral-500 w-20">location:</span>
                        <span className="text-neutral-800">{selectedImage.location}</span>
                      </div>
                    )}
                    {selectedImage.year && (
                      <div className="flex gap-3">
                        <span className="text-neutral-500 w-20">year:</span>
                        <span className="text-neutral-800">{selectedImage.year}</span>
                      </div>
                    )}
                    <div className="flex gap-3">
                      <span className="text-neutral-500 w-20">medium:</span>
                      <span className="text-neutral-800">photography</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quote */}
              <div className="mt-10 pt-8 border-t-2 border-neutral-300">
                <p className="text-neutral-600 italic text-sm text-center" style={{ fontFamily: 'Georgia, serif' }}>
                  "It is our duty to fight for our freedom.
It is our duty to win.
We must love each other and support each other.
We have nothing to lose but our chains.."
                  <span className="block mt-3 text-xs italic text-neutral-500 lowercase tracking-wider">
                    — Assata Shakur
                  </span>
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-neutral-100 px-8 py-6 border-t border-neutral-300">
              <button
                onClick={() => setSelectedImage(null)}
                className="w-full bg-black text-white py-3 hover:bg-neutral-800 transition-colors italic"
                style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif', fontWeight: 300, letterSpacing: '0.05em' }}
              >
                close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}