import cardImg from '../../assets/credit-card.png';
import { Tooltip } from '../../shared/ui/Tooltip';
import './LoanHero.scss';

/**
 * Главный баннер страницы — Platinum digital credit card.
 * Показывает условия карты с подсказками, картинку карты и кнопку скролла к форме.
 */
export const LoanHero = () => {
  const handleScrollToForm = () => {
    const formElement = document.getElementById('apply-form');
    formElement?.scrollIntoView({ behavior: 'smooth' }); // плавный скролл до формы внизу
  };

  return (
      <section className="loan-hero">
        <div className="loan-hero__content">
          <h1 className="loan-hero__title">Platinum digital credit card</h1>
          <p className="loan-hero__subtitle">
            Our best credit card. Suitable for everyday spending and shopping.
            <br/>
            Cash withdrawals and transfers without commission and interest.
          </p>

          <ul className="loan-hero__terms">
            {/* Добавил Tooltip для всплывающих подсказок при наведении на условия карты */}
            <li className="loan-hero__term-item">
              <Tooltip text="When repaying the full debt up to 160 days.">
                <span className="loan-hero__term-value">Up to 160 days</span>
                <span className="loan-hero__term-label">No percent</span>
              </Tooltip>
            </li>
            <li className="loan-hero__term-item">
              <Tooltip text="Over the limit will accrue percent">
                <span className="loan-hero__term-value">Up to 600 000 ₽</span>
                <span className="loan-hero__term-label">Credit limit</span>
              </Tooltip>
            </li>
            <li className="loan-hero__term-item">
              <Tooltip text="Promotion valid until December 31, 2022.">
                <span className="loan-hero__term-value">0 ₽</span>
                <span className="loan-hero__term-label">Card service is free</span>
              </Tooltip>
            </li>
          </ul>


          <button type="button" className="loan-hero__button" onClick={handleScrollToForm}>
            Apply for card
          </button>
        </div>

        <div className="loan-hero__image-wrapper">
          <img src={cardImg} alt="Platinum digital credit card" className="loan-hero__image"/>
        </div>
      </section>
  );
};
