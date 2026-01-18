import {FC, useEffect, useState} from "react";
import {Button, Modal, InputText, Calendar, Select, InputNumber} from 'urfu-ui-kit-react';
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {Table} from "../../../components/Table/Table.tsx";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader.tsx";
import {TableRow} from "../../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn.tsx";
import {Form} from "../../../components/Form/Form.tsx";
import {FormFieldsGroup} from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";
import {SelectValue} from '../../../types/types.ts';
import {bookingFrequency, roomNetType, roomStatus, roomType} from '../../../constants/enums.ts';
import {useBookingRequests} from '../../../hooks/hooks.ts';
import {FreeRoomInfo} from '../../../types/apiTypes.ts';
import {
    BOOKING_REQUEST_CREATE_MODAL_TABLE_HEADERS,
    BOOKING_REQUEST_CREATE_TABLE_HEADERS
} from '../../../constants/tableHeaders/tableHeaders.ts';

const headers = BOOKING_REQUEST_CREATE_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
));

const modalHeaders = BOOKING_REQUEST_CREATE_MODAL_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
));

export const ThirdStep: FC = () => {
    const [availableRooms, setAvailableRooms] = useState<FreeRoomInfo[]>([]);
    const [selectedRooms, setSelectedRooms] = useState<FreeRoomInfo[]>([]);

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

    const handleDeleteRoom = (name: string) => {
        setAvailableRooms((prevState) => prevState.filter((room) => room.title !== name));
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

    function validateTime(timeStr: string): boolean {
        const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

        if (!timeRegex.test(timeStr)) {
            return false;
        }

        const [hours, minutes] = timeStr.split(':').map(Number);

        return !(hours < 0 || hours > 23 || minutes < 0 || minutes > 59);
    }

    const {
        getAvailableForBookingRooms,
    } = useBookingRequests();

    useEffect(() => {
        const fetchAvailableRooms = async () => {
            const availableRooms = await getAvailableForBookingRooms({
                date: currentDate.toISOString().slice(0, 10),
                beginTime: currentBeginTime!,
                endTime: currentEndTime!
            });

            setAvailableRooms(availableRooms);
        };

        if (currentDate && currentBeginTime && currentEndTime &&
            validateTime(currentBeginTime) && validateTime(currentEndTime)) {
            fetchAvailableRooms();
        }
    }, [currentDate, currentBeginTime, currentEndTime]);

    return (
        <>
            <FormField fieldName={''}>
                <Button variant={'outline'} onClick={handleShowModal}>Добавить аудиторию</Button>
            </FormField>

            <Table headers={headers}>
                {selectedRooms.length !== 0
                    && selectedRooms.map((room, index) => (
                        <TableRow>
                            <TableColumn content={index + 1} className={'num'} sticky/>
                            <TableColumn content={room.title} className={'width150'} sticky/>
                            <TableColumn content={room.title} className={'width120'} sticky/>
                            <TableColumn content={room.title} className={'width120'} sticky/>
                            <TableColumn content={room.title} className={'width100'} sticky/>
                            <TableColumn content={room.title} className={'width100'} sticky/>
                            <TableColumn content={room.title} className={'width150'} sticky/>
                            <TableColumn content={room.title} className={'width120'} sticky/>
                            <TableColumn className={'cross'} onClick={() => handleDeleteRoom(room.title)} sticky>
                                <i className="u-icon icon-cross clr-red-60"></i>
                            </TableColumn>
                        </TableRow>
                    ))
                }
            </Table>

            <Modal active={modalShown} maxWidth={'fit-content'} onCancel={handleHideModal}>
                <Form formHeader={'Добавление аудитории'} ignoreContainerPadding setCurrentPage={() => {}}>
                    <FormFieldsGroup>
                        <FormField fieldName={'Дата мероприятия (обязательно)'} className={'width250'}>
                            <Calendar
                                placeholder={'Выберите дату мероприятия'}
                                onChange={handleDateChange}
                                selected={currentDate}
                            />
                        </FormField>
                        <FormField fieldName={'Начало (обязательно)'} className={'width250'}>
                            <InputText
                                id={'beginTime'}
                                placeholder={'Время начала мероприятия'}
                                value={currentBeginTime}
                                onChange={(v: any) => handleBeginTimeChange(v.target.value)}
                            />
                        </FormField>
                        <FormField fieldName={'Окончание (обязательно)'} className={'width250'}>
                            <InputText
                                id={'endTime'}
                                placeholder={'Время окончания мероприятия'}
                                value={currentEndTime}
                                onChange={(v: any) => handleEndTimeChange(v.target.value)}
                            />
                        </FormField>
                    </FormFieldsGroup>

                    <FormFieldsGroup>
                        <FormField fieldName={'Повторение мероприятия'} className={'width250'}>
                            <Select
                                placeholder={'Выберите дату мероприятия'}
                                options={bookingFrequency}
                                value={currentBookingFrequencyOption}
                                onChange={handleBookingFrequencyChange}
                            />
                        </FormField>
                        <FormField fieldName={'Минимальная вместимость аудитории'}  className={'width250'}>
                            <InputNumber
                                id={'seats'}
                                placeholder={'Введите количество мест'}
                                onChange={(e: any) => handleSeatsChange(e.target.value)}
                            />
                        </FormField>
                        <FormField fieldName={'Минимальная вместимость аудитории с ПК'}  className={'width250'}>
                            <InputNumber
                                id={'computerSeats'}
                                placeholder={'Введите количество мест с ПК'}
                                onChange={(e: any) => handleComputerSeatsChange(e.target.value)}
                            />
                        </FormField>
                    </FormFieldsGroup>

                    <FormFieldsGroup>
                        <FormField fieldName={'Тип аудитории'}>
                            <Select
                                placeholder={'Выберите тип аудитории'}
                                options={roomType}
                                value={currentRoomTypeOption}
                                onChange={handleRoomTypeChange}
                                className={'width250'}
                            />
                        </FormField>
                        <FormField fieldName={'Сеть'}>
                            <Select
                                placeholder={'Выберите тип сети в аудитории'}
                                options={roomNetType}
                                value={currentRoomNetTypeOption}
                                onChange={handleRoomNetTypeChange}
                                className={'width250'}
                            />
                        </FormField>
                        <FormField fieldName={'Степень готовности'}>
                            <Select
                                placeholder={'Выберите степень готовности'}
                                options={roomStatus}
                                value={currentStatusOption}
                                onChange={handleStatusChange}
                                className={'width250'}
                            />
                        </FormField>
                    </FormFieldsGroup>

                    <Table headers={modalHeaders}>
                        {availableRooms.length !== 0
                            && availableRooms.slice(0, 3).map((room, index) => (
                                <TableRow>
                                    <TableColumn content={index + 1} className={'num'} sticky/>
                                    <TableColumn content={room.title} className={'width150'} sticky/>
                                    <TableColumn content={room.title} className={'width120'} sticky/>
                                    <TableColumn content={room.title} className={'width120'} sticky/>
                                </TableRow>
                            ))
                        }
                    </Table>
                </Form>
            </Modal>
        </>
    )
}