import { Accordion, Divider, Tabs, type TabItem } from '@shared/ui';
import {
    ABOUT_CARD_DATA,
    CASHBACK_DATA,
    ISSUING_FAQ,
    RATES_DATA,
    USING_FAQ,
} from './CardTabs.const.ts';
import './CardTabs.scss';

export const CardTabs = () => {
    const tabItems: TabItem[] = [
        {
            id: 'about',
            label: 'About card',
            content: (
                <div className="card-tabs__grid">
                    {ABOUT_CARD_DATA.map((card) => (
                        <article
                            key={card.title}
                            className={`card-tabs__card ${card.isBlue ? 'card-tabs__card--blue' : ''} ${card.isWide ? 'card-tabs__card--wide' : ''}`.trim()}
                        >
                            <img src={card.icon} alt="" className="card-tabs__icon" />
                            <h3 className="card-tabs__card-title">{card.title}</h3>
                            <p className="card-tabs__card-text">{card.text}</p>
                        </article>
                    ))}
                </div>
            ),
        },
        {
            id: 'rates',
            label: 'Rates and conditions',
            content: (
                <div className="card-tabs__rates">
                    {RATES_DATA.map((row, index) => (
                        <div key={row.label}>
                            <div className="card-tabs__rates-row">
                                <span className="card-tabs__rates-label">{row.label}</span>
                                <span className="card-tabs__rates-value">{row.value}</span>
                            </div>
                            {index < RATES_DATA.length - 1 && <Divider />}
                        </div>
                    ))}
                </div>
            ),
        },
        {
            id: 'cashback',
            label: 'Cashback',
            content: (
                <div className="card-tabs__cashback-grid">
                    {CASHBACK_DATA.map((item) => (
                        <article
                            key={item.text}
                            className={`card-tabs__cashback-card ${item.isBlue ? 'card-tabs__cashback-card--blue' : ''}`.trim()}
                        >
                            <p className="card-tabs__cashback-text">{item.text}</p>
                            <span className="card-tabs__cashback-percent">{item.percent}</span>
                        </article>
                    ))}
                </div>
            ),
        },
        {
            id: 'faq',
            label: 'FAQ',
            content: (
                <div className="card-tabs__faq">
                    <div className="card-tabs__faq-group">
                        <h3 className="card-tabs__faq-title">Issuing and receiving a card</h3>
                        <Accordion items={ISSUING_FAQ} />
                    </div>

                    <div className="card-tabs__faq-group">
                        <h3 className="card-tabs__faq-title">Using a credit card</h3>
                        <Accordion items={USING_FAQ} />
                    </div>
                </div>
            ),
        },
    ];

    return (
        <section className="card-tabs">
            <Tabs items={tabItems} defaultActiveId="about" />
        </section>
    );
};
