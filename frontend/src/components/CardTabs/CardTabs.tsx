import moneyIcon from '../../assets/money.svg';
import calendarIcon from '../../assets/calendar.svg';
import clockIcon from '../../assets/clock.svg';
import bagIcon from '../../assets/bag.svg';
import cardIcon from '../../assets/card-icon.svg';
import { Tabs, type TabItem } from '../../shared/ui/Tabs';
import { Divider } from '../../shared/ui/Divider';
import { Accordion, type AccordionItem } from '../../shared/ui/Accordion';
import './CardTabs.scss';

// Строки таблицы для вкладки Rates and conditions (данные из макета Figma)
const RATES_DATA = [
    { label: 'Card currency', value: 'RUB' },
    { label: 'Interest free period', value: '0% up to 160 days' },
    { label: 'Payment system', value: 'Mastercard, Visa' },
    { label: 'Maximum credit limit on the card', value: '600 000 ₽' },
    {
        label: 'Replenishment and withdrawal',
        value: 'At any ATM. Top up your credit card for free with cash or transfer from other cards',
    },
    { label: 'Max cashback per month', value: '15 000 ₽' },
    {
        label: 'Transaction Alert',
        value:
            '60 ₽ — SMS or push notifications\n0 ₽ — card statement, information about transactions in the online bank',
    },
];

// Карточки кэшбэка для вкладки Cashback (данные из макета Figma)
const CASHBACK_DATA = [
    { text: 'For food delivery, cafes and restaurants', percent: '5%', isBlue: false },
    { text: 'In supermarkets with our subscription', percent: '5%', isBlue: true },
    { text: "In clothing stores and children's goods", percent: '2%', isBlue: false },
    { text: 'Other purchases and payment of services and fines', percent: '1%', isBlue: true },
    { text: 'Shopping in online stores', percent: 'up to 3%', isBlue: false },
    { text: 'Purchases from our partners', percent: '30%', isBlue: true },
];

// Вопросы для первого аккордеона во вкладке FAQ (выпуск и получение карты)
const ISSUING_FAQ: AccordionItem[] = [
    {
        id: 'issuing-1',
        question: 'How to get a card?',
        answer:
            'We will deliver your card by courier free of charge. Delivery in Moscow and St. Petersburg - 1-2 working days. For other regions of the Russian Federation - 2-5 working days.',
    },
    {
        id: 'issuing-2',
        question: 'What documents are needed and how old should one be to get a card?',
        answer: 'Need a passport. You must be between 20 and 70 years old.',
    },
    {
        id: 'issuing-3',
        question: 'In what currency can I issue a card?',
        answer: 'In rubles, dollars or euro',
    },
    {
        id: 'issuing-4',
        question: 'How much income do I need to get a credit card?',
        answer:
            'To obtain a credit card, you will need an income of at least 25,000 rubles per month after taxes.',
    },
    {
        id: 'issuing-5',
        question: "How do I find out about the bank's decision on my application?",
        answer:
            'After registration, you will receive an e-mail with a decision on your application.',
    },
];

// Вопросы для второго аккордеона во вкладке FAQ (использование кредитной карты)
const USING_FAQ: AccordionItem[] = [
    {
        id: 'using-1',
        question: 'What is an interest free credit card?',
        answer:
            'A credit card with a grace period is a bank card with an established credit limit, designed for payment, reservation of goods and services, as well as for receiving cash, which allows you to use credit funds free of charge for a certain period.',
    },
    {
        id: 'using-2',
        question: 'How to activate a credit card',
        answer:
            'You can activate your credit card and generate a PIN code immediately after receiving the card at a bank branch using a PIN pad.',
    },
    {
        id: 'using-3',
        question: 'What is a settlement date?',
        answer:
            'The settlement date is the date from which you can pay off the debt for the reporting period. The settlement date falls on the first calendar day following the last day of the reporting period. The first settlement date is reported by the bank when transferring the issued credit card to the client, and then in the monthly account statement.',
    },
    {
        id: 'using-4',
        question: 'What do I need to know about interest rates?',
        answer:
            'For each reporting period from the 7th day of the previous month to the 6th day of the current month inclusive, a statement is generated for the credit card. The statement contains information on the amount and timing of the minimum payment, as well as the total amount of debt as of the date of issue.',
    },
];

/**
 * Секция с переключением вкладок (About card, Rates, Cashback, FAQ).
 * На 4лвл сделал переиспользуемый компонент Tabs и наполнил контентом все 4 вкладки.
 */
export const CardTabs = () => {
    // Массив вкладок с контентом для передачи в компонент Tabs из shared/ui
    const tabItems: TabItem[] = [
        {
            id: 'about',
            label: 'About card',
            content: (
                <div className="card-tabs__grid">
                    <article className="card-tabs__card">
                        <img src={moneyIcon} alt="" className="card-tabs__icon" />
                        <h3 className="card-tabs__card-title">Up to 50 000 ₽</h3>
                        <p className="card-tabs__card-text">
                            Cash and transfers without commission and percent
                        </p>
                    </article>

                    <article className="card-tabs__card card-tabs__card--blue">
                        <img src={calendarIcon} alt="" className="card-tabs__icon" />
                        <h3 className="card-tabs__card-title">Up to 160 days</h3>
                        <p className="card-tabs__card-text">Without percent on the loan</p>
                    </article>

                    <article className="card-tabs__card">
                        <img src={clockIcon} alt="" className="card-tabs__icon" />
                        <h3 className="card-tabs__card-title">Free delivery</h3>
                        <p className="card-tabs__card-text">
                            We will deliver your card by courier at a convenient place and time for you
                        </p>
                    </article>

                    <article className="card-tabs__card card-tabs__card--blue card-tabs__card--wide">
                        <img src={bagIcon} alt="" className="card-tabs__icon" />
                        <h3 className="card-tabs__card-title">Up to 12 months</h3>
                        <p className="card-tabs__card-text">
                            No percent. For equipment, clothes and other purchases in installments
                        </p>
                    </article>

                    <article className="card-tabs__card card-tabs__card--wide">
                        <img src={cardIcon} alt="" className="card-tabs__icon" />
                        <h3 className="card-tabs__card-title">Convenient deposit and withdrawal</h3>
                        <p className="card-tabs__card-text">
                            At any ATM. Top up your credit card for free with cash or transfer from other cards
                        </p>
                    </article>
                </div>
            ),
        },
        {
            // Добавил таблицу тарифов и условий с разделителями Divider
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
            // Добавил сетку из 6 карточек кэшбэка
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
            // Добавил два блока FAQ с компонентом Accordion (открывается только один вопрос за раз)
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
            {/* Вынес навигацию вкладок в отдельный переиспользуемый компонент Tabs */}
            <Tabs items={tabItems} defaultActiveId="about" />
        </section>
    );
};
