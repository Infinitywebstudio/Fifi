import './UnitInput.css';

interface UnitInputProps {
  label?: string;
  value: number | '';
  unit: string;
  units?: string[];
  onChange: (value: number | '') => void;
  onUnitChange?: (unit: string) => void;
  min?: number;
  max?: number;
  step?: number;
  showSlider?: boolean;
}

export default function UnitInput({
  label,
  value,
  unit,
  units = ['px', '%', 'rem', 'em', 'vw', 'vh'],
  onChange,
  onUnitChange,
  min = 0,
  max = 100,
  step = 1,
  showSlider = false
}: UnitInputProps) {
  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onChange(val === '' ? '' : parseFloat(val) || 0);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(parseFloat(e.target.value) || 0);
  };

  const handleUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (onUnitChange) {
      onUnitChange(e.target.value);
    }
  };

  const numericValue = value === '' ? 0 : value;
  const percentage = ((numericValue - min) / (max - min)) * 100;

  return (
    <div className="unit-input-container">
      {/* Ligne 1: Label et Unité */}
      <div className="unit-input-header">
        {label && <label className="unit-input-label">{label}</label>}
        <select
          value={unit}
          onChange={handleUnitChange}
          className="unit-input-select"
        >
          {units.map((u) => (
            <option key={u} value={u}>
              {u.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Ligne 2: Slider et Valeur */}
      <div className="unit-input-controls">
        {showSlider && (
          <input
            type="range"
            value={numericValue}
            onChange={handleSliderChange}
            className="unit-input-slider"
            min={min}
            max={max}
            step={step}
            style={{ '--value-percent': `${percentage}%` } as React.CSSProperties}
          />
        )}
        <input
          type="number"
          value={value}
          onChange={handleValueChange}
          className="unit-input-field"
          placeholder="0"
          min={min}
          max={max}
          step={step}
        />
      </div>
    </div>
  );
}
