import { ExchangeRates } from './components/ExchangeRates';
import { HomeFeatures } from './components/HomeFeatures';
import { HomeGlobal } from './components/HomeGlobal';
import { HomeHero } from './components/HomeHero';
import { HomeSupport } from './components/HomeSupport';
import { NewsSlider } from './components/NewsSlider';

// Главная страница приложения: собираю все секции внутри общего контейнера
const HomePage = () => {
    return (
        <div className="container">
            <HomeHero />
            <HomeFeatures />
            <ExchangeRates />
            <HomeGlobal />
            <NewsSlider />
            <HomeSupport />
        </div>
    );
};

export default HomePage;
