import bagIcon from '@shared/assets/bag.svg';
import calendarIcon from '@shared/assets/calendar.svg';
import cardIcon from '@shared/assets/card-icon.svg';
import clockIcon from '@shared/assets/clock.svg';
import moneyIcon from '@shared/assets/money.svg';
import type { AccordionItem } from '@shared/ui';

export interface AboutCardItem {
    icon: string;
    title: string;
    text: string;
    isBlue?: boolean;
    isWide?: boolean;
}

export interface RateItem {
    label: string;
    value: string;
}

export interface CashbackItem {
    text: string;
    percent: string;
    isBlue: boolean;
}

export const ABOUT_CARD_DATA: AboutCardItem[] = [
    {
        icon: moneyIcon,
        title: 'Up to 50 000 ₽',
        text: 'Cash and transfers without commission and percent',
    },
    {
        icon: calendarIcon,
        title: 'Up to 160 days',
        text: 'Without percent on the loan',
        isBlue: true,
    },
    {
        icon: clockIcon,
        title: 'Free delivery',
        text: 'We will deliver your card by courier at a convenient place and time for you',
    },
    {
        icon: bagIcon,
        title: 'Up to 12 months',
        text: 'No percent. For equipment, clothes and other purchases in installments',
        isBlue: true,
        isWide: true,
    },
    {
        icon: cardIcon,
        title: 'Convenient deposit and withdrawal',
        text: 'At any ATM. Top up your credit card for free with cash or transfer from other cards',
        isWide: true,
    },
];

export const RATES_DATA: RateItem[] = [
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

export const CASHBACK_DATA: CashbackItem[] = [
    { text: 'For food delivery, cafes and restaurants', percent: '5%', isBlue: false },
    { text: 'In supermarkets with our subscription', percent: '5%', isBlue: true },
    { text: "In clothing stores and children's goods", percent: '2%', isBlue: false },
    { text: 'Other purchases and payment of services and fines', percent: '1%', isBlue: true },
    { text: 'Shopping in online stores', percent: 'up to 3%', isBlue: false },
    { text: 'Purchases from our partners', percent: '30%', isBlue: true },
];

export const ISSUING_FAQ: AccordionItem[] = [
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
        answer: 'After registration, you will receive an e-mail with a decision on your application.',
    },
];

export const USING_FAQ: AccordionItem[] = [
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
