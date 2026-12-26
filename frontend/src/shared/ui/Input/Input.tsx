import type { InputHTMLAttributes, Ref } from 'react';
import './Input.scss';

// Наследую стандартные атрибуты <input> (type, placeholder, maxLength...) и добавляю состояния формы
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: string; // текст ошибки валидации (если есть — включаю красную рамку и крестик)
    isValid?: boolean; // флаг успешной проверки (если true и нет ошибки — показываю зелёную галочку)
    ref?: Ref<HTMLInputElement>; // проброс ссылки внутрь <input> для React Hook Form (в React 19 работает как обычный проп)
}

/**
 * Текстовое поле формы с поддержкой состояний фокуса, ошибки и успеха.
 */
export const Input = ({
                          error,
                          isValid = false,
                          className = '',
                          ref,
                          ...rest
                      }: InputProps) => {
    // Формирую БЭМ-классы под текущее состояние поля (ошибка или успех)
    const fieldClassName = [
        'input-field',
        error ? 'input-field--error' : '',
        !error && isValid ? 'input-field--valid' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={fieldClassName}>
            <div className="input-field__control">
                <input ref={ref} className="input-field__input" {...rest} />

                {/* Иконка красного крестика при ошибке */}
                {error && (
                    <span className="input-field__icon input-field__icon--error" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" fill="#FF5631" />
              <path
                  d="M15 9L9 15M9 9L15 15"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
              />
            </svg>
          </span>
                )}

                {/* Иконка зелёной галочки, когда поле заполнено без ошибок */}
                {!error && isValid && (
                    <span className="input-field__icon input-field__icon--valid" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" fill="#009846" />
              <path
                  d="M8 12.5L10.8 15L16.5 9.5"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
            </svg>
          </span>
                )}
            </div>

            {/* Текст ошибки под полем ввода */}
            {error && <span className="input-field__error-text">{error}</span>}
        </div>
    );
};
