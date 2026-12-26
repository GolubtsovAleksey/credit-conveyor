import type { LabelHTMLAttributes } from 'react';
import './Label.scss';

// Наследую стандартные атрибуты тега <label> (htmlFor и др.) и добавляю флаг обязательного поля
interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
    required?: boolean;
}

/**
 * Подпись для полей формы с поддержкой красной звёздочки обязательности.
 */
export const Label = ({ children, required = false, className = '', ...rest }: LabelProps) => {
    const labelClassName = `label ${className}`.trim();

    return (
        <label className={labelClassName} {...rest}>
            {children}
            {required && <span className="label__required"> *</span>}
        </label>
    );
};
