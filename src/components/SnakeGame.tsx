import React from 'react';
import { useSnakeGame } from '../hooks/useSnakeGame';

export default function SnakeGame() {
  const { snake, food, gameOver, score, isPaused, resetGame, gridSize } = useSnakeGame();

  return (
    <div className="flex flex-col items-center justify-center p-0 w-full max-w-[400px]">
      {/* Score Header */}
      <div className="flex w-full justify-between items-end mb-2 border-b-4 border-[#0ff] pb-2 uppercase screen-tear">
        <div className="text-[#0ff] font-bold text-xl md:text-2xl tracking-widest leading-none">
          ADDR_0x{score.toString(16).padStart(4, '0').toUpperCase()}
        </div>
        <div className="flex gap-4 items-center h-full">
          {isPaused && !gameOver && (
            <span className="text-[#f0f] animate-pulse tracking-widest font-bold text-sm leading-none pt-1">
              [ HALT ]
            </span>
          )}
          <button
            onClick={resetGame}
            className="px-2 py-1 border-2 border-[#f0f] text-[#f0f] bg-black hover:bg-[#f0f] hover:text-black hover:shadow-[0_0_15px_#f0f] transition-none uppercase font-bold text-sm leading-none"
            title="Restart Game"
          >
            [RST]
          </button>
        </div>
      </div>

      {/* Game Board */}
      <div
        className="relative w-full aspect-square bg-black border-4 border-[#0ff] shadow-[6px_6px_0_0_#f0f] overflow-hidden"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          gridTemplateRows: `repeat(${gridSize}, 1fr)`,
        }}
      >
        {/* Render Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`${
                isHead ? 'bg-[#fff]' : 'bg-[#0ff]'
              } relative z-10`}
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
              }}
            />
          );
        })}

        {/* Render Food */}
        <div
          className="bg-[#f0f] animate-pulse relative z-10 border-2 border-black"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
        />

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/95 flex flex-col items-center justify-center z-20 backdrop-blur-none border-4 border-[#f0f] m-2">
            <h2 className="text-4xl md:text-5xl font-bold mb-2 uppercase tracking-widest text-center text-[#fff] glitch-text" data-text="FATAL_ERR">
              FATAL_ERR
            </h2>
            <p className="text-[#0ff] mb-6 font-bold text-xl tracking-widest">
              DUMP: 0x{score.toString(16).padStart(4, '0').toUpperCase()}
            </p>
            <button
              onClick={resetGame}
              className="px-6 py-3 bg-transparent border-4 border-[#0ff] text-[#0ff] hover:bg-[#0ff] hover:text-black transition-none uppercase font-bold tracking-widest shadow-[4px_4px_0_0_#f0f] active:translate-y-1 active:translate-x-1 active:shadow-none"
            >
              EXECUTE_RETRY
            </button>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="mt-6 md:mt-8 text-[#f0f] text-xs md:text-sm uppercase tracking-[0.2em] text-center border-t-4 border-dashed border-[#f0f] pt-2 w-full screen-tear font-bold">
        INPUT: <span className="text-[#0ff]">ARROWS</span> | HALT: <span className="text-[#0ff]">SPACE</span>
      </div>
    </div>
  );
}
