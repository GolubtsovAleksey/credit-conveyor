import type { SelectOption } from '@shared/ui';

export const TERM_OPTIONS: SelectOption[] = [
    { value: '6', label: '6 month' },
    { value: '12', label: '12 month' },
    { value: '18', label: '18 month' },
    { value: '24', label: '24 month' },
];

export const FIELD_MAX_LENGTH = {
    NAME: 30,
    EMAIL: 50,
    PASSPORT_SERIES: 4,
    PASSPORT_NUMBER: 6,
} as const;
