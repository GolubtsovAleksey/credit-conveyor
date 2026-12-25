import { z } from 'zod';

// Регулярное выражение для проверки только латинских букв
const LATIN_ONLY_REGEX = /^[a-zA-Z]+$/;

// Вспомогательная функция проверки возраста >= 18 лет по дате рождения гггг-мм-дд
const isAdult = (dateString: string): boolean => {
    const birthDate = new Date(dateString);
    if (Number.isNaN(birthDate.getTime())) {
        return false;
    }

    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    // Если день рождения в текущем году ещё не наступил — вычитаю 1 год
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age -= 1;
    }

    return age >= 18;
};

/**
 * Схема валидации формы Prescoring
 */
export const prescoringSchema = z.object({
    amount: z
        .number({ message: 'Enter amount' })
        .min(150000, 'Amount must be between 150 000 and 600 000')
        .max(600000, 'Amount must be between 150 000 and 600 000'),

    lastName: z
        .string()
        .trim()
        .min(1, 'Enter your last name')
        .regex(LATIN_ONLY_REGEX, 'Only Latin letters are allowed'),

    firstName: z
        .string()
        .trim()
        .min(1, 'Enter your first name')
        .regex(LATIN_ONLY_REGEX, 'Only Latin letters are allowed'),

    // Отчество необязательное, но если заполнено — разрешена только латиница
    middleName: z
        .string()
        .trim()
        .refine((val) => val === '' || LATIN_ONLY_REGEX.test(val), {
            message: 'Only Latin letters are allowed',
        }),

    term: z.enum(['6', '12', '18', '24']),

    email: z
        .string()
        .trim()
        .min(1, 'Incorrect email address')
        .email('Incorrect email address'),

    birthdate: z
        .string()
        .min(1, 'Incorrect date of birth')
        .refine(isAdult, 'You must be at least 18 years old'),

    passportSeries: z
        .string()
        .trim()
        .regex(/^\d{4}$/, 'The series must be 4 digits'),

    passportNumber: z
        .string()
        .trim()
        .regex(/^\d{6}$/, 'The series must be 6 digits'),
});

// Автоматически вывожу TypeScript-тип данных формы из схемы Zod
export type PrescoringFormData = z.infer<typeof prescoringSchema>;
