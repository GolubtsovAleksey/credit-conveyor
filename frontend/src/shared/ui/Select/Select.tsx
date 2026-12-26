import type { Ref, SelectHTMLAttributes } from 'react';
import './Select.scss';

// Один пункт выпадающего списка: значение для отправки и текст для пользователя
export interface SelectOption {
    value: string;
    label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    options: SelectOption[];
    error?: string;
    isValid?: boolean;
    ref?: Ref<HTMLSelectElement>; // проброс ссылки внутрь <select> для React Hook Form
}

/**
 * Выпадающий список (обёртка над стандартным <select>) с поддержкой состояний ошибки и успеха.
 */
export const Select = ({
                           options,
                           error,
                           isValid = false,
                           className = '',
                           ref,
                           ...rest
                       }: SelectProps) => {
    const selectClassName = [
        'select-field',
        error ? 'select-field--error' : '',
        !error && isValid ? 'select-field--valid' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={selectClassName}>
            <div className="select-field__control">
                <select ref={ref} className="select-field__select" {...rest}>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>

                {/* Своя стрелка выпадающего списка справа */}
                <span className="select-field__arrow" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
                d="M6 9L12 15L18 9"
                stroke="#33363F"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
          </svg>
        </span>
            </div>

            {error && <span className="select-field__error-text">{error}</span>}
        </div>
    );
};
