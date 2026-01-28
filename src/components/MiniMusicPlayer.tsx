import { useState, useRef, useEffect } from 'react';

interface MiniMusicPlayerProps {
  audioSrc: string;
  trackName: string;
  pageTheme: 'main' | 'music' | 'games' | 'activism' | 'tv';
}

export function MiniMusicPlayer({ audioSrc, trackName, pageTheme }: MiniMusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3); // Start at 30% volume (soft)
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleError = () => {
      setHasError(true);
      setIsPlaying(false);
    };
    const handleLoadSuccess = () => setHasError(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', () => setIsPlaying(false));
    audio.addEventListener('error', handleError);
    audio.addEventListener('loadeddata', handleLoadSuccess);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', () => setIsPlaying(false));
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('loadeddata', handleLoadSuccess);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Stop playing when switching pages/tracks
  useEffect(() => {
    setIsPlaying(false);
    setHasError(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [audioSrc]);

  const togglePlay = () => {
    if (!audioRef.current || hasError) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        setHasError(true);
        setIsPlaying(false);
      });
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value));
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Theme-based styling
  const getThemeStyles = () => {
    switch (pageTheme) {
      case 'main':
        return {
          bg: 'bg-black border-white',
          text: 'text-white',
          accent: 'text-gray-400',
          button: 'bg-white text-black hover:bg-gray-200',
          progress: 'accent-white',
        };
      case 'music':
        return {
          bg: 'bg-gradient-to-r from-[#f5f0e8] to-[#e8dcc8] border-[#c9b899]',
          text: 'text-[#5a4a3a]',
          accent: 'text-[#9d8b73]',
          button: 'bg-[#f0eadc] hover:bg-[#e8dcc8] border border-[#c9b899] text-[#5a4a3a] font-bold',
          progress: 'accent-[#c9b899]',
        };
      case 'games':
        return {
          bg: 'bg-black border-[#6b5b95]',
          text: 'text-white',
          accent: 'text-[#ff6f61]',
          button: 'bg-[#6b5b95] text-white hover:bg-[#ff6f61] border border-[#ff6f61] font-bold',
          progress: 'accent-[#ff6f61]',
        };
      case 'activism':
        return {
          bg: 'bg-neutral-900 border-neutral-700',
          text: 'text-neutral-300',
          accent: 'text-neutral-500',
          button: 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 border border-neutral-600',
          progress: 'accent-neutral-400',
        };
        case 'thoughts':
          return {
            bg: 'bg-black border-black',
            text: 'text-white',
            accent: 'text-gray-400',
            button: 'bg-black text-white hover:bg-gray-900',
            progress: 'accent-white',
          };
        case 'tv':
          return {
            bg: 'bg-gradient-to-r from-[#f5f0e8] to-[#e8dcc8] border-[#c9b899]',
            text: 'text-[#5a4a3a]',
            accent: 'text-[#9d8b73]',
            button: 'bg-[#f0eadc] hover:bg-[#e8dcc8] border border-[#c9b899] text-[#5a4a3a] font-bold',
            progress: 'accent-[#c9b899]',
          };
      case 'about':
        return {
          bg: 'bg-transparent',
          text: 'text-white',
          accent: 'text-white/80',
          button: 'bg-transparent text-white hover:bg-white/10',
          progress: 'accent-white',
        };
      default:
        return {
          bg: 'bg-gray-800 border-gray-700',
          text: 'text-white',
          accent: 'text-gray-400',
          button: 'bg-gray-700 text-white hover:bg-gray-600',
          progress: 'accent-white',
        };
    }
  };

  const theme = getThemeStyles();

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 ${theme.bg} ${pageTheme === 'about' ? '' : 'border-t-2 shadow-lg'} px-6 py-3 z-40`}
    >
      <audio ref={audioRef} src={audioSrc} preload="metadata" />
      
      <div className="max-w-6xl mx-auto flex items-center gap-4">
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          disabled={hasError}
          className={`${theme.button} px-4 py-2 rounded text-sm font-mono transition-all shrink-0 ${hasError ? 'opacity-50 cursor-not-allowed' : ''}`}
          title={hasError ? 'Audio file not found' : isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>

        {/* Track Info */}
        <div className={`${theme.text} font-mono text-sm shrink-0 min-w-[200px]`}>
          {hasError ? (
            <span className={theme.accent}>No audio file loaded</span>
          ) : (
            trackName || 'No track loaded'
          )}
        </div>

        {/* Progress Bar */}
        <div className="flex-1 flex items-center gap-3">
          <span className={`${theme.accent} text-xs font-mono`}>
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
            disabled={hasError}
            className={`flex-1 h-1 ${theme.progress} ${hasError ? 'opacity-50' : ''}`}
            style={{
              background: `linear-gradient(to right, currentColor ${(currentTime / duration) * 100}%, rgba(255,255,255,0.2) ${(currentTime / duration) * 100}%)`
            }}
          />
          <span className={`${theme.accent} text-xs font-mono`}>
            {formatTime(duration)}
          </span>
        </div>

        {/* Volume Control */}
        <div className="flex items-center gap-2 shrink-0">
          <span className={`${theme.text} text-sm`}>🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            disabled={hasError}
            className={`w-24 h-1 ${theme.progress} ${hasError ? 'opacity-50' : ''}`}
          />
          <span className={`${theme.accent} text-xs font-mono w-8`}>
            {Math.round(volume * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
}