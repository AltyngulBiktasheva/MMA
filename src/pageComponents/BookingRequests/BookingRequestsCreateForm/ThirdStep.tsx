import {FC, useState} from "react";
import {Button, Modal, InputText, Calendar, Select, InputNumber} from 'urfu-ui-kit-react';
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {Table} from "../../../components/Table/Table.tsx";
import {TableHeader, TableHeaderType} from "../../../components/Table/TableHeader/TableHeader.tsx";
import {TableRow} from "../../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn.tsx";
import {Form} from "../../../components/Form/Form.tsx";
import {FormFieldsGroup} from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";

const selectOptions = [
    {
        label: 'Первый вариант',
        value: 1
    },
    {
        label: 'Второй вариант',
        value: 2
    },
    {
        label: 'Третий вариант',
        value: 3
    },
    {
        label: 'Четвертый вариант',
        value: 4
    },
    {
        label: 'Пятый вариант',
        value: 5
    }
];

const TABLE_HEADERS: TableHeaderType[] = [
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

const headers = TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
));

const MODAL_TABLE_HEADERS: TableHeaderType[] = [
    {
        headerName: '№',
        sticky: true,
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
]

const modalHeaders = MODAL_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
));

type Audience = {
    name: string;
    date: string;
    type: string;
    capacity: number;
    capacityPC: number;
    operatorRoom: string;
    readiness: string;
}

export const ThirdStep: FC = () => {
    const [audiences, setAudiences] = useState<Audience[]>([]);

    const [modalShown, setModalShown] = useState(false);

    const handleShowModal = () => {
        setModalShown(true);
    }

    const handleHideModal = () => {
        setModalShown(false);
    }

    const handleDeleteAudinece = (name: string) => {
        setAudiences((prevState) => prevState.filter((audience) => audience.name !== name));
    };

    return (
        <>
            <FormField fieldName={''}>
                <Button variant={'outline'} onClick={handleShowModal}>Добавить аудиторию</Button>
            </FormField>

            <Table headers={headers}>
                {audiences.length !== 0
                    && audiences.map((audience, index) => (
                        <TableRow>
                            <TableColumn content={index + 1} className={'num'} sticky/>
                            <TableColumn content={audience.name} className={'width150'} sticky/>
                            <TableColumn content={audience.date} className={'width120'} sticky/>
                            <TableColumn content={audience.type} className={'width120'} sticky/>
                            <TableColumn content={audience.capacity} className={'width100'} sticky/>
                            <TableColumn content={audience.capacityPC} className={'width100'} sticky/>
                            <TableColumn content={audience.operatorRoom} className={'width150'} sticky/>
                            <TableColumn content={audience.readiness} className={'width120'} sticky/>
                            <TableColumn className={'cross'} onClick={() => handleDeleteAudinece(audience.name)} sticky>
                                <i className="u-icon icon-cross clr-red-60"></i>
                            </TableColumn>
                        </TableRow>
                    ))
                }
            </Table>

            <Modal active={modalShown} maxWidth={'fit-content'} onCancel={handleHideModal}>
                <Form formHeader={'Добавление аудитории'} ignoreContainerPadding>
                    <FormFieldsGroup>
                        <FormField fieldName={'Дата мероприятия (обязательно)'} className={'width250'}>
                            <Calendar placeholder={'Выберите дату мероприятия'}/>
                        </FormField>
                        <FormField fieldName={'Начало (обязательно)'} className={'width250'}>
                            <InputText placeholder={'Время начала мероприятия'}/>
                        </FormField>
                        <FormField fieldName={'Окончание (обязательно)'} className={'width250'}>
                            <InputText placeholder={'Время окончания мероприятия'}/>
                        </FormField>
                    </FormFieldsGroup>

                    <FormFieldsGroup>
                        <FormField fieldName={'Повторение мероприятия'} className={'width250'}>
                            <Select placeholder={'Выберите дату мероприятия'} options={selectOptions}/>
                        </FormField>
                        <FormField fieldName={'Минимальная вместимость аудитории'}  className={'width250'}>
                            <InputNumber placeholder={'Введите количество мест'}/>
                        </FormField>
                        <FormField fieldName={'Минимальная вместимость аудитории с ПК'}  className={'width250'}>
                            <InputNumber placeholder={'Введите количество мест с ПК'}/>
                        </FormField>
                    </FormFieldsGroup>

                    <FormFieldsGroup>
                        <FormField fieldName={'Тип аудитории'}>
                            <Select placeholder={'Выберите тип аудитории'} options={selectOptions} className={'width250'}/>
                        </FormField>
                        <FormField fieldName={'Сеть'}>
                            <Select placeholder={'Выберите тип сети в аудитории'} options={selectOptions} className={'width250'}/>
                        </FormField>
                        <FormField fieldName={'Степень готовности'}>
                            <Select placeholder={'Выберите степень готовности'} options={selectOptions} className={'width250'}/>
                        </FormField>
                    </FormFieldsGroup>

                    <Table headers={modalHeaders}>
                        {null}
                    </Table>
                </Form>
            </Modal>
        </>
    )
}