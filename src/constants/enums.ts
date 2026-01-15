import {SelectValue} from '../types/types.ts';

export const roomType: SelectValue[] = [
    { value: 0, label: 'Не выбрано' },
    { value: 1, label: 'Мультимедийная' },
    { value: 2, label: 'Компьютерный класс' },
    { value: 3, label: 'Специализированная' },
    { value: 4, label: 'Смешанная' },
];
export const roomLayout: SelectValue[] = [
    { value: 0, label: 'Не выбрано' },
    { value: 1, label: 'Плоская' },
    { value: 2, label: 'Амфитеатр' },
];
export const roomNetType: SelectValue[] = [
    { value: 0, label: 'Не выбрано' },
    { value: 1, label: 'Проводная' },
    { value: 2, label: 'Беспроводная' },
    { value: 3, label: 'Проводная и беспроводная' },
];
export const hasConditioning: SelectValue[] = [
    { value: 0, label: 'Не выбрано' },
    { value: 1, label: 'Есть кондиционер' },
    { value: 2, label: 'Нет кондиционера' },
];
export const roomStatus: SelectValue[] = [
    { value: 0, label: 'Не выбрано' },
    { value: 1, label: 'Готова' },
    { value: 2, label: 'Частично готова' },
    { value: 3, label: 'Ничего не работает' },
];

export const equipmentStatus: SelectValue[] = [
    { value: 0, label: 'Не выбрано' },
    { value: 1, label: 'Исправно' },
    { value: 2, label: 'Неисправно' },
    { value: 3, label: 'Сообщение об ошибке' },
];

export const bookingFrequency: SelectValue[] = [
    { value: 0, label: 'Не выбрано' },
    { value: 1, label: 'Ежедневно' },
    { value: 2, label: 'Еженедельно' },
];