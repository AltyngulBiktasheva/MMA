import {EquipmentStatus, RoomLayoutModel, RoomNetTypeModel, RoomStatusModel, RoomTypeModel} from "../types/apiTypes.ts";

export const convertType = (title: RoomTypeModel) => {
    switch (title) {
        case 'Unspecified':
            return 'Не выбрано';
        case 'Multimedia':
            return 'Мультимедийная';
        case 'Computer':
            return 'Компьютерный класс';
        case 'Special':
            return 'Специализированная';
        case 'Mixed':
            return 'Смешанная';
    }
}

export const convertLayout = (layout: RoomLayoutModel)=> {
    switch (layout) {
        case 'Unspecified':
            return 'Не выбрано';
        case 'Flat':
            return 'Плоская';
        case 'Amphitheater':
            return 'Амфитеатр';
    }
};

export const convertNetType = (type: RoomNetTypeModel) => {
    switch (type) {
        case 'Unspecified': return 'Не выбрано';
        case 'None': return 'Отсутствует';
        case 'Wired': return 'Проводная';
        case 'Wireless': return 'Беспроводная';
        case 'WiredAndWireless': return 'Проводная и беспроводная';
    }
}

export const convertStatus = (title: RoomStatusModel) => {
    switch (title) {
        case 'Unspecified':
            return 'Не выбрано';
        case 'Ready':
            return 'Готова';
        case 'PartiallyReady':
            return 'Частично готова';
        case 'Malfunction':
            return 'Ничего не работает';
    }
}

export const convertEquipmentStatus = (status: EquipmentStatus) => {
    switch (status) {
        case 'Unspecified': return 'Не выбрано';
        case "Ok": return 'Исправно';
        case "Malfunction": return 'Неисправно';
        default: return '';
    }
}