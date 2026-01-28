import { useState } from 'react';

export function TVShowsPage() {
  // 📺 CUSTOMIZATION: Replace with your own YouTube embed URL
  // To get embed URL: Go to YouTube video → Share → Embed → Copy the src URL
  // Example: 'https://www.youtube.com/embed/YOUR_VIDEO_ID'
  const [currentVideoUrl, setCurrentVideoUrl] = useState('https://www.youtube.com/embed/9L7lJ_GMLLY?list=PLV94LfOfkQ84g5sx4-gWEcr9rhSPitooL&index=48');

  // 📺 CUSTOMIZATION: Replace these with your own video recommendations
  // Each video needs an embedUrl property for the video player
  const recommendedVideos = [
    {
      id: 1,
      title: "The Sopranos",
      channel: "David Chase",
      views: "18.2M",
      uploaded: "27 years ago",
      thumbnailUrl: "/images/Tony_Soprano_finale.jpg",
      duration: "12:45",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 2,
      title: "Malcolm in the Middle",
      channel: "Linwood Boomer",
      views: "10.2M",
      uploaded: "26 years ago",
      thumbnailUrl: "/images/malcolm_middle.webp",
      duration: "8:32",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 3,
      title: "The Good Place",
      channel: "Michael Schur",
      views: "4.6M",
      uploaded: "9 years ago",
      thumbnailUrl: "/images/the_good_place.png",
      duration: "15:20",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 4,
      title: "The Boondocks",
      channel: "Aaron McGruder",
      views: "1.5M",
      uploaded: "20 years ago",
      thumbnailUrl: "/images/the_boondocks.jpg",
      duration: "10:15",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 5,
      title: "Ed Edd n Eddy",
      channel: "Danny Antonucci",
      views: "1.7M",
      uploaded: "27 years ago",
      thumbnailUrl: "/images/ededdneddy.jpg",
      duration: "14:02",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 6,
      title: "SpongeBob SquarePants",
      channel: "Stephen Hillenburg",
      views: "2.1M",
      uploaded: "26 years ago",
      thumbnailUrl: "/images/spongebob.webp",
      duration: "18:47",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 7,
      title: "Community",
      channel: "Dan Harmon",
      views: "4.3M",
      uploaded: "16 years ago",
      thumbnailUrl: "/images/community-cast.jpg",
      duration: "11:28",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 8,
      title: "It's Always Sunny in Philadelphia",
      channel: "Rob, Charlie, and Glenn",
      views: "1.1M",
      uploaded: "20 years ago",
      thumbnailUrl: "/images/itsalwayssunnyinphiladelphia.webp",
      duration: "9:53",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 9,
      title: "Breaking Bad",
      channel: "Vince Gilligan",
      views: "1.5M",
      uploaded: "18 years ago",
      thumbnailUrl: "/images/breakingbad.jpg",
      duration: "13:17",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      id: 10,
      title: "Better Call Saul",
      channel: "Vince Gilligan and Peter Gould",
      views: "1.3M",
      uploaded: "10 years ago",
      thumbnailUrl: "/images/better-call-saul.jpg",
      duration: "16:44",
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
  ];

  return (
    <div className="bg-gray-50 -m-6 p-6 min-h-[600px]">
      {/* YouTube 2005 Header */}
      <div className="bg-white border border-[#d4c5a9] rounded-sm shadow-sm mb-4">
        <div className="bg-gradient-to-b from-[#f5f0e8] to-[#e8dcc8] px-5 py-3 border-b border-[#d4c5a9]">
          <h1 
            className="text-[#8b7355] text-2xl mb-1"
            style={{ 
              fontFamily: 'Arial, sans-serif',
              fontWeight: 'bold',
              textShadow: '1px 1px 0px rgba(255,255,255,0.8)',
              imageRendering: 'pixelated',
              WebkitFontSmoothing: 'none',
              MozOsxFontSmoothing: 'grayscale'
            }}
          >
            nostalgia
          </h1>
          <p 
            className="text-[#9d8b73] text-xs"
            style={{ 
              fontFamily: 'Verdana, sans-serif',
              imageRendering: 'pixelated',
              WebkitFontSmoothing: 'none'
            }}
          >
            broadcast yourself
          </p>
        </div>
        <div className="p-4 bg-white">
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Search"
              className="flex-1 px-3 py-1 border border-[#c9b899] bg-white text-sm"
              style={{ fontFamily: 'Arial, sans-serif' }}
            />
            <button 
              className="bg-[#d4a574] hover:bg-[#c99b6a] text-white border border-[#c9b899] px-6 py-1 text-sm"
              style={{ fontFamily: 'Arial, sans-serif', fontWeight: 'bold' }}
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout - Video Player + Sidebar */}
      <div className="flex gap-4">
        {/* Left Column - Main Video Player */}
        <div className="flex-1">
          {/* Video Player */}
          <div className="bg-white border border-gray-300 rounded-sm shadow-sm mb-4">
            <div className="aspect-video bg-black">
              <iframe
                width="100%"
                height="100%"
                src={currentVideoUrl}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>

          {/* Video Title & Stats */}
          <div className="bg-white border border-[#d4c5a9] rounded-sm shadow-sm p-4 mb-4">
            <h2 
              className="text-xl mb-2 text-[#5a4a3a]"
              style={{ 
                fontFamily: 'Arial, sans-serif',
                fontWeight: 'bold'
              }}
            >
               Japanese Ghost Girl in Mirror 
            </h2>
            
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#e8dcc8]">
              <div className="text-xs text-[#9d8b73]" style={{ fontFamily: 'Verdana, sans-serif' }}>
                <p>1,286,958 views • Added: Sep 12, 2007</p>
              </div>
              
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-[#d4a574] text-base">★</span>
                ))}
                <span className="text-xs text-[#9d8b73] ml-1" style={{ fontFamily: 'Verdana, sans-serif' }}>(5.0)</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mb-3">
              <button 
                className="bg-[#f0eadc] hover:bg-[#e8dcc8] border border-[#c9b899] px-4 py-1 text-xs"
                style={{ fontFamily: 'Arial, sans-serif', fontWeight: 'bold' }}
              >
                + Add to Favorites
              </button>
              <button 
                className="bg-[#f0eadc] hover:bg-[#e8dcc8] border border-[#c9b899] px-4 py-1 text-xs"
                style={{ fontFamily: 'Arial, sans-serif', fontWeight: 'bold' }}
              >
                Share
              </button>
              <button 
                className="bg-[#f0eadc] hover:bg-[#e8dcc8] border border-[#c9b899] px-4 py-1 text-xs"
                style={{ fontFamily: 'Arial, sans-serif', fontWeight: 'bold' }}
              >
                Flag
              </button>
            </div>

            {/* Channel Info */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gray-300 border border-gray-300 shrink-0"></div>
              <div>
                <p 
                  className="text-sm font-bold text-gray-900"
                  style={{ fontFamily: 'Arial, sans-serif' }}
                >
                  n4zm1
                </p>
                <p 
                  className="text-xs text-gray-600"
                  style={{ fontFamily: 'Verdana, sans-serif' }}
                >
                  Subscribe • 24,892 subscribers
                </p>
              </div>
            </div>
          </div>

          {/* Description Box */}
          <div className="bg-white border border-gray-300 rounded-sm shadow-sm p-4 mb-4">
            <h3 
              className="text-sm font-bold mb-3 text-gray-900"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              Description:
            </h3>
            <p 
              className="text-sm text-gray-700 mb-3 leading-relaxed"
              style={{ fontFamily: 'Verdana, sans-serif' }}
            >
              Look at the Mirror !!!
            </p>
            <p 
              className="text-sm text-gray-700 mb-3 leading-relaxed"
              style={{ fontFamily: 'Verdana, sans-serif' }}
            >
              Shows covered: The Sopranos, Malcolm in The Middle, The Good Place, The Boondocks, Ed Edd n Eddy, SpongeBob SquarePants, Community, It's Always Sunny in Philadelphia, Breaking Bad, and Better Call Saul.
            </p>
            <div className="text-xs text-gray-600 space-y-1" style={{ fontFamily: 'Verdana, sans-serif' }}>
              <p>Category: Entertainment</p>
              <p>Tags: television tv golden-age sopranos wire drama</p>
              <p>URL: http://www.nostalgia.com/watch?v=dQw4w9WgXcQ</p>
            </div>
          </div>

          {/* Comments Section */}
          <div className="bg-white border border-gray-300 rounded-sm shadow-sm p-4">
            <h3 
              className="text-sm font-bold mb-4 pb-2 border-b border-gray-200 text-gray-900"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              Comments & Responses
            </h3>
            
            {/* Comment Box */}
            <div className="bg-gray-50 border border-gray-300 p-3 mb-4">
              <textarea 
                className="w-full bg-white border border-gray-300 p-2 text-xs resize-none"
                style={{ fontFamily: 'Verdana, sans-serif' }}
                rows={3}
                placeholder="Post a text comment..."
              />
              <div className="flex gap-2 mt-2">
                <button 
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 text-xs"
                  style={{ fontFamily: 'Arial, sans-serif', fontWeight: 'bold' }}
                >
                  Post Comment
                </button>
              </div>
            </div>

            {/* Sample Comments */}
            <div className="space-y-3">
              <div className="border-b border-[#e8dcc8] pb-3">
                <div className="flex items-start gap-2 mb-2">
                  <img src="/images/sopranospfp.jpg" alt="Sopranos PFP" className="w-8 h-8 rounded border border-[#c9b899] object-cover shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs mb-1" style={{ fontFamily: 'Verdana, sans-serif' }}>
                      <span className="font-bold text-[#5a4a3a]">TVfan2005</span> <span className="text-[#9d8b73]">(3 days ago)</span>
                    </p>
                    <p className="text-xs text-[#7a6a5a]" style={{ fontFamily: 'Verdana, sans-serif' }}>
                      THIS is the Bad Place!
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-b border-[#e8dcc8] pb-3">
                <div className="flex items-start gap-2 mb-2">
                  <img src="/images/malcolmpfp.jpg" alt="Malcolm PFP" className="w-8 h-8 rounded border border-[#c9b899] object-cover shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs mb-1" style={{ fontFamily: 'Verdana, sans-serif' }}>
                      <span className="font-bold text-[#5a4a3a]">3Carbon6</span> <span className="text-[#9d8b73]">(1 week ago)</span>
                    </p>
                    <p className="text-xs text-[#7a6a5a]" style={{ fontFamily: 'Verdana, sans-serif' }}>
                      This happened to me as a teenager.
                      I looked up at the mirror and it was like a delay. I saw my reflection look up at me!
                      I was high... but I'm always high and this happened only once. 
                      It was real enough, that it sent a chill up my spine, while I sat frozen in fear.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-b border-[#e8dcc8] pb-3">
                <div className="flex items-start gap-2 mb-2">
                  <img src="/images/tahanipfp.jpg" alt="Tahani PFP" className="w-8 h-8 rounded border border-[#c9b899] object-cover shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs mb-1" style={{ fontFamily: 'Verdana, sans-serif' }}>
                      <span className="font-bold text-[#5a4a3a]">Dingus3000</span> <span className="text-[#9d8b73]">(5 days ago)</span>
                    </p>
                    <p className="text-xs text-[#7a6a5a]" style={{ fontFamily: 'Verdana, sans-serif' }}>
                      It's good to be in something from the ground floor, and I came too late for that, I know. But lately I've been getting a feeling that I came at the end. The best is over
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Related Videos */}
        <div className="w-80 shrink-0">
          <div className="bg-white border border-[#d4c5a9] rounded-sm shadow-sm p-4">
            <h3 
              className="text-sm font-bold mb-4 pb-2 border-b border-[#e8dcc8] text-[#5a4a3a]"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >
              Related Videos
            </h3>
            
            <div className="space-y-3">
              {recommendedVideos.map((video) => (
                <div 
                  key={video.id}
                  className="flex gap-2 cursor-pointer hover:bg-[#f9f6f0] p-1 transition-colors"
                  onClick={() => setCurrentVideoUrl(video.embedUrl)}
                >
                  {/* Thumbnail */}
                  <div className="w-32 aspect-video shrink-0 flex items-center justify-center relative border border-[#d4c5a9] bg-black overflow-hidden">
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title + ' thumbnail'}
                      className="absolute inset-0 w-full h-full object-cover"
                      style={{ zIndex: 1 }}
                    />
                    <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 z-10" style={{ fontFamily: 'Arial, sans-serif', fontSize: '9px' }}>
                      {video.duration}
                    </div>
                  </div>
                  
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 
                      className="text-xs mb-1 leading-tight text-[#5a4a3a] line-clamp-2"
                      style={{ 
                        fontFamily: 'Arial, sans-serif',
                        fontWeight: 'bold'
                      }}
                    >
                      {video.title}
                    </h4>
                    <div className="text-xs text-[#9d8b73]" style={{ fontFamily: 'Verdana, sans-serif', fontSize: '10px' }}>
                      <p>by {video.channel}</p>
                      <p>{video.views} views</p>
                      <p>{video.uploaded}</p>
                    </div>
                    <div className="flex items-center gap-0.5 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star} className="text-[#d4a574] text-xs">★</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pt-6 mt-6 border-t border-[#e8dcc8]">
        <p 
          className="text-xs text-[#9d8b73]"
          style={{ 
            fontFamily: 'Verdana, sans-serif',
            imageRendering: 'pixelated',
            WebkitFontSmoothing: 'none'
          }}
        >
          © 2005 nostalgia • Terms • Privacy • Help • About
        </p>
      </div>
    </div>
  );
}