import { ApplicationForm } from './components/ApplicationForm';
import { CardTabs } from './components/CardTabs';
import { HowToGetCard } from './components/HowToGetCard';
import { LoanHero } from './components/LoanHero';

// Layout рендерит Header и Footer, а container выравнивает секции по сетке 1300px
const LoanPage = () => {
    return (
        <div className="container">
            <LoanHero />
            <CardTabs />
            <HowToGetCard />
            <ApplicationForm />
        </div>
    );
};

export default LoanPage;
