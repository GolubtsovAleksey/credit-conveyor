import './Loader.scss';

// Настройки размера спиннера
interface LoaderProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export const Loader = ({ size = 'md', className = '' }: LoaderProps) => {
    const loaderClassName = `loader loader--${size} ${className}`.trim();

    return <span className={loaderClassName} role="status" aria-label="Loading" />;
};
