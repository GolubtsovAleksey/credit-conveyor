import './Loader.scss';

// Настройки размера спиннера, чтобы можно было ставить его и в кнопку, и по центру блока
interface LoaderProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

/**
 * Анимированный индикатор загрузки - спиннер на время ожидания ответа от сервера.
 */
export const Loader = ({ size = 'md', className = '' }: LoaderProps) => {
    const loaderClassName = `loader loader--${size} ${className}`.trim();

    return <span className={loaderClassName} role="status" aria-label="Loading" />;
};
