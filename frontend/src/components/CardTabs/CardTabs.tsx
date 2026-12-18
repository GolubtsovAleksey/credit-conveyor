import { useState } from 'react';
import moneyIcon from '../../assets/money.svg';
import calendarIcon from '../../assets/calendar.svg';
import clockIcon from '../../assets/clock.svg';
import bagIcon from '../../assets/bag.svg';
import cardIcon from '../../assets/card-icon.svg';
import './CardTabs.scss';

type TabKey = 'about' | 'rates' | 'cashback' | 'faq'; // допустимые ключи вкладок

/**
 * это секция с переключением вкладок (About card, Rates, Cashback, FAQ)
 * и сеткой из 5 карточек преимуществ кредитной карты.
 */
export const CardTabs = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('about'); // хранит текущую выбранную вкладку

  return (
    <section className="card-tabs">
      {/* Панель навигации по вкладкам */}
      <div className="card-tabs__nav" role="tablist">
        <button
          type="button"
          className={`card-tabs__tab ${activeTab === 'about' ? 'card-tabs__tab--active' : ''}`}
          onClick={() => setActiveTab('about')}
        >
          About card
        </button>
        <button
          type="button"
          className={`card-tabs__tab ${activeTab === 'rates' ? 'card-tabs__tab--active' : ''}`}
          onClick={() => setActiveTab('rates')}
        >
          Rates and conditions
        </button>
        <button
          type="button"
          className={`card-tabs__tab ${activeTab === 'cashback' ? 'card-tabs__tab--active' : ''}`}
          onClick={() => setActiveTab('cashback')}
        >
          Cashback
        </button>
        <button
          type="button"
          className={`card-tabs__tab ${activeTab === 'faq' ? 'card-tabs__tab--active' : ''}`}
          onClick={() => setActiveTab('faq')}
        >
          FAQ
        </button>
      </div>

      {/* Контент первой вкладки: сетка из 5 карточек */}
      {activeTab === 'about' && (
        <div className="card-tabs__grid">
          <article className="card-tabs__card">
            <img src={moneyIcon} alt="" className="card-tabs__icon" />
            <h3 className="card-tabs__card-title">Up to 50 000 ₽</h3>
            <p className="card-tabs__card-text">
              Cash and transfers without commission and percent
            </p>
          </article>

          <article className="card-tabs__card card-tabs__card--blue">
            <img src={calendarIcon} alt="" className="card-tabs__icon" />
            <h3 className="card-tabs__card-title">Up to 160 days</h3>
            <p className="card-tabs__card-text">Without percent on the loan</p>
          </article>

          <article className="card-tabs__card">
            <img src={clockIcon} alt="" className="card-tabs__icon" />
            <h3 className="card-tabs__card-title">Free delivery</h3>
            <p className="card-tabs__card-text">
              We will deliver your card by courier at a convenient place and time for you
            </p>
          </article>

          <article className="card-tabs__card card-tabs__card--blue card-tabs__card--wide">
            <img src={bagIcon} alt="" className="card-tabs__icon" />
            <h3 className="card-tabs__card-title">Up to 12 months</h3>
            <p className="card-tabs__card-text">
              No percent. For equipment, clothes and other purchases in installments
            </p>
          </article>

          <article className="card-tabs__card card-tabs__card--wide">
            <img src={cardIcon} alt="" className="card-tabs__icon" />
            <h3 className="card-tabs__card-title">Convenient deposit and withdrawal</h3>
            <p className="card-tabs__card-text">
              At any ATM. Top up your credit card for free with cash or transfer from other cards
            </p>
          </article>
        </div>
      )}

      {/* Заглушки для остальных вкладок на случай клика */}
      {activeTab === 'rates' && (
        <div className="card-tabs__placeholder">
          <p>Card currency: RUB | Rate: from 12% to 25% | Service fee: 0 ₽</p>
        </div>
      )}
      {activeTab === 'cashback' && (
        <div className="card-tabs__placeholder">
          <p>Up to 30% cashback from bank partners and 1% on all purchases</p>
        </div>
      )}
      {activeTab === 'faq' && (
        <div className="card-tabs__placeholder">
          <p>How to get a card? Fill out the application form below in 2 minutes.</p>
        </div>
      )}
    </section>
  );
};
