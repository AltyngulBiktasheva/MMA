import { FC, ReactNode } from "react";
import { useLocation } from 'react-router-dom';
import './PageContainer.css';
import { AppRoutes } from '../../constants/routes/enums';

const PathToPageHeader: Record<string, string> = {
    [AppRoutes.HOME]: 'Реестр аудиторий',
    [AppRoutes.AUDIENCE_REGISTRY]: 'Реестр аудиторий',
    [AppRoutes.AUDIENCE_REGISTRY_CREATE]: 'Создание аудитории',
    [AppRoutes.AUDIENCE_REGISTRY_EDIT]: 'Редактирование аудитории',

    [AppRoutes.EQUIPMENT_REGISTRY]: 'Реестр оборудования',
    [AppRoutes.EQUIPMENT_REGISTRY_CREATE]: 'Создание оборудования',
    [AppRoutes.EQUIPMENT_REGISTRY_EDIT]: 'Редактирование оборудования',

    [AppRoutes.OPERATOR_DEPARTMENTS]: 'Операторские',
    [AppRoutes.OPERATOR_DEPARTMENTS_CREATE]: 'Создание операторской',
    [AppRoutes.OPERATOR_DEPARTMENTS_EDIT]: 'Редактирование операторской',

    [AppRoutes.EQUIPMENT_TYPES]: 'Типы оборудования',
    [AppRoutes.EQUIPMENT_TYPES_CREATE]: 'Добавление типа оборудования',
    [AppRoutes.EQUIPMENT_TYPES_EDIT]: 'Редактирование типа оборудования',

    [AppRoutes.EQUIPMENT_MODELS]: 'Модели оборудования',
    [AppRoutes.EQUIPMENT_MODELS_CREATE]: 'Добавление модели оборудования',
    [AppRoutes.EQUIPMENT_MODELS_EDIT]: 'Редактирование модели оборудования',

    [AppRoutes.SCHEDULE]: 'Расписание',

    [AppRoutes.INSTITUTE_COORDINATORS]: 'Ответственные от институтов',
    [AppRoutes.INSTITUTE_COORDINATORS_CREATE]: 'Добавление ответственных за институт',
    [AppRoutes.INSTITUTE_COORDINATORS_EDIT]: 'Редактирование ответственных за институт',

    [AppRoutes.APPLICATIONS_MODERATION]: 'Модерация заявок на бронирование',

    [AppRoutes.BOOKING_REQUESTS]: 'Заявки на бронирование',
    [AppRoutes.BOOKING_REQUESTS_CREATE]: 'Создание заявки на бронирование',
    [AppRoutes.BOOKING_REQUESTS_EDIT]: 'Редактирование заявки на бронирование',

    [AppRoutes.INFORMATION]: 'Описание',
};

const getBasePath = (pathname: string): string => {
    if (pathname.includes('/edit/')) {
        const parts = pathname.split('/');
        return parts.slice(0, -1).join('/');
    }
    return pathname;
};

const getPageHeader = (pathname: string): string => {
    const basePath = getBasePath(pathname);

    if (PathToPageHeader[basePath]) {
        return PathToPageHeader[basePath];
    }

    for (const [route, header] of Object.entries(PathToPageHeader)) {
        if (pathname.startsWith(route) && route !== '/') {
            return header;
        }
    }

    return 'Реестр аудиторий';
};

interface PageContainerProps {
    children: ReactNode;
}

export const PageContainer: FC<PageContainerProps> = ({ children }) => {
    const location = useLocation();
    const pageHeader = getPageHeader(location.pathname);

    return (
        <div className={'pageContainerWrap'}>
            <h2 className={'clr-blue-main'}>{pageHeader}</h2>
            {children}
        </div>
    );
};