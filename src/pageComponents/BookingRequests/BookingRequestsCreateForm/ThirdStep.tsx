import {FC, useState} from "react";
import {Button, Modal, InputText, Calendar, Select, InputNumber} from 'urfu-ui-kit-react';
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {Table} from "../../../components/Table/Table.tsx";
import {TableHeader, TableHeaderType} from "../../../components/Table/TableHeader/TableHeader.tsx";
import {TableRow} from "../../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn.tsx";
import {Form} from "../../../components/Form/Form.tsx";
import {FormFieldsGroup} from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";
import {SelectValue} from '../../../types/types.ts';
import {bookingFrequency, roomNetType, roomStatus, roomType} from '../../../constants/enums.ts';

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

    const [currentDate, setCurrentDate] = useState<any>(null);
    const [currentBeginTime, setCurrentBeginTime] = useState<string | null>(null);
    const [currentEndTime, setCurrentEndTime] = useState<string | null>(null);
    const [currentBookingFrequencyOption, setCurrentBookingFrequencyOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });
    const [currentSeats, setCurrentSeats] = useState<number | string | null>(null);
    const [currentComputerSeats, setCurrentComputerSeats] = useState<number | string | null>(null);
    const [currentRoomTypeOption, setCurrentRoomTypeOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });
    const [currentRoomNetTypeOption, setCurrentRoomNetTypeOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });
    const [currentStatusOption, setCurrentStatusOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' });

    const handleShowModal = () => {
        setModalShown(true);
    }

    const handleHideModal = () => {
        setModalShown(false);
    }

    const handleDeleteAudinece = (name: string) => {
        setAudiences((prevState) => prevState.filter((audience) => audience.name !== name));
    };

    const handleDateChange = (date: any) => {
        setCurrentDate(date);
    };
    const handleBeginTimeChange = (item: string) => {
        setCurrentBeginTime(item);
    }
    const handleEndTimeChange = (item: string) => {
        setCurrentEndTime(item);
    }
    const handleBookingFrequencyChange = (item: SelectValue) => {
        setCurrentBookingFrequencyOption(item);
    }
    const handleSeatsChange = (item: number | string | null) => {
        setCurrentSeats(item);
    }
    const handleComputerSeatsChange = (item: number | string | null) => {
        setCurrentComputerSeats(item);
    }
    const handleRoomTypeChange = (item: SelectValue) => {
        setCurrentRoomTypeOption(item);
    }
    const handleRoomNetTypeChange = (item: SelectValue) => {
        setCurrentRoomNetTypeOption(item);
    }
    const handleStatusChange = (item: SelectValue) => {
        setCurrentStatusOption(item);
    }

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
                            <Calendar placeholder={'Выберите дату мероприятия'} onChange={handleDateChange} selected={currentDate}/>
                        </FormField>
                        <FormField fieldName={'Начало (обязательно)'} className={'width250'}>
                            <InputText id={'beginTime'} placeholder={'Время начала мероприятия'} value={currentBeginTime} onChange={(v: any) => handleBeginTimeChange(v.target.value)}/>
                        </FormField>
                        <FormField fieldName={'Окончание (обязательно)'} className={'width250'}>
                            <InputText id={'endTime'} placeholder={'Время окончания мероприятия'} value={currentEndTime} onChange={(v: any) => handleEndTimeChange(v.target.value)}/>
                        </FormField>
                    </FormFieldsGroup>

                    <FormFieldsGroup>
                        <FormField fieldName={'Повторение мероприятия'} className={'width250'}>
                            <Select placeholder={'Выберите дату мероприятия'} options={bookingFrequency} value={currentBookingFrequencyOption} onChange={handleBookingFrequencyChange}/>
                        </FormField>
                        <FormField fieldName={'Минимальная вместимость аудитории'}  className={'width250'}>
                            <InputNumber id={'seats'} placeholder={'Введите количество мест'} onChange={(e: any) => handleSeatsChange(e.target.value)}/>
                        </FormField>
                        <FormField fieldName={'Минимальная вместимость аудитории с ПК'}  className={'width250'}>
                            <InputNumber id={'computerSeats'} placeholder={'Введите количество мест с ПК'} onChange={(e: any) => handleComputerSeatsChange(e.target.value)}/>
                        </FormField>
                    </FormFieldsGroup>

                    <FormFieldsGroup>
                        <FormField fieldName={'Тип аудитории'}>
                            <Select placeholder={'Выберите тип аудитории'} options={roomType} value={currentRoomTypeOption} onChange={handleRoomTypeChange} className={'width250'}/>
                        </FormField>
                        <FormField fieldName={'Сеть'}>
                            <Select placeholder={'Выберите тип сети в аудитории'} options={roomNetType} value={currentRoomNetTypeOption} onChange={handleRoomNetTypeChange} className={'width250'}/>
                        </FormField>
                        <FormField fieldName={'Степень готовности'}>
                            <Select placeholder={'Выберите степень готовности'} options={roomStatus} value={currentStatusOption} onChange={handleStatusChange} className={'width250'}/>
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