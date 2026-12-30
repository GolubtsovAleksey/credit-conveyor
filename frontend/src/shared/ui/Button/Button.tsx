import type { ButtonHTMLAttributes } from 'react';
import './Button.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'purple';
    radius?: 'md' | 'lg';
}

export const Button = ({
                           variant = 'primary',
                           radius = 'md',
                           className = '',
                           children,
                           ...props
                       }: ButtonProps) => {
    return (
        <button
            className={`ui-button ui-button--${variant} ui-button--radius-${radius} ${className}`.trim()}
            {...props}
        >
            {children}
        </button>
    );
};
