import type { ChangeEvent } from 'react';
import './Slider.scss';

interface SliderProps {
    value: number;
    onChange: (value: number) => void; // колбэк для обновления суммы при вводе или движении ползунка
    min?: number;
    max?: number;
    step?: number;
    label?: string;
    error?: string;
}

export const Slider = ({
                           value,
                           onChange,
                           min = 15000,
                           max = 600000,
                           step = 5000,
                           label = 'Select amount',
                           error,
                       }: SliderProps) => {
    // Считаю процент заполнения фиолетовой полоски слева от бегунка (в пределах 0–100%)
    const rawPercent = ((value - min) / (max - min)) * 100;
    const progressPercent = Math.min(100, Math.max(0, Number.isNaN(rawPercent) ? 0 : rawPercent));

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const parsed = Number(e.target.value);
        onChange(Number.isNaN(parsed) ? 0 : parsed);
    };

    return (
        <div className="slider-box">
            <div className={`slider-box__control ${error ? 'slider-box__control--error' : ''}`.trim()}>
                <label htmlFor="slider-number-input" className="slider-box__label">
                    {label}
                </label>

                {/* Поле ручного ввода суммы, синхронизированное с ползунком */}
                <input
                    id="slider-number-input"
                    type="number"
                    value={value || ''}
                    onChange={handleInputChange}
                    className="slider-box__number"
                />

                {/* Сам ползунок с динамической заливкой прогресса слева от бегунка */}
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={Math.min(max, Math.max(min, value || min))}
                    onChange={handleInputChange}
                    className="slider-box__range"
                    style={{
                        background: `linear-gradient(to right, #5b35d5 ${progressPercent}%, #e2e8f0 ${progressPercent}%)`,
                    }}
                />

                <div className="slider-box__limits">
                    <span>{min.toLocaleString('ru-RU')}</span>
                    <span>{max.toLocaleString('ru-RU')}</span>
                </div>
            </div>

            {error && <span className="slider-box__error-text">{error}</span>}
        </div>
    );
};
