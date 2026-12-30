import { useState, type ReactNode } from 'react';
import './Tooltip.scss';

interface TooltipProps {
    text: string; // текст во всплывающей подсказке
    children: ReactNode; // любой элемент внутри, на который мы наводим мышку
}

export const Tooltip = ({ text, children }: TooltipProps) => {
    const [isVisible, setIsVisible] = useState(false); // отвечает за показ и скрытие подсказки

    return (
        <div
            className="tooltip"
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
        >
            {children}
            {isVisible && (
                <div className="tooltip__content" role="tooltip">
                    {text}
                </div>
            )}
        </div>
    );
};
