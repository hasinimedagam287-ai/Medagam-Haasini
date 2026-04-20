import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="font-mono min-h-screen bg-black flex flex-col items-center justify-between p-4 md:p-6 relative overflow-hidden scanlines text-[#0ff]">
      
      <div className="static-bg" />

      {/* Header */}
      <header className="w-full max-w-4xl pt-2 relative z-20 text-center uppercase screen-tear">
        <h1 className="text-5xl md:text-7xl font-bold tracking-widest text-[#fff] glitch-text" data-text="SYS_SNAKE.EXE">
          SYS_SNAKE.EXE
        </h1>
        <p className="text-[#f0f] mt-1 md:mt-2 tracking-[0.3em] font-bold text-sm md:text-base">
          [ TERMINAL_OVERRIDE_ACTIVE ]
        </p>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full flex items-center justify-center relative z-20 py-2">
        <SnakeGame />
      </main>

      {/* Footer / Music Player */}
      <footer className="w-full flex justify-center pb-2 relative z-20">
        <MusicPlayer />
      </footer>
    </div>
  );
}
