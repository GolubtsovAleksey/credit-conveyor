import './Divider.scss';

// Описываю входные настройки (пропсы) для разделителя — аналог параметров конструктора в Java
interface DividerProps {
    orientation?: 'horizontal' | 'vertical'; // направление линии (по умолчанию горизонтальная)
    variant?: 'solid' | 'dashed'; // стиль линии: сплошная или пунктирная
    className?: string; // дополнительный класс, если нужно подправить отступы снаружи
}

/**
 * Универсальный разделитель для визуального отделения блоков контента.
 */
export const Divider = ({
                            orientation = 'horizontal',
                            variant = 'solid',
                            className = '',
                        }: DividerProps) => {
    // Собираю итоговый список БЭМ-классов в зависимости от переданных настроек
    const dividerClassName =
        `divider divider--${orientation} divider--${variant} ${className}`.trim();

    return <div className={dividerClassName} role="separator" />;
};
