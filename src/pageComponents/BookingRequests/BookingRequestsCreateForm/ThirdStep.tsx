import { FC, useEffect, useState } from "react";
import { Button, Modal, InputText, Calendar, Select, InputNumber } from 'urfu-ui-kit-react';
import { FormField } from "../../../components/Form/FormField/FormField.tsx";
import { Table } from "../../../components/Table/Table.tsx";
import { TableHeader } from "../../../components/Table/TableHeader/TableHeader.tsx";
import { TableRow } from "../../../components/Table/TableRow/TableRow.tsx";
import { TableColumn } from "../../../components/Table/TableColumn/TableColumn.tsx";
import { Form } from "../../../components/Form/Form.tsx";
import { FormFieldsGroup } from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";
import {Nullable, SelectValue} from '../../../types/types.ts';
import { bookingFrequency, roomNetType, roomStatus, roomType } from '../../../constants/enums.ts';
import { useBookingRequestForm } from "../../../contexts/BookingRequestsFormContext.tsx";
import {useBookingRequests, useRooms} from '../../../store/hooks.ts';
import { FreeRoomInfo, BookingTimeModel } from '../../../types/apiTypes.ts';
import {
    BOOKING_REQUEST_CREATE_MODAL_TABLE_HEADERS,
    BOOKING_REQUEST_CREATE_TABLE_HEADERS
} from '../../../constants/tableHeaders/tableHeaders.ts';
import './BookingRequestsCreateForm.css';

const headers = BOOKING_REQUEST_CREATE_TABLE_HEADERS.map((header) => (
    <TableHeader key={header.headerName} {...header} />
));

const modalHeaders = BOOKING_REQUEST_CREATE_MODAL_TABLE_HEADERS.map((header) => (
    <TableHeader key={header.headerName} {...header} />
));

