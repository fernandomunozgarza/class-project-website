import { useState } from 'react';

interface Album {
  title: string;
  artist: string;
  year: string;
  color: string;
  thoughts: string;
  favoriteTrack?: string;
  rating?: string;
  coverImage?: string; // New optional property for custom cover images
}

export function MusicPage() {
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);

  const albums: Album[] = [
    { 
      title: "Alive 2007", 
      artist: "Daft Punk", 
      year: "2007",
      color: "from-orange-400 via-pink-400 to-purple-400",
      coverImage: "/images/daftpunk_alive2007.png",
      thoughts: "Possibly the greatest live show of all time. Mixes all of their previous songs into new perfect tracks. EDM gamechanger.",
      favoriteTrack: "Superheroes / Human After All / Rock'n Roll",
      rating: "10/10"
    },
    { 
      title: "Donuts", 
      artist: "J Dilla", 
      year: "2006",
      color: "from-red-500 to-gray-800",
      coverImage: "/images/Jdilla_donuts_albumcover.jpg",
      thoughts: "The final breath from J Dilla. Dying from lupus, this was his goodbye. All spoken through instrumental.",
      favoriteTrack: "Stop",
      rating: "10/10"
    },
    { 
      title: "My Beautiful Dark Twisted Fantasy", 
      artist: "Kanye West", 
      year: "2010",
      color: "from-blue-400 to-cyan-600",
      coverImage: "/images/kanyewest_mybeautifuldarktwistedfantasy.jpg",
      thoughts: "Everyone hated Kanye. I think this album nearly excuses what he did (pre crazy). Every sound is crafted and produced to perfection.",
      favoriteTrack: "All Of The Lights",
      rating: "10/10"
    },
    { 
      title: "Man on the Moon: The End of Day", 
      artist: "Kid Cudi", 
      year: "2009",
      color: "from-purple-500 to-blue-600",
      coverImage: "/images/kidcudi_manonthemoontheendofday.jpg",
      thoughts: "Actually one of those albums that saves lives. Introduced spacey beats to rap and deep, but not preachy lyrics.",
      favoriteTrack: "Man On The Moon",
      rating: "10/10"
    },
    { 
      title: "The Bends", 
      artist: "Radiohead", 
      year: "1995",
      color: "from-yellow-600 to-red-600",
      coverImage: "/images/radiohead_thebends.jpg",
      thoughts: "Right before they got really artsy. A perfect mix of rock and complexity, needed to save their career from being known as the Creep guys.",
      favoriteTrack: "The Bends",
      rating: "9/10"
    },
    { 
      title: "Siamese Dream", 
      artist: "The Smashing Pumpkins", 
      year: "1993",
      color: "from-gray-600 to-red-800",
      coverImage: "/images/thesmashingpumpkins_siamesedream.jpg",
      thoughts: "One of the greatest sounds from the '90s, meticulously crafted by Billy Corgan.",
      favoriteTrack: "Mayonaise",
      rating: "9.5/10"
    },
    { 
      title: "Pinkerton", 
      artist: "Weezer", 
      year: "1996",
      color: "from-blue-200 to-gray-400",
      coverImage: "/images/weezer_pinkerton_albumcover.jpg",
      thoughts: "One of the birthplaces of emo. Too ahead of its time, but a very raw experience of Rivers telling his deepest fears and desires.",
      favoriteTrack: "Tragic Girl",
      rating: "10/10"
    },
    { 
      title: "Because the Internet", 
      artist: "Childish Gambino", 
      year: "2013",
      color: "from-gray-600 to-gray-800", // Fallback color
      coverImage: "/images/childishgambino_because the internet.gif",
      thoughts: "Donald Glover's magnum opus. To save his career after being called corny and for white guys, his deepest inner thoughts were laid out for everyone to see. ",
      favoriteTrack: "II. Shadows",
      rating: "10/10"
    },
  ];

  return (
    <div 
      className="min-h-[600px] -m-6 p-12 relative"
      style={{
        // 🖼️ CUSTOMIZATION: Add your own background image for the Music page
        // Example: backgroundImage: 'url("/images/music-background.jpg")'
        backgroundImage: 'url("/images/musicpagebackground.jpg")',  // Currently empty - add your image path here
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: '#f5f5f5'  // Fallback color if no image
      }}
    >
      {/* Overlay for readability if background image is added */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-orange-100/90 via-pink-50/90 to-blue-50/90"></div> */}

      {/* Content */}
      <div className="relative z-10">
        {/* In Rainbows Inspired Header */}
        <div className="text-center mb-12">
          <div className="relative inline-block">
            <h1 
              className="text-6xl font-light text-white mb-2 tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
              style={{ textShadow: '0 2px 12px rgba(0,0,0,0.7), 0 1px 0 #222' }}
            >
              music
            </h1>
            <div className="absolute -bottom-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
          </div>
          <p 
            className="text-sm mt-6 font-light tracking-widest text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.7), 0 1px 0 #222' }}
          >
            ALBUM COLLECTION
          </p>
        </div>

        {/* Rainbow Color Blocks */}
        <div className="flex h-3 mb-12 gap-1">
          <div className="flex-1 bg-red-400"></div>
          <div className="flex-1 bg-orange-400"></div>
          <div className="flex-1 bg-yellow-400"></div>
          <div className="flex-1 bg-green-400"></div>
          <div className="flex-1 bg-blue-400"></div>
          <div className="flex-1 bg-purple-400"></div>
          <div className="flex-1 bg-pink-400"></div>
        </div>

        {/* Album Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {albums.map((album, index) => (
            <div
              key={index}
              onClick={() => setSelectedAlbum(album)}
              className="group cursor-pointer"
            >
              {/* Album Cover */}
              <div 
                className={`aspect-square rounded shadow-lg mb-3 
                  transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl
                  flex items-center justify-center relative overflow-hidden`}
                style={album.coverImage ? {
                  backgroundImage: `url("${album.coverImage}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                } : {}}
              >
                {/* Gradient background only if no cover image */}
                {!album.coverImage && (
                  <div className={`absolute inset-0 bg-gradient-to-br ${album.color}`}></div>
                )}
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <span className="text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    VIEW DETAILS
                  </span>
                </div>
              </div>
              
              {/* Album Info */}
              <div className="text-center">
                <h3 
                  className="font-light text-white mb-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
                  style={{ textShadow: '0 2px 8px rgba(0,0,0,0.7), 0 1px 0 #222' }}
                >
                  {album.title}
                </h3>
                <p 
                  className="text-xs font-light text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
                  style={{ textShadow: '0 2px 8px rgba(0,0,0,0.7), 0 1px 0 #222' }}
                >
                  {album.artist} • {album.year}
                </p>
                {album.rating && (
                  <p 
                    className="text-xs mt-1 font-semibold"
                    style={{ color: '#fff700', textShadow: '0 2px 12px #000, 0 1px 0 #222' }}
                  >
                    {album.rating}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Listening Notes */}
        <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur-sm p-8 rounded shadow-lg border border-gray-200">
          <h2 className="text-2xl font-light mb-4 text-gray-800 border-b border-gray-300 pb-3">
            listening notes
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed font-light mb-4">
            I think each album is a slice of me, representing a past or current me. 
          </p>
          <p className="text-sm text-gray-600 leading-relaxed font-light">
            Each of these artists just bring something raw and authentic.
          </p>
        </div>
      </div>

      {/* Modal for Album Details */}
      {selectedAlbum && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-8 backdrop-blur-sm"
          onClick={() => setSelectedAlbum(null)}
        >
          <div
            className="max-w-2xl w-full bg-white rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={`bg-gradient-to-r ${selectedAlbum.color} p-8 text-white relative`}>
              <button
                onClick={() => setSelectedAlbum(null)}
                className="absolute top-4 right-4 text-white/80 hover:text-white text-3xl leading-none"
              >
                ×
              </button>
              <h2 className="text-4xl font-light mb-2">{selectedAlbum.title}</h2>
              <p className="text-white/90 font-light">{selectedAlbum.artist} • {selectedAlbum.year}</p>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              <div className="mb-6">
                <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-3 font-light">Thoughts</h3>
                <p className="text-gray-700 leading-relaxed font-light">{selectedAlbum.thoughts}</p>
              </div>

              {selectedAlbum.favoriteTrack && (
                <div className="mb-6">
                  <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-2 font-light">Favorite Track</h3>
                  <p className="text-gray-800 font-light">{selectedAlbum.favoriteTrack}</p>
                </div>
              )}

              {selectedAlbum.rating && (
                <div className="border-t border-gray-200 pt-6 mt-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm uppercase tracking-wider text-gray-500 font-light">Rating</span>
                    <span className="text-2xl text-orange-500 font-light">{selectedAlbum.rating}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}