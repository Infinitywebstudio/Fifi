import { useState, useEffect, useRef } from 'react';
import './BoxModelInput.css';

interface BoxModelInputProps {
  top: number | '';
  right: number | '';
  bottom: number | '';
  left: number | '';
  onChange: (side: 'top' | 'right' | 'bottom' | 'left', value: number | '') => void;
}

export default function BoxModelInput({
  top,
  right,
  bottom,
  left,
  onChange
}: BoxModelInputProps) {
  const [linked, setLinked] = useState(true);
  const prevLinkedRef = useRef(linked);

  // Quand on active le link, synchroniser toutes les valeurs
  useEffect(() => {
    // Si linked vient de passer de false à true
    if (linked && !prevLinkedRef.current) {
      // Trouver la première valeur non-vide
      const firstValue = top !== '' ? top :
                        right !== '' ? right :
                        bottom !== '' ? bottom :
                        left !== '' ? left : '';

      // Appliquer cette valeur à tous les côtés
      if (firstValue !== '') {
        onChange('top', firstValue);
        onChange('right', firstValue);
        onChange('bottom', firstValue);
        onChange('left', firstValue);
      }
    }

    prevLinkedRef.current = linked;
  }, [linked, top, right, bottom, left, onChange]);

  const handleChange = (side: 'top' | 'right' | 'bottom' | 'left', value: number | '') => {
    if (linked) {
      // Si linked est actif, appliquer la valeur à tous les côtés
      onChange('top', value);
      onChange('right', value);
      onChange('bottom', value);
      onChange('left', value);
    } else {
      // Sinon, modifier uniquement le côté concerné
      onChange(side, value);
    }
  };

  return (
    <div className="box-model-input-wrapper">
      <svg
        className="box-model-visual"
        width="100%"
        height="100"
        viewBox="0 0 200 100"
        style={{ pointerEvents: 'auto' }}
      >
        {/* Connection lines */}
        <line
          className="box-model-line"
          x1="100"
          y1="15"
          x2="100"
          y2="42"
          stroke="#555"
          strokeWidth="1"
          opacity="0.3"
        />
        <line
          className="box-model-line"
          x1="135"
          y1="50"
          x2="108"
          y2="50"
          stroke="#555"
          strokeWidth="1"
          opacity="0.3"
        />
        <line
          className="box-model-line"
          x1="100"
          y1="58"
          x2="100"
          y2="85"
          stroke="#555"
          strokeWidth="1"
          opacity="0.3"
        />
        <line
          className="box-model-line"
          x1="65"
          y1="50"
          x2="92"
          y2="50"
          stroke="#555"
          strokeWidth="1"
          opacity="0.3"
        />

        {/* Center box - Cliquable pour toggle linked */}
        <rect
          className="box-model-center-box"
          x="92"
          y="42"
          width="16"
          height="16"
          strokeWidth="1"
          rx="2"
          fill="#2a2a2a"
          stroke="#444"
          style={{ cursor: 'pointer', pointerEvents: 'all' }}
          onClick={() => setLinked(!linked)}
        />

        {/* Cercle bleu au centre quand linked est actif */}
        {linked && (
          <circle
            cx="100"
            cy="50"
            r="6"
            fill="#0d7fff"
            style={{ pointerEvents: 'none' }}
          />
        )}
      </svg>

      {/* Input fields positioned absolutely */}
      <div className="box-model-inputs">
        {/* Top */}
        <div className="box-model-input-field box-model-top">
          <span className="box-model-label">T</span>
          <input
            type="number"
            value={top}
            onChange={(e) => {
              const value = e.target.value;
              handleChange('top', value === '' ? '' : parseFloat(value) || 0);
            }}
            className="box-model-input"
            placeholder="0"
          />
        </div>

        {/* Right */}
        <div className="box-model-input-field box-model-right">
          <span className="box-model-label">R</span>
          <input
            type="number"
            value={right}
            onChange={(e) => {
              const value = e.target.value;
              handleChange('right', value === '' ? '' : parseFloat(value) || 0);
            }}
            className="box-model-input"
            placeholder="0"
          />
        </div>

        {/* Bottom */}
        <div className="box-model-input-field box-model-bottom">
          <span className="box-model-label">B</span>
          <input
            type="number"
            value={bottom}
            onChange={(e) => {
              const value = e.target.value;
              handleChange('bottom', value === '' ? '' : parseFloat(value) || 0);
            }}
            className="box-model-input"
            placeholder="0"
          />
        </div>

        {/* Left */}
        <div className="box-model-input-field box-model-left">
          <span className="box-model-label">L</span>
          <input
            type="number"
            value={left}
            onChange={(e) => {
              const value = e.target.value;
              handleChange('left', value === '' ? '' : parseFloat(value) || 0);
            }}
            className="box-model-input"
            placeholder="0"
          />
        </div>
      </div>
    </div>
  );
}
