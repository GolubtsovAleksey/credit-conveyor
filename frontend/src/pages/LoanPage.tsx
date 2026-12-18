import { Header } from '../components/Header/Header';
import { LoanHero } from '../components/LoanHero/LoanHero';
import { CardTabs } from '../components/CardTabs/CardTabs';
import { HowToGetCard } from '../components/HowToGetCard/HowToGetCard';
import { ApplicationForm } from '../components/ApplicationForm/ApplicationForm';
import { Footer } from '../components/Footer/Footer';

/**
 * Это страница для оформления кредитной карты (/loan).
 * тут собраны все секции страницы (шапка, баннер, табы, форма, подвал).
 */
export const LoanPage = () => {
  return (
    <>
      <Header />
      <main className="container">
        <LoanHero />
        <CardTabs />
        <HowToGetCard />
        <ApplicationForm />
      </main>
      <Footer />
    </>
  );
};
