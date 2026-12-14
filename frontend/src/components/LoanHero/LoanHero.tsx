import cardImg from '../../assets/credit-card.png';
import './LoanHero.scss';

/**
 * Главный баннер страницы кредита (Platinum digital credit card).
 * Отображает условия карты, изображение карты и кнопку плавного перехода к форме.
 */
export function LoanHero() {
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
          <br />
          Cash withdrawals and transfers without commission and interest.
        </p>

        <ul className="loan-hero__terms">
          <li className="loan-hero__term-item">
            <span className="loan-hero__term-value">Up to 160 days</span>
            <span className="loan-hero__term-label">No percent</span>
          </li>
          <li className="loan-hero__term-item">
            <span className="loan-hero__term-value">Up to 600 000 ₽</span>
            <span className="loan-hero__term-label">Credit limit</span>
          </li>
          <li className="loan-hero__term-item">
            <span className="loan-hero__term-value">0 ₽</span>
            <span className="loan-hero__term-label">Card service is free</span>
          </li>
        </ul>

        <button type="button" className="loan-hero__button" onClick={handleScrollToForm}>
          Apply for card
        </button>
      </div>

      <div className="loan-hero__image-wrapper">
        <img src={cardImg} alt="Platinum digital credit card" className="loan-hero__image" />
      </div>
    </section>
  );
}
