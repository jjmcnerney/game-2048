import { getTileColor } from './constants';
import { useEffect, useState } from 'react';

export function Tile({ value, isNew, isMerged }) {
  const [fadeAnim, setFadeAnim] = useState(false);

  useEffect(() => {
    if (isNew) {
      setFadeAnim(true);
      const timer = setTimeout(() => setFadeAnim(false), 200);
      return () => clearTimeout(timer);
    }
  }, [isNew]);

  const color = getTileColor(value);

  return (
    <div
      className={`tile tile-${value} ${isNew ? 'tile-new' : ''} ${isMerged ? 'tile-merged' : ''}`}
      style={{
        backgroundColor: color.bg,
        color: color.text,
      }}
    >
      {value > 0 && <span className="tile-value">{value}</span>}
    </div>
  );
}
