import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Loader } from '@shared/ui';
import { Layout } from '@widgets/Layout';
import { ROUTES } from './routes.const';

// Ленивая загрузка страниц для разделения бандла на чанки
const HomePage = lazy(() => import('@pages/HomePage'));
const LoanPage = lazy(() => import('@pages/LoanPage'));
export const AppRouter = () => {
    return (
        <BrowserRouter>
            <Suspense fallback={<Loader size="lg" />}>
                <Routes>
                    <Route path={ROUTES.HOME} element={<Layout />}>
                        <Route index element={<HomePage />} />
                        <Route path={ROUTES.LOAN} element={<LoanPage />} />
                    </Route>
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
};
