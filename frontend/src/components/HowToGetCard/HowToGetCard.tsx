import './HowToGetCard.scss';

/**
 * это секция (как получить карту) с инструкцией из 3-х этапов.
 * применил нумерованный <ol>.
 */
export const HowToGetCard = () => {
  return (
    <section className="how-to-get">
      <h2 className="how-to-get__title">How to get a card</h2>

      <ol className="how-to-get__steps">
        <li className="how-to-get__step">
          <div className="how-to-get__step-header">
            <span className="how-to-get__number">1</span>
            <span className="how-to-get__line" />
          </div>
          <p className="how-to-get__text">
            Fill out an online application - you do not need to visit the bank
          </p>
        </li>

        <li className="how-to-get__step">
          <div className="how-to-get__step-header">
            <span className="how-to-get__number">2</span>
            <span className="how-to-get__line" />
          </div>
          <p className="how-to-get__text">
            Find out the bank&apos;s decision immediately after filling out the application
          </p>
        </li>

        <li className="how-to-get__step">
          <div className="how-to-get__step-header">
            <span className="how-to-get__number">3</span>
            <span className="how-to-get__line" />
          </div>
          <p className="how-to-get__text">
            The bank will deliver the card free of charge, wherever convenient, to your city
          </p>
        </li>
      </ol>
    </section>
  );
};
