export interface HeroTermItem {
    value: string;
    label: string;
    tooltip: string;
}

export const HERO_TERMS: HeroTermItem[] = [
    {
        value: 'Up to 160 days',
        label: 'No percent',
        tooltip: 'When repaying the full debt up to 160 days.',
    },
    {
        value: 'Up to 600 000 ₽',
        label: 'Credit limit',
        tooltip: 'Over the limit will accrue percent',
    },
    {
        value: '0 ₽',
        label: 'Card service is free',
        tooltip: 'Promotion valid until December 31, 2022.',
    },
];
