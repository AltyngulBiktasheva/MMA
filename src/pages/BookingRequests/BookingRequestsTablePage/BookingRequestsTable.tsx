import { TableHeader } from "../../../components/Table/TableHeader/TableHeader.tsx";
import {BOOKING_REQUESTS_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {FC, useEffect, useState} from "react";
import { useNavigate } from 'react-router-dom';
import {Table} from "../../../components/Table/Table.tsx";
import { TableRow } from "../../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn.tsx";
import {BookingRequestModel, BookingStatus, RoomModel} from '../../../types/apiTypes.ts';
import {Nullable} from "../../../types/types.ts";
import {formatCreatedAt, formatDate} from "../../../pageComponents/BookingRequests/utils.ts";
import {AppRoutes, getEditPagePath} from "../../../constants/routes/enums.ts";
import {useAppContext} from "../../../contexts/AppContext.tsx";

type BookingRequestsTableProps = {
    bookingRequestList: Nullable<BookingRequestModel[]>;
}

const headers = BOOKING_REQUESTS_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
));

export const BookingRequestsTable: FC<BookingRequestsTableProps> = ({bookingRequestList}) => {
    const navigate = useNavigate();

    const {bookingRequests, rooms} = useAppContext();
    const {roomsList, fetchRooms} = rooms;
    const {fetchBookingRequest} = bookingRequests;
    const [currentRooms, setCurrentRooms] = useState<RoomModel[]>([]);

    useEffect(() => {
        if (!roomsList.data) {
            setCurrentRooms([]);
        } else {
            setCurrentRooms(roomsList.data);
        }
    }, [roomsList]);

    useEffect(() => {
        fetchRooms({
            page: 1,
            pageSize: 100,
            filter: null,
        });
    }, []);

    const convertStatus = (title: BookingStatus) => {
        switch (title) {
            case 'New':
                return 'Новая';
            case 'Initiated':
                return 'Инициирован процесс бронирования';
            case 'SentForApprovalInEdms':
                return 'На согласовании';
            case 'RejectedInEdms':
                return 'Согласование в СЭД отклонено';
            case 'ApprovedInEdms':
                return 'Согласование в СЭД подтверждено'
            case 'SentForModeration':
                return 'На модерации';
            case 'RejectedByModerator':
                return 'Отклонена';
            case 'ApprovedByModerator':
                return 'Подтверждена';
            case 'EventFinished':
                return 'Мероприятие завершено';
            case 'Error':
                return 'Ошибка';
        }
    }

    const getRoomName = (roomId: number) => {
        console.log(roomId);
        console.log(currentRooms);
        if (currentRooms.length === 0) return 'Не удалось получить аудитории';

        const roomName = currentRooms.find((room) => room.id === roomId);

        if (!roomName) return 'Аудитория не найдена';

        return roomName.name;
    }

    const handleUpdateClick = async (id: number) => {
        await fetchBookingRequest(id);
        navigate(getEditPagePath(id, AppRoutes.BOOKING_REQUESTS_EDIT));
    };

    return (
        <Table headers={headers}>
            {
                bookingRequestList?.map((request, index) => {
                    return (
                        <TableRow>
                            <TableColumn className={'num'} content={index + 1} sticky/>
                            <TableColumn
                                className={'minWidth250 clr-blue-main pointer'}
                                content={request.eventName}
                                onClick={() => handleUpdateClick(request.id)}
                                sticky
                            />
                            <TableColumn className={'width250'} content={request.bookingSchedule.map((s) => getRoomName(s.roomId)).join('\n')}/>
                            <TableColumn className={'width150'} content={formatCreatedAt(request.createdAt)}/>
                            <TableColumn className={'width150'} content={request.bookingSchedule.map((s) => `${formatDate(s.date)} с ${s.timeFrom.slice(0, 5)} по ${s.timeTo.slice(0, 5)}${s.frequency === 'Everyday' ? ` ежедневно до ${formatDate(s.bookingFinishDate!)}` : s.frequency === 'Weekly' ? ` еженедельно до ${formatDate(s.bookingFinishDate!)}` : ''}`)}/>
                            <TableColumn className={'id'} content={request.id}/>
                            <TableColumn className={'width200'} content={convertStatus(request.status)}/>
                            <TableColumn className={'width200'} content={request.moderatorComment ?? undefined}/>
                        </TableRow>
                    )
                })
            }
        </Table>
    )
}