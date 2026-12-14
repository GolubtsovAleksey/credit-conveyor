import { Header } from '../components/Header/Header';
import { LoanHero } from '../components/LoanHero/LoanHero';
import { CardTabs } from '../components/CardTabs/CardTabs';
import { HowToGetCard } from '../components/HowToGetCard/HowToGetCard';
import { ApplicationForm } from '../components/ApplicationForm/ApplicationForm';
import { Footer } from '../components/Footer/Footer';

/**
 * Страница оформления кредитной карты (/loan).
 * Собирает все основные секции страницы (шапка, баннер, табы, форма, подвал).
 */
export function LoanPage() {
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
}
