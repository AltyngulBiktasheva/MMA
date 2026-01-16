import {SelectValue} from '../types/types.ts';

export const bookingStatus: SelectValue[] = [
    { value: 'New', label: 'Новая' },
    { value: 'SentForApprovalInEdms', label: 'На согласовании в СЭД' },
    { value: 'RejectedInEdms', label: 'Отклонено в СЭД' },
    { value: 'ApprovedInEdms', label: 'Согласовано в СЭД' },
    { value: 'SentForModeration', label: 'На модерации' },
    { value: 'RejectedByModerator', label: 'Отклонена' },
    { value: 'ApprovedByModerator', label: 'Подтверждена' },
    { value: 'EventFinished', label: 'Мероприятие завершено' },
    { value: 'Error', label: 'Ошибка' },
];

export const bookingScheduleStatus: SelectValue[] = [
    { value: 'NotSent', label: 'Не отправлено' },
    { value: 'Booked', label: 'Забронировано' },
    { value: 'BookingApproved', label: 'Бронь подтверждена' },
    { value: 'BookingCancelled', label: 'Бронь снята' },
    { value: 'BookingCancelError', label: 'Ошибка снятия брони' },
]

export const roomType: SelectValue[] = [
    { value: 'Unspecified', label: 'Не выбрано' },
    { value: 'Multimedia', label: 'Мультимедийная' },
    { value: 'Computer', label: 'Компьютерный класс' },
    { value: 'Special', label: 'Специализированная' },
    { value: 'Mixed', label: 'Смешанная' },
];
export const roomLayout: SelectValue[] = [
    { value: 'Unspecified', label: 'Не выбрано' },
    { value: 'Flat', label: 'Плоская' },
    { value: 'Amphitheater', label: 'Амфитеатр' },
];
export const roomNetType: SelectValue[] = [
    { value: 'Unspecified', label: 'Не выбрано' },
    { value: 'None', label: 'Отсутствует' },
    { value: 'Wired', label: 'Проводная' },
    { value: 'Wireless', label: 'Беспроводная' },
    { value: 'WiredAndWireless', label: 'Проводная и беспроводная' },
];
export const hasConditioning: SelectValue[] = [
    { value: 'Unspecified', label: 'Не выбрано' },
    { value: 'True', label: 'Есть кондиционер' },
    { value: 'False', label: 'Нет кондиционера' },
];
export const roomStatus: SelectValue[] = [
    { value: 'Unspecified', label: 'Не выбрано' },
    { value: 'Ready', label: 'Готова' },
    { value: 'PartiallyReady', label: 'Частично готова' },
    { value: 'Malfunction', label: 'Ничего не работает' },
];

export const equipmentStatus: SelectValue[] = [
    { value: 'Unspecified', label: 'Не выбрано' },
    { value: 'Ok', label: 'Исправно' },
    { value: 'Malfunction', label: 'Неисправно' },
    { value: 'Error', label: 'Сообщение об ошибке' },
];

export const bookingFrequency: SelectValue[] = [
    { value: 'Undefined', label: 'Не выбрано' },
    { value: 'Everyday', label: 'Ежедневно' },
    { value: 'Weekly', label: 'Еженедельно' },
];