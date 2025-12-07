import {TableHeaderType} from "../../components/Table/TableHeader/TableHeader";
import {SearchInput} from "../../components/ActionComponents/SearchInput/SearchInput";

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
        children: <SearchInput id={'1'}/>
    },
    {
        headerName: 'Краткое описание',
        sticky: false,
        className: 'short_description',
        children: <SearchInput id={'2'}/>
    },
    {
        headerName: 'Операторская',
        sticky: false,
        className: 'width150',
        children: <SearchInput id={'3'}/>
    },
    {
        headerName: 'Операторы',
        sticky: false,
        className: 'operator',
        children: <SearchInput id={'4'}/>
    }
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
        children: <SearchInput id={'1'}/>,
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
        children: <SearchInput id={'1'}/>,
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
        children: <SearchInput id={'equipment-name'}/>
    },
    {
        headerName: 'Тип оборудования',
        sticky: false,
        className: '',
        children: <SearchInput id={'equipment-type'}/>
    },
    {
        headerName: 'Параметры',
        sticky: false,
        className: '',
        children: <SearchInput id={'equipment-params'}/>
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
        className: 'width100',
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
        headerName: 'Контакты',
        sticky: false,
        className: 'width150',
    },
];