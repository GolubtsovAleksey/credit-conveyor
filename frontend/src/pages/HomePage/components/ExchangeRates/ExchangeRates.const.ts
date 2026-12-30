export interface CurrencyRate {
    code: string;
    rate: string;
}

export const TARGET_CURRENCIES = ['USD', 'CNY', 'CHF', 'JPY', 'TRY'] as const;

// Запасные курсы на случай, если внешний API временно недоступен
export const FALLBACK_RATES: CurrencyRate[] = [
    { code: 'USD:', rate: '60.78' },
    { code: 'CNY:', rate: '9.08' },
    { code: 'CHF:', rate: '64.78' },
    { code: 'JPY:', rate: '0.46' },
    { code: 'TRY:', rate: '3.39' },
];
