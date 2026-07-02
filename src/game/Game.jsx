import { useState, useCallback, useEffect, useRef } from 'react';
import { GRID_SIZE } from './constants';
import {
  createGrid,
  addRandomTile,
  move,
  canMove,
  hasWon,
} from './gameLogic';
import { GameBoard } from './GameBoard';

export function Game() {
  const [grid, setGrid] = useState(() => {
    const g = createGrid();
    addRandomTile(g);
    addRandomTile(g);
    return g;
  });
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem('2048-best');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [keepPlaying, setKeepPlaying] = useState(false);
  const [newTiles, setNewTiles] = useState([]);
  const [mergedTiles, setMergedTiles] = useState([]);

  const gridRef = useRef(grid);
  gridRef.current = grid;

  const resetGame = useCallback(() => {
    const g = createGrid();
    addRandomTile(g);
    addRandomTile(g);
    setGrid(g);
    setScore(0);
    setGameOver(false);
    setWon(false);
    setKeepPlaying(false);
    setNewTiles([]);
    setMergedTiles([]);
  }, []);

  const handleMove = useCallback(
    (direction) => {
      if (gameOver || (won && !keepPlaying)) return;

      const currentGrid = gridRef.current;
      const { grid: newGrid, score: moveScore, moved } = move(currentGrid, direction);

      if (!moved) return;

      const newTile = addRandomTile(newGrid);
      const newScore = score + moveScore;

      setGrid(newGrid);
      setScore(newScore);
      setNewTiles(newTile ? [newTile] : []);
      setMergedTiles([]);

      if (newScore > bestScore) {
        setBestScore(newScore);
        localStorage.setItem('2048-best', String(newScore));
      }

      if (!keepPlaying && hasWon(newGrid)) {
        setWon(true);
      } else if (!canMove(newGrid)) {
        setGameOver(true);
      }
    },
    [gameOver, won, keepPlaying, score, bestScore]
  );

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      const keyMap = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right',
        w: 'up',
        s: 'down',
        a: 'left',
        d: 'right',
      };

      const direction = keyMap[e.key];
      if (direction) {
        e.preventDefault();
        handleMove(direction);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleMove]);

  // Touch/swipe controls
  const touchStart = useRef(null);

  const handleTouchStart = useCallback((e) => {
    const touch = e.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      if (!touchStart.current) return;
      const touch = e.changedTouches[0];
      const dx = touch.clientX - touchStart.current.x;
      const dy = touch.clientY - touchStart.current.y;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);

      if (Math.max(absDx, absDy) < 30) return;

      if (absDx > absDy) {
        handleMove(dx > 0 ? 'right' : 'left');
      } else {
        handleMove(dy > 0 ? 'down' : 'up');
      }
      touchStart.current = null;
    },
    [handleMove]
  );

  return (
    <div className="game-container">
      <div className="game-header">
        <h1 className="game-title">2048</h1>
        <div className="score-container">
          <div className="score-box">
            <div className="score-label">Score</div>
            <div className="score-value">{score}</div>
          </div>
          <div className="score-box">
            <div className="score-label">Best</div>
            <div className="score-value">{bestScore}</div>
          </div>
        </div>
      </div>

      <div className="game-controls">
        <p>
          Join the numbers and get to the <strong>2048 tile!</strong>
        </p>
        <button className="new-game-btn" onClick={resetGame}>
          New Game
        </button>
      </div>

      <div
        className="game-board-wrapper"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <GameBoard grid={grid} newTiles={newTiles} mergedTiles={mergedTiles} />
      </div>

      {(gameOver || (won && !keepPlaying)) && (
        <div className="game-overlay">
          <div className="overlay-content">
            <h2 className="overlay-title">{won ? 'You Win!' : 'Game Over!'}</h2>
            <p className="overlay-score">Score: {score}</p>
            {won && !keepPlaying && (
              <button className="continue-btn" onClick={() => setKeepPlaying(true)}>
                Keep Going
              </button>
            )}
            <button className="new-game-btn" onClick={resetGame}>
              Try Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
