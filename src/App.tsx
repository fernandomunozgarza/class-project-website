import { useState } from 'react';
import { MusicPage } from './components/MusicPage';
import { GamesMoviesPage } from './components/GamesMoviesPage';
import { ActivismPage } from './components/ActivismPage';
import { TVShowsPage } from './components/TVShowsPage';
import { MainPage } from './components/MainPage';
import { ThoughtsPage } from './components/ThoughtsPage';
import { AboutPage } from './components/AboutPage';
import { MiniMusicPlayer } from './components/MiniMusicPlayer';

export default function App() {
  const [currentPage, setCurrentPage] = useState('main');

  // Define audio tracks for each page
  // 🎵 CUSTOMIZATION: Add your MP3 files here
  // Place your audio files in the /public/audio folder and reference them like: '/audio/filename.mp3'
  const pageAudioTracks = {
    main: {
      src: '/audio/19 life the biggest troll [andrew au.mp3', // 🎵 ADD YOUR MP3: e.g., '/audio/main-track.mp3'
      name: 'life the biggest troll'
    },
    music: {
      src: '/audio/04 Radiohead - Weird Fishes-Arpeggi.mp3', // 🎵 ADD YOUR MP3: e.g., '/audio/music-track.mp3'
      name: 'weird fishes'
    },
    games: {
      src: '/audio/108-akira_yamaoka-silent_circus-fntx.mp3', // 🎵 ADD YOUR MP3: e.g., '/audio/games-track.mp3'
      name: 'silent circus'
    },
    activism: {
      src: '/audio/Eddie Kendricks - B1 - My People...Hold On.mp3', // 🎵 ADD YOUR MP3: e.g., '/audio/activism-track.mp3'
      name: 'my people . . . hold on'
    },
    tv: {
      src: '/audio/009_Sound_System_-_With_A_Spirit_(mp3.pm).mp3', // 🎵 ADD YOUR MP3: e.g., '/audio/tv-track.mp3'
      name: 'the internet\'s soul'
    },
    thoughts: {
      src: '/audio/29 Bye..mp3', // 🎵 ADD YOUR MP3: e.g., '/audio/thoughts-track.mp3'
      name: 'bye . . .'
    },
    about: {
      src: '/audio/Intro.mp3', // 🎵 ADD YOUR MP3: e.g., '/audio/about-track.mp3'
      name: 'intro'
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'music':
        return <MusicPage />;
      case 'games':
        return <GamesMoviesPage />;
      case 'activism':
        return <ActivismPage />;
      case 'tv':
        return <TVShowsPage />;
      case 'thoughts':
        return <ThoughtsPage onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutPage />;
      default:
        return <MainPage />;
    }
  };

  const renderBanner = () => {
    switch (currentPage) {
      case 'main':
        return (
          <div 
            className="relative h-32 border-b-2 border-white overflow-hidden"
            style={{
              backgroundImage: `url("/images/mainpagebanner.png")`,
              backgroundSize: 'cover',
              backgroundPosition: '50% 30%'
            }}
          >
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-white text-3xl font-mono tracking-widest">t h e i n t e r n e t</h1>
                <p className="text-gray-500 text-sm font-mono mt-1">our world.</p>
              </div>
            </div>
          </div>
        );
      case 'music':
        return (
          <div 
            className="relative h-32 overflow-hidden"
            style={{
              backgroundImage: `url("/images/musicpagebanner copy.jpg")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="text-center">
                <h1 className="text-white text-3xl font-light tracking-widest" style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.7)' }}>
                  music
                </h1>
                <p className="text-white/90 text-sm mt-1">without it meaningless.</p>
              </div>
            </div>
          </div>
        );
      case 'about':
        return (
          <div 
            className="relative h-32 border-b border-neutral-800"
            style={{
              backgroundImage: 'url("/images/bonfire.jpg")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black/70"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <h1 
                  className="text-white text-3xl"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    fontWeight: 300,
                    opacity: 0.35,
                    letterSpacing: '0.05em'
                  }}
                >
                  about me
                </h1>
                <p className="text-neutral-500 text-xs mt-2 tracking-widest" style={{ fontFamily: 'Arial, sans-serif', opacity: 0.4 }}>
                  who am i
                </p>
              </div>
            </div>
          </div>
        );
      case 'games':
        return (
          <div 
            className="relative h-32 overflow-hidden"
            style={{
              backgroundImage: `url("/images/games_banner.webp")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            {/* Fog layers */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-800/30 via-gray-700/20 to-black"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-gray-600/10 to-transparent blur-xl"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center relative z-10">
                <h1 className="text-gray-300 text-3xl tracking-wide lowercase" style={{ fontFamily: 'Crimson Text, Georgia, serif', textShadow: '0 0 30px rgba(255, 255, 255, 0.1)' }}>
                  the horror diary
                </h1>
                <p className="text-gray-600 text-sm mt-1 lowercase" style={{ fontFamily: 'Georgia, serif' }}>in my restless dreams</p>
              </div>
            </div>
          </div>
        );
      case 'activism':
        return (
          <div 
            className="relative h-32 bg-neutral-900 overflow-hidden border-b-2 border-neutral-800"
            style={{
              // 🖼️ CUSTOMIZATION - HOPE PAGE BANNER BACKGROUND:
              // Currently using: Unsplash placeholder image (grayscale urban cityscape)
              // 
              // To use your own background image:
              // 1. DELETE the backgroundImage line below (the long Unsplash URL)
              // 2. REPLACE with your own image:
              //    backgroundImage: `url("/images/your-urban-photo.jpg")`,
              // 3. The grayscale filter and blur overlay will remain
              backgroundImage: `url("https://images.unsplash.com/photo-1652587491460-0746296a66f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGljYWdvJTIwc2t5bGluZSUyMGNpdHlzY2FwZXxlbnwxfHx8fDE3NjkxMTk1MzN8MA&ixlib=rb-4.1.0&q=80&w=1080")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'grayscale(100%)',
            }}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <h1 
                  className="text-white text-4xl lowercase italic"
                  style={{ 
                    fontFamily: 'Helvetica Neue, Arial, sans-serif', 
                    fontWeight: 300,
                    letterSpacing: '0.05em'
                  }}
                >
                  hope
                </h1>
                <p className="text-neutral-300 text-xs mt-2 tracking-widest uppercase italic" style={{ fontFamily: 'Arial, sans-serif' }}>
                  the truth.
                </p>
              </div>
            </div>
          </div>
        );
      case 'tv':
        return (
          <div 
            className="relative h-32 border-b border-[#d4c5a9]"
            style={{
              backgroundImage: `url("/images/nostalgia_banner.jpg")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <h1 
                  className="text-white text-3xl"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    fontWeight: 'bold',
                    textShadow: '2px 2px 6px rgba(0,0,0,0.8)',
                    imageRendering: 'pixelated',
                    WebkitFontSmoothing: 'none',
                    MozOsxFontSmoothing: 'grayscale'
                  }}
                >
                  nostalgia
                </h1>
                <p 
                  className="text-white/90 text-sm mt-1"
                  style={{ 
                    fontFamily: 'Verdana, sans-serif',
                    imageRendering: 'pixelated',
                    WebkitFontSmoothing: 'none'
                  }}
                >
                  i just want to live forever.
                </p>
              </div>
            </div>
          </div>
        );
      case 'thoughts':
        return (
          <div className="relative h-32 bg-gradient-to-r from-[#ff6f61] to-[#6b5b95] border-b border-[#ff6f61]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <h1 
                  className="text-white text-3xl"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    fontWeight: 'bold',
                    textShadow: '1px 1px 0px rgba(0,0,0,0.8)',
                    imageRendering: 'pixelated',
                    WebkitFontSmoothing: 'none',
                    MozOsxFontSmoothing: 'grayscale'
                  }}
                >
                  thoughts
                </h1>
                <p 
                  className="text-[#9d8b73] text-sm mt-1"
                  style={{ 
                    fontFamily: 'Verdana, sans-serif',
                    imageRendering: 'pixelated',
                    WebkitFontSmoothing: 'none'
                  }}
                >
                  personal reflections
                </p>
              </div>
            </div>
          </div>
        );
      case 'about':
        return (
          <div 
            className="relative h-32 border-b border-neutral-800"
            style={{
              backgroundImage: 'url("/images/bonfire.jpg")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black/70"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <h1 
                  className="text-neutral-400 text-3xl"
                  style={{ 
                    fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                    fontWeight: 300,
                    opacity: 0.5,
                    letterSpacing: '0.05em'
                  }}
                >
                  about me
                </h1>
                <p className="text-neutral-500 text-xs mt-2 tracking-widest" style={{ fontFamily: 'Arial, sans-serif', opacity: 0.4 }}>
                  memories
                </p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getNavStyles = (page: string) => {
    const isActive = currentPage === page;
    
    switch (currentPage) {
      case 'main':
        return isActive
          ? 'bg-white border-white text-black shadow-inner font-mono'
          : 'bg-black border-white text-white hover:bg-gray-900 font-mono';
      case 'music':
        return isActive
          ? 'bg-gradient-to-r from-orange-500 to-pink-500 border-yellow-400 text-white shadow-inner'
          : 'bg-gradient-to-b from-orange-100 to-pink-100 border-orange-300 text-gray-700 hover:bg-orange-200';
      case 'games':
        return isActive
          ? 'bg-gray-800 border-gray-600 text-gray-300 shadow-inner shadow-black'
          : 'bg-gradient-to-b from-gray-900 to-black border-gray-700 text-gray-500 hover:bg-gray-800';
      case 'activism':
        return isActive
          ? 'bg-black border-black text-white shadow-inner'
          : 'bg-neutral-200 border-neutral-400 text-neutral-800 hover:bg-neutral-300';
      case 'tv':
        return isActive
          ? 'bg-amber-500 border-amber-600 text-white shadow-inner'
          : 'bg-gradient-to-b from-amber-100 to-orange-100 border-amber-300 text-amber-800 hover:bg-amber-200';
      case 'thoughts':
        return isActive
          ? 'bg-white border-white text-black shadow-inner'
          : 'bg-black border-gray-700 text-white hover:bg-gray-900';
      case 'about':
        return isActive
          ? 'bg-neutral-900 border-neutral-700 text-neutral-300 shadow-inner'
          : 'bg-gradient-to-b from-neutral-800 to-neutral-900 border-neutral-600 text-neutral-400 hover:bg-neutral-800';
      default:
        return isActive
          ? 'bg-[#e9ecf6] border-[#5a7fbe] shadow-inner'
          : 'bg-gradient-to-b from-[#fefefe] to-[#ececec] border-[#003c74] hover:bg-[#f0f0f0]';
    }
  };

  const getNavBarBg = () => {
    switch (currentPage) {
      case 'main':
        return 'bg-black border-b-2 border-white';
      case 'music':
        return 'bg-gradient-to-b from-orange-50 to-pink-50 border-b-2 border-orange-200';
      case 'games':
        return 'bg-black border-b border-gray-800';
      case 'activism':
        return 'bg-neutral-200 border-b-2 border-neutral-400';
      case 'tv':
        return 'bg-gradient-to-b from-[#f7f7f7] to-[#efefef] border-b border-[#bbb]';
      case 'thoughts':
        return 'bg-black border-b-2 border-gray-800';
        case 'about':
          return 'border-b-2' + ' ' + 'bg-[#FFB7CE] border-[#FFB7CE]';
      default:
        return 'bg-gradient-to-b from-[#f7f7f7] to-[#efefef] border-b border-[#bbb]';
    }
  };

  const getButtonFont = (page: string) => {
    switch (currentPage) {
      case 'main':
        return 'font-mono';
      case 'music':
        return 'font-light';
      case 'games':
        return '';
      case 'activism':
        return 'italic';
      case 'tv':
        return '';
      case 'thoughts':
        return '';
      case 'about':
        return 'italic';
      default:
        return 'font-bold';
    }
  };

  const getButtonStyle = () => {
    switch (currentPage) {
      case 'games':
        return { fontFamily: 'Crimson Text, Georgia, serif' };
      case 'activism':
        return { fontFamily: 'Helvetica Neue, Arial, sans-serif', fontWeight: 300, letterSpacing: '0.05em' };
      case 'tv':
        return { fontFamily: 'Arial, sans-serif' };
      case 'thoughts':
        return { fontFamily: 'Courier New, Courier, monospace' };
      case 'about':
        return { fontFamily: 'Arial, sans-serif', fontWeight: 300, letterSpacing: '0.05em' };
      default:
        return {};
    }
  };

  const getButtonText = (page: string, text: string) => {
    if (currentPage === 'tv') {
      return text.toLowerCase();
    }
    if (currentPage === 'activism') {
      return text.toLowerCase();
    }
    return text;
  };

  return (
    <div className="min-h-screen">
      {/* Banner Area - Dynamic per page */}
      {currentPage !== 'thoughts' && renderBanner()}

      {/* Navigation Bar */}
      <div
        className={`px-4 py-3 ${currentPage === 'about' ? 'border-b-2' : getNavBarBg()}`}
        style={currentPage === 'about'
          ? {
              backgroundImage: 'url("/images/polaroid_final.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderColor: '#A48588',
              borderBottomWidth: '2px',
              borderStyle: 'solid'
            }
          : undefined}
      >
        <div className="flex justify-center items-center gap-3 max-w-4xl mx-auto">
          <button
            onClick={() => setCurrentPage('main')}
            className={`flex-1 px-4 py-2 border-2 rounded ${getNavStyles('main')} ${getButtonFont('main')} shadow-md text-sm transition-all`}
            style={getButtonStyle()}
          >
            {getButtonText('main', 'Main')}
          </button>
          <button
            onClick={() => setCurrentPage('music')}
            className={`flex-1 px-4 py-2 border-2 rounded ${getNavStyles('music')} ${getButtonFont('music')} shadow-md text-sm transition-all`}
            style={getButtonStyle()}
          >
            {getButtonText('music', 'Music')}
          </button>
          <button
            onClick={() => setCurrentPage('games')}
            className={`flex-1 px-4 py-2 border-2 rounded ${getNavStyles('games')} ${getButtonFont('games')} shadow-md text-sm transition-all`}
            style={getButtonStyle()}
          >
            {getButtonText('games', 'Games/Movies')}
          </button>
          <button
            onClick={() => setCurrentPage('activism')}
            className={`flex-1 px-4 py-2 border-2 rounded ${getNavStyles('activism')} ${getButtonFont('activism')} shadow-md text-sm transition-all`}
            style={getButtonStyle()}
          >
            {getButtonText('activism', 'Hope')}
          </button>
          <button
            onClick={() => setCurrentPage('tv')}
            className={`flex-1 px-4 py-2 border-2 rounded ${getNavStyles('tv')} ${getButtonFont('tv')} shadow-md text-sm transition-all`}
            style={getButtonStyle()}
          >
            {getButtonText('tv', 'nostalgia')}
          </button>
          <button
            onClick={() => setCurrentPage('thoughts')}
            className={`flex-1 px-4 py-2 border-2 rounded ${getNavStyles('thoughts')} ${getButtonFont('thoughts')} shadow-md text-sm transition-all`}
            style={getButtonStyle()}
          >
            {getButtonText('thoughts', 'thoughts')}
          </button>
          <button
            onClick={() => setCurrentPage('about')}
            className={`flex-1 px-4 py-2 border-2 rounded ${getNavStyles('about')} ${getButtonFont('about')} shadow-md text-sm transition-all`}
            style={getButtonStyle()}
          >
            {getButtonText('about', 'About')}
          </button>
        </div>
      </div>

      {/* Content Area */}
      {currentPage === 'thoughts' || currentPage === 'about' ? (
        renderPage()
      ) : (
        <div className="min-h-screen bg-white p-6 pb-24">
          {renderPage()}
        </div>
      )}

      {/* Mini Music Player */}
      <MiniMusicPlayer
        audioSrc={pageAudioTracks[currentPage as keyof typeof pageAudioTracks].src}
        trackName={pageAudioTracks[currentPage as keyof typeof pageAudioTracks].name}
        pageTheme={currentPage as 'main' | 'music' | 'games' | 'activism' | 'tv'}
      />
    </div>
  );
}