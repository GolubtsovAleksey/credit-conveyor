import { useState } from 'react';
import './Accordion.scss';

// Структура одного пункта аккордеона: уникальный ключ, вопрос и ответ
export interface AccordionItem {
    id: string;
    question: string;
    answer: string;
}

interface AccordionProps {
    items: AccordionItem[];
}

/**
 * Компонент аккордеона с режимом "только одна открытая панель".
 */
export const Accordion = ({ items }: AccordionProps) => {
    // Храню id единственного открытого пункта (null — значит все закрыты)
    const [openId, setOpenId] = useState<string | null>(null);

    const handleToggle = (id: string) => {
        // Если кликнули по уже открытому пункту — закрываю (null), иначе открываю новый
        setOpenId((prevId) => (prevId === id ? null : id));
    };

    return (
        <div className="accordion">
            {items.map((item) => {
                const isOpen = item.id === openId;

                return (
                    <div
                        key={item.id}
                        className={`accordion__item ${isOpen ? 'accordion__item--open' : ''}`.trim()}
                    >
                        <button
                            type="button"
                            className="accordion__header"
                            aria-expanded={isOpen}
                            onClick={() => handleToggle(item.id)}
                        >
                            <span className="accordion__question">{item.question}</span>
                            {/* Стрелка вниз; при открытии плавно переворачивается на 180 градусов через CSS */}
                            <svg
                                className="accordion__icon"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M6 9L12 15L18 9"
                                    stroke="#33363F"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>

                        {isOpen && <p className="accordion__answer">{item.answer}</p>}
                    </div>
                );
            })}
        </div>
    );
};