export const ThirdStep: FC = () => {
    const { thirdStep, addRoomToSchedule, removeRoomFromSchedule, submitError, setRooms } = useBookingRequestForm();
    const { availableRooms, fetchAvailableRooms } = useBookingRequests();

    const { roomsList, fetchRooms } = useRooms();

    useEffect(() => {
        if (!roomsList.data) {
            return;
        } else {
            setRooms(roomsList.data);
        }

        console.log('ROOMSLIST: ', roomsList);
    }, [roomsList]);

    useEffect(() => {
        fetchRooms({
            page: 1,
            pageSize: 100,
            filter: null
        });
    }, []);

    const [modalShown, setModalShown] = useState(false);
    const [freeRooms, setFreeRooms] = useState<FreeRoomInfo[]>([]);

    const [currentDate, setCurrentDate] = useState<Nullable<Date>>(null);
    const [currentBeginTime, setCurrentBeginTime] = useState<string>('');
    const [currentEndTime, setCurrentEndTime] = useState<string>('');
    const [currentBookingFrequencyOption, setCurrentBookingFrequencyOption] = useState<SelectValue>({ value: 'Undefined', label: 'Не выбрано' });
    const [currentSeats, setCurrentSeats] = useState<Nullable<number>>(null);
    const [currentComputerSeats, setCurrentComputerSeats] = useState<Nullable<number>>(null);
    const [currentRoomTypeOption, setCurrentRoomTypeOption] = useState<SelectValue>({ value: 'Unspecified', label: 'Не выбрано' });
    const [currentRoomNetTypeOption, setCurrentRoomNetTypeOption] = useState<SelectValue>({ value: 'Unspecified', label: 'Не выбрано' });
    const [currentStatusOption, setCurrentStatusOption] = useState<SelectValue>({ value: 'Unspecified', label: 'Не выбрано' });

    const handleShowModal = () => {
        setModalShown(true);
    };

    const handleHideModal = () => {
        setModalShown(false);
        // Сброс полей модального окна
        resetModalFields();
    };

    const resetModalFields = () => {
        setCurrentDate(null);
        setCurrentBeginTime('');
        setCurrentEndTime('');
        setCurrentBookingFrequencyOption({ value: 'Undefined', label: 'Не выбрано' });
        setCurrentSeats(null);
        setCurrentComputerSeats(null);
        setCurrentRoomTypeOption({ value: 'Unspecified', label: 'Не выбрано' });
        setCurrentRoomNetTypeOption({ value: 'Unspecified', label: 'Не выбрано' });
        setCurrentStatusOption({ value: 'Unspecified', label: 'Не выбрано' });
        setFreeRooms([]);
    };

    const handleDeleteRoom = (roomId: number) => {
        removeRoomFromSchedule(roomId);
    };

    const handleAddSelectedRoom = (room: FreeRoomInfo) => {
        if (!currentDate || !currentBeginTime || !currentEndTime) {
            alert('Заполните дату и время мероприятия');
            return;
        }

        const bookingTime: BookingTimeModel = {
            roomId: room.id,
            date: currentDate.toISOString().split('T')[0],
            timeFrom: currentBeginTime,
            timeTo: currentEndTime,
            frequency: currentBookingFrequencyOption.value as 'Undefined' | 'Everyday' | 'Weekly',
            bookingFinishDate: null // Пока оставляем null, можно добавить логику
        };

        addRoomToSchedule(bookingTime, room.title);
        handleHideModal();
    };

    const validateTime = (timeStr: string): boolean => {
        const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
        if (!timeRegex.test(timeStr)) return false;

        const [hours, minutes] = timeStr.split(':').map(Number);
        return hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59;
    };

    // Загрузка доступных аудиторий
    useEffect(() => {
        if (!currentDate || !currentBeginTime || !currentEndTime) return;

        if (!validateTime(currentBeginTime) || !validateTime(currentEndTime)) return;

        fetchAvailableRooms({
            date: currentDate.toISOString().split('T')[0],
            beginTime: currentBeginTime,
            endTime: currentEndTime
        })
    }, [currentDate, currentBeginTime, currentEndTime]);

    useEffect(() => {
        if (!availableRooms.data) {
            setFreeRooms([]);
        } else {
            setFreeRooms(availableRooms.data);
        }
    }, [availableRooms]);

    return (
        <>
            {submitError && (
                <div className="u-alert u-alert-danger" style={{ marginBottom: '16px' }}>
                    {submitError}
                </div>
            )}

            <FormField fieldName={''}>
                <Button variant={'outline'} onClick={handleShowModal}>
                    Добавить аудиторию
                </Button>
            </FormField>

            <Table headers={headers}>
                {thirdStep.bookingSchedule.map((room, index) => (
                    <TableRow key={room.roomId}>
                        <TableColumn content={index + 1} className={'num'} sticky />
                        <TableColumn content={`Аудитория ${room.roomId}`} className={'width150'} sticky />
                        <TableColumn
                            content={`${room.date} ${room.timeFrom}-${room.timeTo}`}
                            className={'width120'}
                        />
                        <TableColumn content={room.frequency === 'Everyday' ? 'Ежедневно' : room.frequency === 'Weekly' ? 'Еженедельно' : 'Однократно'} className={'width120'} />
                        <TableColumn content={'-'} className={'width100'} /> {/* Места - можно добавить данные */}
                        <TableColumn content={'-'} className={'width100'} /> {/* Места с ПК */}
                        <TableColumn content={'-'} className={'width150'} /> {/* Операторская */}
                        <TableColumn content={'-'} className={'width120'} /> {/* Готовность */}
                        <TableColumn className={'cross'} onClick={() => handleDeleteRoom(room.roomId)}>
                            <i className="u-icon icon-cross clr-red-60"></i>
                        </TableColumn>
                    </TableRow>
                ))}
            </Table>

            <Modal
                active={modalShown}
                maxWidth={'fit-content'}
                height={'fit-content'}
                maxHeight={'750px'}
                onCancel={handleHideModal}
                notCloseClickOnBack
            >
                <Form formHeader={'Добавление аудитории'} ignoreContainerPadding setCurrentPage={() => {}}>
                    <FormFieldsGroup>
                        <FormField fieldName={'Дата мероприятия (обязательно)'} className={'width250'}>
                            <Calendar
                                placeholder={'Выберите дату мероприятия'}
                                onChange={(date: any) => setCurrentDate(date)}
                                selected={currentDate}
                            />
                        </FormField>
                        <FormField fieldName={'Начало (обязательно)'} className={'width250'}>
                            <InputText
                                id={'beginTime'}
                                placeholder={'Время начала мероприятия (HH:mm)'}
                                value={currentBeginTime}
                                onChange={(e: any) => setCurrentBeginTime(e.target.value)}
                            />
                        </FormField>
                        <FormField fieldName={'Окончание (обязательно)'} className={'width250'}>
                            <InputText
                                id={'endTime'}
                                placeholder={'Время окончания мероприятия (HH:mm)'}
                                value={currentEndTime}
                                onChange={(e: any) => setCurrentEndTime(e.target.value)}
                            />
                        </FormField>
                    </FormFieldsGroup>

                    <FormFieldsGroup>
                        <FormField fieldName={'Повторение мероприятия'} className={'width250'}>
                            <Select
                                placeholder={'Выберите повторение'}
                                options={bookingFrequency}
                                value={currentBookingFrequencyOption}
                                onChange={(value: SelectValue) => setCurrentBookingFrequencyOption(value)}
                            />
                        </FormField>
                        <FormField fieldName={'Минимальная вместимость аудитории'} className={'width250'}>
                            <InputNumber
                                id={'seats'}
                                placeholder={'Введите количество мест'}
                                value={currentSeats || ''}
                                onChange={(value: any) => setCurrentSeats(value.target.value)}
                            />
                        </FormField>
                        <FormField fieldName={'Минимальная вместимость аудитории с ПК'} className={'width250'}>
                            <InputNumber
                                id={'computerSeats'}
                                placeholder={'Введите количество мест с ПК'}
                                value={currentComputerSeats || ''}
                                onChange={(value: any) => setCurrentComputerSeats(value.target.value)}
                            />
                        </FormField>
                    </FormFieldsGroup>

                    <FormFieldsGroup>
                        <FormField fieldName={'Тип аудитории'}>
                            <Select
                                placeholder={'Выберите тип аудитории'}
                                options={roomType}
                                value={currentRoomTypeOption}
                                onChange={(value: SelectValue) => setCurrentRoomTypeOption(value)}
                                className={'width250'}
                            />
                        </FormField>
                        <FormField fieldName={'Сеть'}>
                            <Select
                                placeholder={'Выберите тип сети в аудитории'}
                                options={roomNetType}
                                value={currentRoomNetTypeOption}
                                onChange={(value: SelectValue) => setCurrentRoomNetTypeOption(value)}
                                className={'width250'}
                            />
                        </FormField>
                        <FormField fieldName={'Степень готовности'}>
                            <Select
                                placeholder={'Выберите степень готовности'}
                                options={roomStatus}
                                value={currentStatusOption}
                                onChange={(value: SelectValue) => setCurrentStatusOption(value)}
                                className={'width250'}
                            />
                        </FormField>
                    </FormFieldsGroup>

                    {freeRooms.length > 0 && (
                        <Table headers={modalHeaders} className={'tableInModal'}>
                            {freeRooms.slice(0, 5).map((room, index) => (
                                <TableRow key={room.id} onClick={() => handleAddSelectedRoom(room)}>
                                    <TableColumn content={index + 1} className={'num'} />
                                    <TableColumn content={room.title} className={'width150'} />
                                    <TableColumn content={room.id} className={'width120'}>
                                        <span style={{ color: '#666' }}>Нет фото</span>
                                    </TableColumn>
                                    <TableColumn content={'Операторская'} className={'width120'}/>
                                </TableRow>
                            ))}
                        </Table>
                    )}
                </Form>
            </Modal>
        </>
    );
};