import {TableHeaderType} from "../../components/Table/TableHeader/TableHeader";
import {Search, Select} from 'urfu-ui-kit-react';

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
        children: <Search/>
    },
    {
        headerName: 'Краткое описание',
        sticky: false,
        className: 'short_description',
        children: <Search/>
    },
    {
        headerName: 'Операторская',
        sticky: false,
        className: 'width150',
        children: <Search/>
    },
    {
        headerName: 'Операторы',
        sticky: false,
        className: 'operator',
        children: <Search/>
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
        children: <Search/>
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
        children: <Search/>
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
        children: <Search/>
    },
    {
        headerName: 'Тип оборудования',
        sticky: false,
        className: '',
        children: <Search/>
    },
    {
        headerName: 'Параметры',
        sticky: false,
        className: '',
        children: <Search/>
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
        children: <Search/>
    },
    {
        headerName: 'Аудитории',
        sticky: false,
        className: 'width250',
        children: <Select options={[{label: 'First var', value: 1}]}/>
    },
    {
        headerName: 'Операторы',
        sticky: false,
        className: 'width250',
        children: <Search/>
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