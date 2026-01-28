import React, { useState } from 'react';


// --- PolaroidFlip component ---
type PolaroidProps = {
  img: string;
  label: string;
  style: React.CSSProperties;
  onClick: () => void;
};

function Polaroid({ img, label, style, onClick }: PolaroidProps) {
  return (
    <div
      className="absolute w-36 h-44 p-2 shadow-lg cursor-pointer"
      style={{ ...style, background: 'none', zIndex: 5 }}
      onClick={onClick}
    >
      <div className="absolute w-full h-full bg-neutral-200 border border-neutral-300">
        <div
          className="w-full h-32 bg-neutral-400 mb-1"
          style={{
            backgroundImage: `url('${img}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>
        <p className="text-center text-sm text-neutral-600" style={{ fontFamily: 'Arial, sans-serif' }}>{label}</p>
      </div>
    </div>
  );
}

export function AboutPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalText, setModalText] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);
  // Polaroid data
  const polaroids = [
    {
      key: 'top-left',
      style: { top: '12%', left: '10%', transform: 'rotate(-8deg)' },
      img: '/images/boston_celtics.jpg',
      label: 'celtics',
      back: 'I got into basketball and the Celtics once COVID-19 hit and everyone went remote. NBA 2k20 was free on Xbox for the year so I spent hundreds of hours playing it. I made a center and went on the Celtics since my friend said they needed a big man. Ever since, they\'re my favorite team. My favorite player is Jayson Tatum.'
    },
    {
      key: 'top-right',
      style: { top: '20%', right: '15%', transform: 'rotate(12deg)' },
      img: '/images/scotland.webp',
      label: 'scotland',
      back: 'I travelled out of the country to see Ireland, Scotland, and England. Honestly, England was just America if it had better public transportation and was walkable. Ireland was scary because there was still ongoing terrorist attacks using car bombs. Finally, Scotland was probably the most peaceful place. There were no conflicts, and so much greenery.'
    },
    {
      key: 'bottom-left',
      style: { bottom: '18%', left: '18%', transform: 'rotate(6deg)' },
      img: '/images/Weezer-Rivers-Cuomo.jpg',
      label: 'guitarist',
      back: 'I was originally into rap as a kid, but my older brother also introduced me to rock and metal. I always loved Guitar Hero and Rock Band when they first came out. So eventually, I got my first guitar nearly half a decade ago. I also purchased an acoustic a couple of years ago. I\'d like to be able to play bass and drums one day.'
    },
    {
      key: 'bottom-right',
      style: { bottom: '12%', right: '12%', transform: 'rotate(-14deg)' },
      img: '/images/last_polaroid.jpg',
      label: 'weezer concert',
      back: 'My first concert ever was a Weezer concert in Houston. I went with my friends, and we sat in the nosebleeds. They had opening acts like dinosaur jr and the Flaming Lips. The Flaming Lips had these giant balloon monsters and lasers for one of their songs. Weezer\'s part was okay.'
    }
  ];

  return (
    <div 
      className="min-h-screen relative flex items-center justify-center overflow-hidden py-12"
      style={{
        backgroundImage: `url("/images/polaroid_final.png")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Darker overlay for less light */}
      <div className="absolute inset-0 bg-black/80"></div>

      {/* Scattered Polaroids - Click to open modal */}
      {polaroids.map((polaroid) => (
        <Polaroid
          key={polaroid.key}
          img={polaroid.img}
          label={polaroid.label}
          style={polaroid.style}
          onClick={() => {
            setModalText(polaroid.back);
            setModalOpen(true);
          }}
        />
      ))}

      {/* Modal for polaroid back text - Polaroid style */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white border-4 border-neutral-300 shadow-2xl" style={{ borderRadius: '18px', width: '400px', minHeight: '520px', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0', position: 'relative' }}>
            {/* Large image area at top */}
            <div className="w-full" style={{ height: '320px', background: '#e5e7eb', borderBottom: '2px solid #d1d5db', borderTopLeftRadius: '14px', borderTopRightRadius: '14px', overflow: 'hidden' }}>
              {/* Find the image for the current modalText */}
              {(() => {
                const polaroid = polaroids.find(p => p.back === modalText);
                if (polaroid) {
                  return <img src={polaroid.img} alt={polaroid.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />;
                }
                return null;
              })()}
            </div>
            {/* Text area below image */}
            <div className="w-full px-6 py-4 flex-1 flex items-center justify-center" style={{ minHeight: '120px' }}>
              <span className="text-[1rem] text-neutral-800 text-center" style={{ fontFamily: 'Arial, sans-serif' }}>{modalText}</span>
            </div>
              {/* Close button at very bottom, outside text area */}
              <div className="w-full flex justify-center" style={{ marginBottom: '18px', marginTop: 'auto' }}>
                <button
                  className="px-5 py-2 bg-neutral-800 text-white rounded hover:bg-neutral-700 transition"
                  onClick={() => setModalOpen(false)}
                >
                  Close
                </button>
              </div>
          </div>
        </div>
      )}


      {/* ...removed extra polaroid... */}

      {/* Center Album Case - Flat Minimal with Flip Animation */}
      <div className="relative z-10 flex items-center gap-16 max-w-5xl mx-auto px-8">
        {/* Album Cover - Flippable */}
        <div 
          className="relative flex-shrink-0 cursor-pointer"
          style={{
            width: '320px',
            height: '320px',
            perspective: '1000px',
          }}
          onClick={() => setIsFlipped(f => !f)}
        >
          {/* Simple shadow - flat */}
          <div className="absolute inset-0 bg-black/50 blur-xl translate-y-4 translate-x-2"></div>
          {/* Flip Container */}
          <div 
            className="relative w-full h-full transition-transform duration-700"
            style={{
              transformStyle: 'preserve-3d',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {/* FRONT - Album Cover */}
            <div 
              className="absolute w-full h-full shadow-xl border-4 border-neutral-300"
              style={{
                backfaceVisibility: 'hidden',
                backgroundImage: `url("/images/album_blackbar_blur_cover.png")`,
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            >
              {/* Subtle arrow pointing right with "me" text */}
              <div 
                className="absolute flex items-center gap-1 opacity-60"
                style={{
                  filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))',
                  top: '60%',
                  right: '140px',
                  transform: 'translateY(-50%)',
                }}
              >
                <span 
                  className="text-white text-sm font-light"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.7)',
                    letterSpacing: '0.05em'
                  }}
                >
                  me
                </span>
                <div 
                  className="text-white text-lg"
                  style={{
                    textShadow: '1px 1px 2px rgba(0,0,0,0.7)',
                    transform: 'translateY(-1px)',
                  }}
                >
                  →
                </div>
              </div>
            </div>

            {/* BACK - Album Tracklist */}
            <div 
              className="absolute w-full h-full bg-neutral-900 shadow-xl border-4 border-neutral-300 p-6"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                backgroundImage: `url("/images/blurred_albumback.jpg")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              {/* Dark overlay for readability */}
              <div className="absolute inset-0 bg-black/70"></div>
              {/* Tracklist Content */}
              <div className="relative h-full flex flex-col justify-center">
                <h2 
                  className="text-neutral-300 text-lg mb-3 text-center"
                  style={{ 
                    fontFamily: 'Arial, sans-serif', 
                    fontWeight: 300,
                    opacity: 1,
                    letterSpacing: '0.1em'
                  }}
                >
                  who am i?
                </h2>
                {/* 🎵 CUSTOMIZATION - EDIT YOUR TRACKLIST HERE: */}
                <div className="space-y-1.5">
                  <div className="flex items-start gap-3">
                    <span 
                      className="text-neutral-500 text-xs flex-shrink-0"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 0.85 }}
                    >
                      01.
                    </span>
                    <p 
                      className="text-neutral-300 text-xs"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 1 }}
                    >
                      my name is fernando.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span 
                      className="text-neutral-500 text-xs flex-shrink-0"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 0.85 }}
                    >
                      02.
                    </span>
                    <p 
                      className="text-neutral-300 text-xs"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 1 }}
                    >
                      i write my own music.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span 
                      className="text-neutral-500 text-xs flex-shrink-0"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 0.85 }}
                    >
                      03.
                    </span>
                    <p 
                      className="text-neutral-300 text-xs"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 1 }}
                    >
                      i aced every college calculus class but nearly failed high school math.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span 
                      className="text-neutral-500 text-xs flex-shrink-0"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 0.85 }}
                    >
                      04.
                    </span>
                    <p 
                      className="text-neutral-300 text-xs"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 1 }}
                    >
                      my favorite food to make and eat is steak medium rare.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span 
                      className="text-neutral-500 text-xs flex-shrink-0"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 0.85 }}
                    >
                      05.
                    </span>
                    <p 
                      className="text-neutral-300 text-xs"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 1 }}
                    >
                      i love tutoring for math and coding.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span 
                      className="text-neutral-500 text-xs flex-shrink-0"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 0.85 }}
                    >
                      06.
                    </span>
                    <p 
                      className="text-neutral-300 text-xs"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 1 }}
                    >
                      my favorite movies are coraline and fight club.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span 
                      className="text-neutral-500 text-xs flex-shrink-0"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 0.85 }}
                    >
                      07.
                    </span>
                    <p 
                      className="text-neutral-300 text-xs"
                      style={{ fontFamily: 'Arial, sans-serif', opacity: 1 }}
                    >
                      my favorite drink is red bull and crown royal.
                    </p>
                  </div>
                </div>
                {/* Bottom metadata */}
                <div className="mt-8 pt-4 border-t border-neutral-700/30">
                  <p 
                    className="text-neutral-500 text-xs text-center"
                    style={{ fontFamily: 'Arial, sans-serif', opacity: 0.3 }}
                  >
                    click to flip back
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Text - Very Transparent, Flat */}
        <div className="relative flex flex-col gap-2">
          <p 
            className="text-neutral-300 text-2xl leading-relaxed"
            style={{
              fontFamily: 'Arial, sans-serif',
              fontWeight: 300,
              opacity: 0.35,
              letterSpacing: '0.05em',
            }}
          >
            see the<br />
            otherside.<br />
            click it
          </p>
          
          {/* Flat line - darkened for navigation bar */}
          <div 
            className="w-12 h-px bg-neutral-700 mt-2"
            style={{ opacity: 0.5 }}
          ></div>
          
          {/* Very subtle text */}
          <p 
            className="text-neutral-400 text-xs mt-3"
            style={{ 
              fontFamily: 'Arial, sans-serif',
              opacity: 0.25,
              letterSpacing: '0.1em'
            }}
          >
            late night
          </p>
        </div>
      </div>
    </div>
  );
}
