import news1Img from '@shared/assets/news-1.png';
import news2Img from '@shared/assets/news-2.png';
import news3Img from '@shared/assets/news-3.png';

export interface NewsArticle {
    id: string;
    image: string;
    title: string;
    description: string;
    link: string;
}

// Запасные новости на случай сбоя внешнего API
export const FALLBACK_NEWS: NewsArticle[] = [
    {
        id: 'news-1',
        image: news1Img,
        title: 'Ethereum just pulled off its final test run ahead of one of the most important events in crypto',
        description:
            'Ethereum is moving closer to adopting a proof-of-stake model for its network, which is less energy intensive.',
        link: '#news-1',
    },
    {
        id: 'news-2',
        image: news2Img,
        title: "Jim Cramer explains what Wednesday's market action reveals about the state of inflation",
        description:
            'The host gave his take on what the market action on Wednesday suggests about inflation and rates.',
        link: '#news-2',
    },
    {
        id: 'news-3',
        image: news3Img,
        title: "Dow futures tick higher after Wednesday's market rally",
        description:
            'Dow futures inched higher in overnight trading after all the major averages posted sharp gains.',
        link: '#news-3',
    },
];
