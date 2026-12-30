import './Divider.scss';

interface DividerProps {
    orientation?: 'horizontal' | 'vertical'; // направление линии (по умолчанию горизонтальная)
    variant?: 'solid' | 'dashed'; // стиль линии: сплошная или пунктирная
    className?: string; // дополнительный класс, если нужно подправить отступы снаружи
}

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
