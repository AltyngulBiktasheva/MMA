export enum AppRoutes {
    // Главная страница
    HOME = '/',

    // Реестр аудиторий
    AUDIENCE_REGISTRY = '/audience-registry',
    AUDIENCE_REGISTRY_CREATE = '/audience-registry/create',
    AUDIENCE_REGISTRY_EDIT = '/audience-registry/edit/:id',

    // Реестр оборудования
    EQUIPMENT_REGISTRY = '/equipment-registry',
    EQUIPMENT_REGISTRY_CREATE = '/equipment-registry/create',
    EQUIPMENT_REGISTRY_EDIT = '/equipment-registry/edit/:id',

    // Операторские
    OPERATOR_DEPARTMENTS = '/administration-operator-department',
    OPERATOR_DEPARTMENTS_CREATE = '/administration-operator-department/create',
    OPERATOR_DEPARTMENTS_EDIT = '/administration-operator-department/edit/:id',

    // Типы оборудования
    EQUIPMENT_TYPES = '/equipment-type',
    EQUIPMENT_TYPES_CREATE = '/equipment-type/create',
    EQUIPMENT_TYPES_EDIT = '/equipment-type/edit/:id',

    // Модели оборудования
    EQUIPMENT_MODELS = '/equipment-model',
    EQUIPMENT_MODELS_CREATE = '/equipment-model/create',
    EQUIPMENT_MODELS_EDIT = '/equipment-model/edit/:id',

    // Расписание
    SCHEDULE = '/schedule',

    // Ответственные от институтов
    INSTITUTE_COORDINATORS = '/institute-coordinators',
    INSTITUTE_COORDINATORS_CREATE = '/institute-coordinators/create',
    INSTITUTE_COORDINATORS_EDIT = '/institute-coordinators/edit/:id',

    // Модерация заявок
    APPLICATIONS_MODERATION = '/applications-moderation',

    // Заявки на бронирование
    BOOKING_REQUESTS = '/booking-requests',
    BOOKING_REQUESTS_CREATE = '/booking-requests/create',
    BOOKING_REQUESTS_EDIT = '/booking-requests/edit/:id',

    // Описание
    INFORMATION = '/information',
}

export type UpdatePages =
    | AppRoutes.EQUIPMENT_TYPES_EDIT
    | AppRoutes.EQUIPMENT_MODELS_EDIT
    | AppRoutes.EQUIPMENT_REGISTRY_EDIT
    | AppRoutes.AUDIENCE_REGISTRY_EDIT
    | AppRoutes.BOOKING_REQUESTS_EDIT
    | AppRoutes.INSTITUTE_COORDINATORS_EDIT
    | AppRoutes.OPERATOR_DEPARTMENTS_EDIT;

// Тип для страниц создания
export type CreatePages =
    | AppRoutes.EQUIPMENT_TYPES_CREATE
    | AppRoutes.EQUIPMENT_MODELS_CREATE
    | AppRoutes.EQUIPMENT_REGISTRY_CREATE
    | AppRoutes.AUDIENCE_REGISTRY_CREATE
    | AppRoutes.BOOKING_REQUESTS_CREATE
    | AppRoutes.INSTITUTE_COORDINATORS_CREATE
    | AppRoutes.OPERATOR_DEPARTMENTS_CREATE;

// Тип для табличных страниц
export type TablePages =
    | AppRoutes.EQUIPMENT_TYPES
    | AppRoutes.EQUIPMENT_MODELS
    | AppRoutes.EQUIPMENT_REGISTRY
    | AppRoutes.AUDIENCE_REGISTRY
    | AppRoutes.BOOKING_REQUESTS
    | AppRoutes.INSTITUTE_COORDINATORS
    | AppRoutes.OPERATOR_DEPARTMENTS;

/**
 * Функция для генерации пути с параметрами
 */
export const generatePath = (route: AppRoutes, params?: Record<string, string | number>): string => {
    if (!params) return route;

    switch (route) {
        case AppRoutes.AUDIENCE_REGISTRY_EDIT:
            if (!params.id) throw new Error('Параметр "id" обязателен для редактирования аудитории');
            return `/audience-registry/edit/${params.id}`;

        case AppRoutes.EQUIPMENT_REGISTRY_EDIT:
            if (!params.id) throw new Error('Параметр "id" обязателен для редактирования оборудования');
            return `/equipment-registry/edit/${params.id}`;

        case AppRoutes.OPERATOR_DEPARTMENTS_EDIT:
            if (!params.id) throw new Error('Параметр "id" обязателен для редактирования операторской');
            return `/administration-operator-department/edit/${params.id}`;

        case AppRoutes.EQUIPMENT_TYPES_EDIT:
            if (!params.id) throw new Error('Параметр "id" обязателен для редактирования типа оборудования');
            return `/equipment-type/edit/${params.id}`;

        case AppRoutes.EQUIPMENT_MODELS_EDIT:
            if (!params.id) throw new Error('Параметр "id" обязателен для редактирования модели оборудования');
            return `/equipment-model/edit/${params.id}`;

        case AppRoutes.INSTITUTE_COORDINATORS_EDIT:
            if (!params.id) throw new Error('Параметр "id" обязателен для редактирования координатора института');
            return `/institute-coordinators/edit/${params.id}`;

        case AppRoutes.BOOKING_REQUESTS_EDIT:
            if (!params.id) throw new Error('Параметр "id" обязателен для редактирования заявки');
            return `/booking-requests/edit/${params.id}`;

        default:
            // Для маршрутов без параметров просто возвращаем route
            return route;
    }
};

/**
 * Получить путь для страницы редактирования
 */
export const getEditPagePath = (id: number | string, route: UpdatePages): string => {
    return generatePath(route, { id });
};
