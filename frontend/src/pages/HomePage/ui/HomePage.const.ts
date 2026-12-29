import news1Img from '@shared/assets/news-1.png';
import news2Img from '@shared/assets/news-2.png';
import news3Img from '@shared/assets/news-3.png';

export interface CurrencyItem {
    code: string;
    rate: string;
}

export interface NewsItem {
    id: string;
    image: string;
    title: string;
    description: string;
    link: string;
}

export const HOME_FEATURES: string[] = [
    'Powerfull online protection.',
    'Cashback without borders.',
    'Personal design',
    'Work anywhere in the world',
];

export const CURRENCY_RATES: CurrencyItem[] = [
    { code: 'USD:', rate: '60.78' },
    { code: 'CNY:', rate: '9.08' },
    { code: 'CHF:', rate: '64.78' },
    { code: 'JPY:', rate: '0.46' },
    { code: 'TRY:', rate: '3.39' },
];

export const HOME_NEWS: NewsItem[] = [
    {
        id: 'news-1',
        image: news1Img,
        title:
            'Ethereum just pulled off its final test run ahead of one of the most important events in crypto - CN',
        description:
            'Ethereum is moving closer to adopting a proof-of-stake model for its network, which is less energy i',
        link: '#news-1',
    },
    {
        id: 'news-2',
        image: news2Img,
        title:
            "Jim Cramer explains what Wednesday's market action reveals about the state of inflation - CNBC Telev",
        description:
            'The "Mad Money" host gave his take on what the market action on Wednesday suggests about inflation\'s',
        link: '#news-2',
    },
    {
        id: 'news-3',
        image: news3Img,
        title: "Dow futures tick higher after Wednesday's market rally - CNBC",
        description:
            'Dow futures inched higher in overnight trading after all the major averages posted sharp gains on th',
        link: '#news-3',
    },
    {
        id: 'news-4',
        image: news1Img,
        title:
            "Bitcoin 'Might Rally Significantly' If It Breaks Above Key Level, Analyst Says - CoinDesk",
        description:
            'Major coins rallied on Wednesday as investor sentiment improved across digital asset markets',
        link: '#news-4',
    },
];
