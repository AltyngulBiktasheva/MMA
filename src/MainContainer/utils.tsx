import {PageType} from "../pages/pageType.ts";

export const menuData: {id: PageType | number; title: string; url: string}[] = [
    {
        id: 1,
        title: 'Опубликованные аудитории',
        url: '/',
    },
    {
        id: 'AudienceRegistry',
        title: 'Реестр аудиторий',
        url: '/audiencesRegistry',
    },
    {
        id: 'EquipmentRegistry',
        title: 'Реестр оборудования',
        url: '/equipmentRegistry',
    },
    {
        id: 'AdministrationOperatorDepartment',
        title: 'Операторские',
        url: '/administrationOperatorDepartment',
    },
    {
        id: 'EquipmentType',
        title: 'Типы оборудования',
        url: '/equipmentType',
    },
    {
        id: 'EquipmentModel',
        title: 'Модель оборудования',
        url: '/equipmentModel',
    },
    {
        id: "Schedule",
        title: 'Расписание',
        url: '/schedule'
    },
    {
        id: 'ResponsiblePersons',
        title: "Ответственные от институтов",
        url: '/responsiblePersons'
    },
    {
        id: 'ApplicationsModeration',
        title: 'Модерация заявок',
        url: '/applicationsModeration'
    },
    {
        id: 'BookingRequests',
        title: 'Заявки на бронирование',
        url: '/bookingRequest'
    },
    {
        id: 'Information',
        title: 'Описание',
        url: '/information'
    },
];