import {TableHeaderType} from "../../components/Table/TableHeader/TableHeader";

export const AUDIENCE_REGISTRY_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: true,
        className: 'num',
    },
    {
        headerName: 'Аудитория',
        sticky: true,
        className: 'width250',
    },
    {
        headerName: 'Краткое описание',
        sticky: false,
        className: 'short_description',
    },
    {
        headerName: 'Тип',
        sticky: false,
        className: 'width150',
    },
    {
        headerName: 'Операторская',
        sticky: false,
        className: 'width150',
    },
    {
        headerName: 'Владелец',
        sticky: false,
        className: 'operator',
    },
    {
        headerName: 'Готовность',
        sticky: false,
        className: 'width150',
    },
]

export const EQUIPMENT_REGISTRY_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: true,
        className: 'num',
    },
    {
        headerName: 'Аудитория',
        sticky: true,
        className: 'equipmentAuditory',
    },
    {
        headerName: 'Тип оборудования',
        sticky: false,
        className: 'equipmentType',
    },
    {
        headerName: 'Модель оборудования',
        sticky: false,
        className: 'width150',
    },
    {
        headerName: 'Статус',
        sticky: false,
        className: 'width150',
    },
    {
        headerName: 'Параметры',
        sticky: false,
        className: 'width250',
    },
]

export const EQUIPMENT_TYPE_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: false,
        className: 'num',
    },
    {
        headerName: 'Наименование',
        sticky: false,
        className: 'fillContainer',
    },
]

export const EQUIPMENT_TYPE_FILTER_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: true,
        className: 'num',
    },
    {
        headerName: 'Название параметра',
        sticky: false,
        className: 'minWidth250',
    },
    {
        headerName: 'Обязательный',
        sticky: false,
        className: 'width100',
    },
    {
        headerName: '',
        sticky: false,
        className: 'cross',
    }
]

export const EQUIPMENT_MODEL_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: true,
        className: 'num',
    },
    {
        headerName: 'Наименование',
        sticky: false,
        className: '',
    },
    {
        headerName: 'Тип оборудования',
        sticky: false,
        className: '',
    },
    {
        headerName: 'Параметры',
        sticky: false,
        className: '',
    }
]

export const ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: true,
        className: 'num',
    },
    {
        headerName: 'ФИО',
        sticky: false,
        className: 'minWidth250',
    },
    {
        headerName: 'Электронная почта',
        sticky: false,
        className: 'width250',
    },
    {
        headerName: '',
        sticky: false,
        className: 'cross',
    }
];

export const ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: true,
        className: 'num',
    },
    {
        headerName: 'Операторская',
        sticky: true,
        className: 'minWidth250',
    },
    {
        headerName: 'Аудитории',
        sticky: false,
        className: 'width250',
    },
    {
        headerName: 'Операторы',
        sticky: false,
        className: 'width250',
    },
    {
        headerName: 'Электронная почта операторов',
        sticky: false,
        className: 'width300',
    },
    {
        headerName: 'Контакты',
        sticky: false,
        className: 'width150',
    },
];

export const SCHEDULE_HEADERS = [
    {
        headerName: '№',
        sticky: true,
        className: 'num',
    },
    {
        headerName: 'Время',
        sticky: false,
        className: 'width150',
    },
    {
        headerName: 'Занятость',
        sticky: false,
        className: 'minWidth250'
    },
    {
        headerName: 'Преподаватель',
        sticky: false,
        className: 'width200',
    },
    {
        headerName: 'Группа',
        sticky: false,
        className: 'width250',
    },
]

export const INSTITUTE_COORDINATORS_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: false,
        className: 'num',
    },
    {
        headerName: 'Институт/Подразделение',
        sticky: false,
        className: 'width300',
    },
    {
        headerName: 'Ответственные',
        sticky: false,
        className: 'minWidth250',
    },
]

export const INSTITUTE_COORDINATORS_CREATE_PAGE_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: true,
        className: 'num',
    },
    {
        headerName: 'ФИО Сотрудника',
        sticky: false,
        className: 'minWidth250',
    },
    {
        headerName: '',
        sticky: false,
        className: 'cross',
    }
];

export const APPLICATIONS_MODERATION_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: true,
        className: 'num',
    },
    {
        headerName: 'Наименование мероприятия',
        sticky: true,
        className: 'minWidth250',
    },
    {
        headerName: 'Аудитории',
        sticky: false,
        className: 'width250'
    },
    {
        headerName: 'Дата создания',
        sticky: false,
        className: 'width150'
    },
    {
        headerName: 'Статус заявки',
        sticky: false,
        className: 'width200'
    },
    {
        headerName: 'Время',
        sticky: false,
        className: 'width150'
    },
    {
        headerName: 'ID',
        sticky: false,
        className: 'num'
    },
    {
        headerName: 'Комментарий',
        sticky: false,
        className: 'width150',
    }
];

export const BOOKING_REQUESTS_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: true,
        className: 'num',
    },
    {
        headerName: 'Наименование мероприятия',
        sticky: true,
        className: 'minWidth250',
    },
    {
        headerName: 'Аудитории',
        sticky: false,
        className: 'width250',
    },
    {
        headerName: 'Дата создания',
        sticky: false,
        className: 'width150',
    },
    {
        headerName: 'Время',
        sticky: false,
        className: 'width150',
    },
    {
        headerName: 'ID',
        sticky: false,
        className: 'id',
    },
    {
        headerName: 'Статус',
        sticky: false,
        className: 'width200',
    },
    {
        headerName: 'Комментарий',
        sticky: false,
        className: 'width200',
    }
];

export const BOOKING_REQUEST_CREATE_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: true,
        className: 'num',
    },
    {
        headerName: 'Аудитория',
        sticky: true,
        className: 'width150',
    },
    {
        headerName: 'Дата и время',
        sticky: false,
        className: 'width120',
    },
    {
        headerName: 'Тип',
        sticky: false,
        className: 'width120',
    },
    {
        headerName: 'Мест',
        sticky: false,
        className: 'width100',
    },
    {
        headerName: 'Мест с ПК',
        sticky: false,
        className: 'width100',
    },
    {
        headerName: 'Операторская',
        sticky: false,
        className: 'width150',
    },
    {
        headerName: 'Готовность',
        sticky: false,
        className: 'width120',
    },
    {
        headerName: '',
        sticky: false,
        className: 'cross',
    },
];

export const BOOKING_REQUEST_CREATE_MODAL_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: false,
        className: 'num',
    },
    {
        headerName: 'Аудитория',
        sticky: false,
        className: 'minWidth250',
    },
    {
        headerName: 'Фото',
        sticky: false,
        className: 'width150',
    },
    {
        headerName: 'Операторская',
        sticky: false,
        className: 'width250',
    }
];
