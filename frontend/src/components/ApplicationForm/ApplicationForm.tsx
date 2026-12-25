import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Divider } from '../../shared/ui/Divider';
import { Input } from '../../shared/ui/Input';
import { Label } from '../../shared/ui/Label';
import { Loader } from '../../shared/ui/Loader';
import { Select, type SelectOption } from '../../shared/ui/Select';
import { Slider } from '../../shared/ui/Slider';
import { prescoringSchema, type PrescoringFormData } from './prescoringSchema';
import './ApplicationForm.scss';

// Варианты срока кредита для выпадающего списка Select term
const TERM_OPTIONS: SelectOption[] = [
  { value: '6', label: '6 month' },
  { value: '12', label: '12 month' },
  { value: '18', label: '18 month' },
  { value: '24', label: '24 month' },
];

/**
 * Форма оформления заявки (Customize your card — Step 1 of 5).
 * На 4лвл подключил React Hook Form + Zod и базовые UI-компоненты из shared/ui.
 */
export const ApplicationForm = () => {
  const [isLoading, setIsLoading] = useState(false); // показ спиннера Loader при отправке
  const [submitted, setSubmitted] = useState(false); // флаг успешной валидации и отправки

  // Инициализирую форму с валидацией через схему Zod (mode: 'onTouched' проверяет поле при уходе фокуса)
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, touchedFields },
  } = useForm<PrescoringFormData>({
    resolver: zodResolver(prescoringSchema),
    mode: 'onTouched',
    defaultValues: {
      amount: 150000,
      lastName: '',
      firstName: '',
      middleName: '',
      term: '6',
      email: '',
      birthdate: '',
      passportSeries: '',
      passportNumber: '',
    },
  });

  // Слежу за актуальной суммой кредита для отображения в правом блоке и в Slider
  const currentAmount = watch('amount');

  const onSubmit = (data: PrescoringFormData) => {
    setIsLoading(true);
    setSubmitted(false);

    // Имитирую отправку запроса на бэкенд со спиннером Loader
    setTimeout(() => {
      console.log('Prescoring payload:', data);
      setIsLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
      <section className="application-form" id="apply-form">
        <form className="application-form__card" onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Верхний блок: слайдер суммы слева, разделитель Divider и выбранное значение справа */}
          <div className="application-form__top">
            <div className="application-form__slider-box">
              <div className="application-form__header">
                <h2 className="application-form__title">Customize your card</h2>
                <span className="application-form__step">Step 1 of 5</span>
              </div>

              <Slider
                  value={currentAmount}
                  onChange={(newAmount) =>
                      setValue('amount', newAmount, { shouldValidate: true, shouldTouch: true })
                  }
                  error={errors.amount?.message}
              />
            </div>

            <Divider orientation="vertical" variant="dashed" className="application-form__divider" />

            <div className="application-form__summary">
              <h3 className="application-form__summary-title">You have chosen the amount</h3>
              <p className="application-form__summary-value">
                {(currentAmount || 0).toLocaleString('ru-RU')} ₽
              </p>
              <Divider className="application-form__summary-divider" />
            </div>
          </div>

          {/* Нижний блок: 8 полей контактной и паспортной информации */}
          <div className="application-form__contacts">
            <h3 className="application-form__contacts-title">Contact Information</h3>

            <div className="application-form__grid">
              <div className="application-form__field">
                <Label htmlFor="lastName" required>
                  Your last name
                </Label>
                <Input
                    id="lastName"
                    type="text"
                    placeholder="For Example Doe"
                    error={errors.lastName?.message}
                    isValid={Boolean(touchedFields.lastName && !errors.lastName)}
                    {...register('lastName')}
                />
              </div>

              <div className="application-form__field">
                <Label htmlFor="firstName" required>
                  Your first name
                </Label>
                <Input
                    id="firstName"
                    type="text"
                    placeholder="For Example Jhon"
                    error={errors.firstName?.message}
                    isValid={Boolean(touchedFields.firstName && !errors.firstName)}
                    {...register('firstName')}
                />
              </div>

              <div className="application-form__field">
                <Label htmlFor="middleName">Your patronymic</Label>
                <Input
                    id="middleName"
                    type="text"
                    placeholder="For Example Victorovich"
                    error={errors.middleName?.message}
                    isValid={Boolean(touchedFields.middleName && !errors.middleName)}
                    {...register('middleName')}
                />
              </div>

              <div className="application-form__field">
                <Label htmlFor="term" required>
                  Select term
                </Label>
                <Select
                    id="term"
                    options={TERM_OPTIONS}
                    error={errors.term?.message}
                    {...register('term')}
                />
              </div>

              <div className="application-form__field">
                <Label htmlFor="email" required>
                  Your email
                </Label>
                <Input
                    id="email"
                    type="email"
                    placeholder="test@gmail.com"
                    error={errors.email?.message}
                    isValid={Boolean(touchedFields.email && !errors.email)}
                    {...register('email')}
                />
              </div>

              <div className="application-form__field">
                <Label htmlFor="birthdate" required>
                  Your date of birth
                </Label>
                <Input
                    id="birthdate"
                    type="date"
                    error={errors.birthdate?.message}
                    isValid={Boolean(touchedFields.birthdate && !errors.birthdate)}
                    {...register('birthdate')}
                />
              </div>

              <div className="application-form__field">
                <Label htmlFor="passportSeries" required>
                  Your passport series
                </Label>
                <Input
                    id="passportSeries"
                    type="text"
                    placeholder="0000"
                    maxLength={4}
                    error={errors.passportSeries?.message}
                    isValid={Boolean(touchedFields.passportSeries && !errors.passportSeries)}
                    {...register('passportSeries')}
                />
              </div>

              <div className="application-form__field">
                <Label htmlFor="passportNumber" required>
                  Your passport number
                </Label>
                <Input
                    id="passportNumber"
                    type="text"
                    placeholder="000000"
                    maxLength={6}
                    error={errors.passportNumber?.message}
                    isValid={Boolean(touchedFields.passportNumber && !errors.passportNumber)}
                    {...register('passportNumber')}
                />
              </div>
            </div>

            <div className="application-form__footer">
              {isLoading && <Loader size="sm" />}

              {submitted && !isLoading && (
                  <span className="application-form__success">
                Prescoring data is valid! Ready for API integration.
              </span>
              )}

              <button type="submit" className="application-form__submit" disabled={isLoading}>
                Continue
              </button>
            </div>
          </div>
        </form>
      </section>
  );
};
