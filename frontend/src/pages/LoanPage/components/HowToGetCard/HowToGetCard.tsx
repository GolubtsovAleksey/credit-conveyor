import { HOW_TO_GET_STEPS } from './HowToGetCard.const.ts';
import './HowToGetCard.scss';

export const HowToGetCard = () => {
  return (
      <section className="how-to-get">
        <h2 className="how-to-get__title">How to get a card</h2>

        <ol className="how-to-get__steps">
          {HOW_TO_GET_STEPS.map((step) => (
              <li key={step.number} className="how-to-get__step">
                <div className="how-to-get__step-header">
                  <span className="how-to-get__number">{step.number}</span>
                  <span className="how-to-get__line" />
                </div>
                <p className="how-to-get__text">{step.text}</p>
              </li>
          ))}
        </ol>
      </section>
  );
};
