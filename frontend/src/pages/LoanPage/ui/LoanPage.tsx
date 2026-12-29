import { ApplicationForm } from './ApplicationForm';
import { CardTabs } from './CardTabs';
import { HowToGetCard } from './HowToGetCard';
import { LoanHero } from './LoanHero';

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
