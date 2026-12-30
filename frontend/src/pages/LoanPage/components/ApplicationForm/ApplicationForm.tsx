import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Divider, Input, Label, Loader, Select, Slider } from '@shared/ui';
import { FIELD_MAX_LENGTH, TERM_OPTIONS } from './ApplicationForm.const.ts';
import { prescoringSchema, type PrescoringFormData } from './prescoringSchema.ts';
import './ApplicationForm.scss';


export const ApplicationForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // mode: 'onTouched' запускает проверку поля при потере фокуса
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

  const currentAmount = watch('amount');

  const onSubmit = (data: PrescoringFormData) => {
    setIsLoading(true);
    setSubmitted(false);

    // Имитация отправки запроса на бэкенд со спиннером
    setTimeout(() => {
      console.log('Prescoring payload:', data);
      setIsLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
      <section className="application-form" id="apply-form">
        <form className="application-form__card" onSubmit={handleSubmit(onSubmit)} noValidate>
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
                    maxLength={FIELD_MAX_LENGTH.NAME}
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
                    maxLength={FIELD_MAX_LENGTH.NAME}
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
                    maxLength={FIELD_MAX_LENGTH.NAME}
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
                    maxLength={FIELD_MAX_LENGTH.EMAIL}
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
                    max="9999-12-31"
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
                    inputMode="numeric"
                    placeholder="0000"
                    maxLength={FIELD_MAX_LENGTH.PASSPORT_SERIES}
                    error={errors.passportSeries?.message}
                    isValid={Boolean(touchedFields.passportSeries && !errors.passportSeries)}
                    {...register('passportSeries', {
                      // Блокируем ввод любых символов, кроме цифр
                      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                        e.target.value = e.target.value.replace(/\D/g, '');
                      },
                    })}
                />
              </div>

              <div className="application-form__field">
                <Label htmlFor="passportNumber" required>
                  Your passport number
                </Label>
                <Input
                    id="passportNumber"
                    type="text"
                    inputMode="numeric"
                    placeholder="000000"
                    maxLength={FIELD_MAX_LENGTH.PASSPORT_NUMBER}
                    error={errors.passportNumber?.message}
                    isValid={Boolean(touchedFields.passportNumber && !errors.passportNumber)}
                    {...register('passportNumber', {
                      // Блокируем ввод любых символов, кроме цифр
                      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                        e.target.value = e.target.value.replace(/\D/g, '');
                      },
                    })}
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
              <Button type="submit" className="application-form__submit" disabled={isLoading}>
                Continue
              </Button>
            </div>
          </div>
        </form>
      </section>
  );
};
