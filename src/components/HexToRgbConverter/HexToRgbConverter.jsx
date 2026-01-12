import './HexToRgbConverter.css';
import { useState } from 'react';

export const HexToRgbConverter = () => {
  const [hexColor, setHexColor] = useState('#');
  const [rgbColor, setRgbColor] = useState('');
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [error, setError] = useState(false);

  const validateHex = (hex) => {
    const hexRegex = /^#([A-Fa-f0-9]{6})$/;
    return hexRegex.test(hex);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    const inputValue = value.startsWith('#') ? value : `#${value}`;
    
    if (inputValue.length <= 7) {
      setHexColor(inputValue);
      
      if (inputValue.length === 7) {
        const isValid = validateHex(inputValue);
        
        if (!isValid) {
          setRgbColor('Ошибка!');
          setBackgroundColor('#ff0000');
          setError(true);
          return;
        }

        const r = parseInt(inputValue.substring(1, 3), 16);
        const g = parseInt(inputValue.substring(3, 5), 16);
        const b = parseInt(inputValue.substring(5, 7), 16);
        
        setRgbColor(`rgb(${r}, ${g}, ${b})`);
        setBackgroundColor(inputValue);
        setError(false);
      } else {
        setRgbColor('');
        setBackgroundColor('#ffffff');
        setError(false);
      }
    }
  };

  return (
    <div className="converter-container" style={{ backgroundColor }}>
      <div className="converter-card">
        <h1>HEX to RGB Converter</h1>
        
        <div className="input-section">
          <label htmlFor="hex-input">
            Введите цвет в формате HEX:
          </label>
          <input
            id="hex-input"
            type="text"
            value={hexColor}
            onChange={handleInputChange}
            placeholder="#000000"
            className={error ? 'input-error' : ''}
          />
          <div className="char-counter">
            {hexColor.length < 7 ? `Введено символов: ${hexColor.length}/7` : ''}
          </div>
        </div>

        <div className="output-section">
          {hexColor.length === 7 ? (
            <div className="output-content">
              <div className={`rgb-output ${error ? 'error-text' : ''}`}>
                {rgbColor}
              </div>
              {error && (
                <div className="error-message">
                  Неверный формат HEX цвета!
                </div>
              )}
            </div>
          ) : (
            <div className="placeholder-text">
              Введите 6 символов HEX цвета
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
