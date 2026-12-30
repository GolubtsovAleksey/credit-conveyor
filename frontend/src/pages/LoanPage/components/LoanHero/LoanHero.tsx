import cardImg from '@shared/assets/credit-card.png';
import { HERO_TERMS } from './LoanHero.const.ts';
import './LoanHero.scss';
import { Button, Tooltip } from '@shared/ui';

export const LoanHero = () => {
  // Плавный скролл до формы оформления заявки
  const handleScrollToForm = () => {
    const formElement = document.getElementById('apply-form');
    formElement?.scrollIntoView({ behavior: 'smooth' });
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
            {HERO_TERMS.map((term) => (
                <li key={term.label} className="loan-hero__term-item">
                  <Tooltip text={term.tooltip}>
                    <span className="loan-hero__term-value">{term.value}</span>
                    <span className="loan-hero__term-label">{term.label}</span>
                  </Tooltip>
                </li>
            ))}
          </ul>
            <Button type="button" className="loan-hero__button" onClick={handleScrollToForm}>
                Apply for card
            </Button>
        </div>

        <div className="loan-hero__image-wrapper">
          <img src={cardImg} alt="Platinum digital credit card" className="loan-hero__image" />
        </div>
      </section>
  );
};
