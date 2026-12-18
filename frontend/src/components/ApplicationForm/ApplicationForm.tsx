import { useState, type FormEvent } from 'react';
import './ApplicationForm.scss';

/**
 * это форма оформления заявки (Customize your card — Step 1 of 5).
 * тут есть интерактивный слайдер суммы кредита и поля контактной информации.
 */
export const ApplicationForm = () => {
  const [amount, setAmount] = useState<number>(150000); // выбранная сумма на слайдере
  const [submitted, setSubmitted] = useState<boolean>(false); // флаг отправки формы

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // отменяем стандартную перезагрузку страницы браузером
    setSubmitted(true);
  };

  return (
    <section className="application-form" id="apply-form">
      <form className="application-form__card" onSubmit={handleSubmit}>
        {/* Верхний блок: слайдер суммы и выбранное значение справа */}
        <div className="application-form__top">
          <div className="application-form__slider-box">
            <div className="application-form__header">
              <h2 className="application-form__title">Customize your card</h2>
              <span className="application-form__step">Step 1 of 5</span>
            </div>

            <div className="application-form__amount-control">
              <label htmlFor="amount-range" className="application-form__amount-label">
                Select amount
              </label>
              <div className="application-form__amount-current">
                {amount.toLocaleString('ru-RU')}
              </div>
              <input
                id="amount-range"
                type="range"
                min={15000}
                max={600000}
                step={5000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))} // обновляем сумму при движении ползунка
                className="application-form__range"
              />
              <div className="application-form__limits">
                <span>15 000</span>
                <span>600 000</span>
              </div>
            </div>
          </div>

          <div className="application-form__divider" />

          <div className="application-form__summary">
            <h3 className="application-form__summary-title">You have chosen the amount</h3>
            <p className="application-form__summary-value">{amount.toLocaleString('ru-RU')} ₽</p>
          </div>
        </div>

        {/* Нижний блок: контактные и паспортные данные */}
        <div className="application-form__contacts">
          <h3 className="application-form__contacts-title">Contact Information</h3>

          <div className="application-form__grid">
            <div className="application-form__field">
              <label htmlFor="lastName" className="application-form__label">
                Your last name <span className="application-form__required">*</span>
              </label>
              <input
                id="lastName"
                type="text"
                placeholder="For Example Doe"
                required
                className="application-form__input"
              />
            </div>

            <div className="application-form__field">
              <label htmlFor="firstName" className="application-form__label">
                Your first name <span className="application-form__required">*</span>
              </label>
              <input
                id="firstName"
                type="text"
                placeholder="For Example Jhon"
                required
                className="application-form__input"
              />
            </div>

            <div className="application-form__field">
              <label htmlFor="middleName" className="application-form__label">
                Your patronymic
              </label>
              <input
                id="middleName"
                type="text"
                placeholder="For Example Victorovich"
                className="application-form__input"
              />
            </div>

            <div className="application-form__field">
              <label htmlFor="term" className="application-form__label">
                Select term <span className="application-form__required">*</span>
              </label>
              <select id="term" className="application-form__input" defaultValue="6">
                <option value="6">6 month</option>
                <option value="12">12 month</option>
                <option value="18">18 month</option>
                <option value="24">24 month</option>
              </select>
            </div>

            <div className="application-form__field">
              <label htmlFor="email" className="application-form__label">
                Your email <span className="application-form__required">*</span>
              </label>
              <input
                id="email"
                type="email"
                placeholder="test@gmail.com"
                required
                className="application-form__input"
              />
            </div>

            <div className="application-form__field">
              <label htmlFor="birthdate" className="application-form__label">
                Your date of birth <span className="application-form__required">*</span>
              </label>
              <input
                id="birthdate"
                type="text"
                placeholder="Select Date and Time"
                required
                className="application-form__input"
              />
            </div>

            <div className="application-form__field">
              <label htmlFor="passportSeries" className="application-form__label">
                Your passport series <span className="application-form__required">*</span>
              </label>
              <input
                id="passportSeries"
                type="text"
                placeholder="0000"
                maxLength={4}
                required
                className="application-form__input"
              />
            </div>

            <div className="application-form__field">
              <label htmlFor="passportNumber" className="application-form__label">
                Your passport number <span className="application-form__required">*</span>
              </label>
              <input
                id="passportNumber"
                type="text"
                placeholder="000000"
                maxLength={6}
                required
                className="application-form__input"
              />
            </div>
          </div>

          <div className="application-form__footer">
            {submitted && (
              <span className="application-form__success">
                Application data is ready! (API integration on Level 4)
              </span>
            )}
            <button type="submit" className="application-form__submit">
              Continue
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};
