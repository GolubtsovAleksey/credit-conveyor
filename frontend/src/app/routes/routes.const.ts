export interface NavLinkItem {
    label: string;
    to: string;
    isExternal?: boolean;
}

export const ROUTES = {
    HOME: '/',
    LOAN: '/loan',
} as const;

export const HEADER_NAV_LINKS: NavLinkItem[] = [
    { label: 'Credit card', to: ROUTES.LOAN },
    { label: 'Product', to: '#product', isExternal: true },
    { label: 'Account', to: '#account', isExternal: true },
    { label: 'Resources', to: '#resources', isExternal: true },
];

export const FOOTER_NAV_LINKS: NavLinkItem[] = [
    { label: 'About bank', to: '#about-bank', isExternal: true },
    { label: 'Ask a Question', to: '#ask-a-question', isExternal: true },
    { label: 'Quality of service', to: '#quality-of-service', isExternal: true },
    { label: 'Requisites', to: '#requisites', isExternal: true },
    { label: 'Press center', to: '#press-center', isExternal: true },
    { label: 'Bank career', to: '#bank-career', isExternal: true },
    { label: 'Investors', to: '#investors', isExternal: true },
    { label: 'Analytics', to: '#analytics', isExternal: true },
    { label: 'Business and processes', to: '#business-and-processes', isExternal: true },
    {
        label: 'Compliance and business ethics',
        to: '#compliance-and-business-ethics',
        isExternal: true,
    },
];
