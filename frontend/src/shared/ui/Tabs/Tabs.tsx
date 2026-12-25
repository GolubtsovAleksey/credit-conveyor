import { useState, type ReactNode } from 'react';
import './Tabs.scss';

// Описываю структуру одной вкладки: ключ, заголовок кнопки и контент внутри
export interface TabItem {
    id: string;
    label: string;
    content: ReactNode;
}

interface TabsProps {
    items: TabItem[];
    defaultActiveId?: string;
}

/**
 * Переиспользуемый компонент вкладок (Tabs) с переключением контента.
 */
export const Tabs = ({ items, defaultActiveId }: TabsProps) => {
    // Храню id активной вкладки; по умолчанию беру переданный или самый первый из списка
    const [activeId, setActiveId] = useState<string>(defaultActiveId ?? items[0]?.id ?? '');

    // Нахожу объект текущей выбранной вкладки, чтобы вывести её содержимое
    const activeTab = items.find((item) => item.id === activeId);

    return (
        <div className="tabs">
            <div className="tabs__nav" role="tablist">
                {items.map((item) => {
                    const isActive = item.id === activeId;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            className={`tabs__tab ${isActive ? 'tabs__tab--active' : ''}`.trim()}
                            onClick={() => setActiveId(item.id)}
                        >
                            {item.label}
                        </button>
                    );
                })}
            </div>

            <div className="tabs__panel" role="tabpanel">
                {activeTab?.content}
            </div>
        </div>
    );
};
