import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: 'AUDIO_0x1',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 2,
    title: 'AUDIO_0x2',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: 3,
    title: 'AUDIO_0x3',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => {
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => nextTrack();

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-lg bg-black border-4 border-[#f0f] shadow-[6px_6px_0_0_#0ff] p-4 flex flex-col gap-4 font-mono screen-tear relative z-30">
      {/* Hidden Audio */}
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onLoadedMetadata={() => {
          if (audioRef.current) setDuration(audioRef.current.duration);
        }}
        loop={false}
      />

      <div className="flex items-center justify-between border-b-4 border-dashed border-[#0ff] pb-2">
        <div className="flex flex-col">
          <span className="text-xs text-[#f0f] uppercase tracking-widest mb-1 font-bold">
            {'>'} STREAM_STATUS
          </span>
          <h3 className="text-[#fff] font-bold text-lg md:text-xl flex items-center gap-2 uppercase tracking-widest">
            {isPlaying && (
              <span className="flex gap-1 h-4 items-end">
                <span className="w-2 bg-[#0ff] animate-soundbar-1" style={{ height: '40%' }}></span>
                <span className="w-2 bg-[#0ff] animate-soundbar-2" style={{ height: '80%' }}></span>
                <span className="w-2 bg-[#0ff] animate-soundbar-3" style={{ height: '60%' }}></span>
              </span>
            )}
            {currentTrack.title}
          </h3>
        </div>
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="text-[#0ff] bg-black hover:bg-[#0ff] hover:text-black border-4 border-[#0ff] px-2 py-1 transition-none font-bold uppercase hover:shadow-[0_0_10px_#0ff]"
        >
          {isMuted ? '[ MUTED ]' : '[ ATV ]'}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full flex items-center gap-3">
        <span className="text-[#0ff] font-bold text-sm tracking-widest">{formatTime(progress)}</span>
        <div className="flex-1 h-4 bg-black border-2 border-[#f0f] relative overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-[#f0f]"
            style={{ width: `${(progress / duration) * 100 || 0}%` }}
          />
        </div>
        <span className="text-[#0ff] font-bold text-sm tracking-widest">{formatTime(duration)}</span>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          onClick={prevTrack}
          className="text-[#f0f] bg-black border-4 border-[#f0f] px-3 md:px-4 py-2 hover:bg-[#f0f] hover:text-black transition-none font-bold active:translate-y-1 hover:shadow-[0_0_15px_#f0f]"
        >
          {'<<'}
        </button>
        
        <button
          onClick={togglePlay}
          className="flex-1 border-4 border-[#0ff] bg-[#0ff] text-black hover:bg-black hover:text-[#0ff] py-2 font-bold uppercase tracking-widest transition-none shadow-[2px_2px_0_0_#f0f] active:translate-y-1 active:translate-x-1 active:shadow-none"
        >
          {isPlaying ? 'SUSPEND_EXE' : 'INIT_STREAM'}
        </button>

        <button
          onClick={nextTrack}
          className="text-[#f0f] bg-black border-4 border-[#f0f] px-3 md:px-4 py-2 hover:bg-[#f0f] hover:text-black transition-none font-bold active:translate-y-1 hover:shadow-[0_0_15px_#f0f]"
        >
          {'>>'}
        </button>
      </div>
    </div>
  );
}
