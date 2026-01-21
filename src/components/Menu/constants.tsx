import { PageType } from "../../pages/pageType.ts";
import {
    AdministrationIcon,
    ApplicationsIcon,
    DescriptionIcon,
    EquipmentRegistryIcon,
    ModerationIcon,
    PublishedRoomsIcon,
    RoomRegistryIcon,
    ScheduleIcon
} from "./icons.tsx";
import {MenuItem} from "./types.ts";

export const menuItems: MenuItem[] = [
    {
        id: 'published-rooms',
        title: 'Опубликованные аудитории',
        icon: <PublishedRoomsIcon />,
    },
    {
        id: 'room-registry',
        title: 'Реестр аудиторий',
        icon: <RoomRegistryIcon />,
        pageType: "AudienceRegistry"
    },
    {
        id: 'applications',
        title: 'Заявки',
        icon: <ApplicationsIcon />,
        pageType: 'BookingRequests'
    },
    {
        id: 'moderation',
        title: 'Модерация заявок',
        icon: <ModerationIcon/>,
        pageType: 'ApplicationsModeration'
    },
    {
        id: 'equipment-registry',
        title: 'Реестр оборудования',
        icon: <EquipmentRegistryIcon/>,
        pageType: 'EquipmentRegistry'
    },
    {
        id: 'schedule',
        title: 'Расписание',
        icon: <ScheduleIcon/>,
        pageType: "Schedule"
    },
    {
        id: 'administration',
        title: 'Администрирование',
        icon: <AdministrationIcon/>,
    },
    {
        id: 'equipment-types',
        title: 'Типы оборудования',
        isSubsection: true,
        parentId: 'administration',
        pageType: 'EquipmentType'
    },
    {
        id: 'equipment-models',
        title: 'Модели оборудования',
        isSubsection: true,
        parentId: 'administration',
        pageType: 'EquipmentModel'
    },
    {
        id: 'operators',
        title: 'Операторские',
        isSubsection: true,
        parentId: 'administration',
        pageType: 'AdministrationOperatorDepartment'
    },
    {
        id: 'institute-coordinator',
        title: 'Ответственный от институтов',
        isSubsection: true,
        parentId: 'administration',
        pageType: 'InstituteCoordinators'
    },
    {
        id: 'description',
        title: 'Описание',
        icon: <DescriptionIcon/>,
        pageType: 'Information'
    },
];

// Функция для поиска пункта меню по PageType
export const findMenuItemByPageType = (pageType: PageType): MenuItem | undefined => {
    return menuItems.find(item => item.pageType === pageType);
};

// Функция для получения всех основных разделов
export const getMainSections = (): MenuItem[] => {
    return menuItems.filter(item => !item.isSubsection);
};

// Функция для получения подразделов
export const getSubsections = (parentId: string): MenuItem[] => {
    return menuItems.filter(item => item.isSubsection && item.parentId === parentId);
};