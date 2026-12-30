import { Outlet } from 'react-router-dom';
import { Footer } from '@widgets/Footer';
import { Header } from '@widgets/Header';
import './Layout.scss';

export const Layout = () => {
    return (
        <div className="layout">
            <Header />
            <main className="layout__main">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};
