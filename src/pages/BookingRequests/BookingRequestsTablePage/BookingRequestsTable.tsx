import { TableHeader } from "../../../components/Table/TableHeader/TableHeader.tsx";
import {BOOKING_REQUESTS_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {FC} from "react";
import {Table} from "../../../components/Table/Table.tsx";
import { TableRow } from "../../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn.tsx";
import {BookingRequestsResponseModel, BookingStatus} from '../../../types/apiTypes.ts';

type BookingRequestsTableProps = {
    bookingRequest: BookingRequestsResponseModel | null;
}

const headers = BOOKING_REQUESTS_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
));

export const BookingRequestsTable: FC<BookingRequestsTableProps> = ({bookingRequest}) => {
    const formatCreatedAt = (dateString: string) => {
        const date = new Date(dateString);

        const day = date.getUTCDate().toString().padStart(2, '0');
        const month = (date.getUTCMonth() + 1).toString().padStart(2, '0'); // месяцы с 0
        const year = date.getUTCFullYear();

        const hours = date.getUTCHours().toString().padStart(2, '0');
        const minutes = date.getUTCMinutes().toString().padStart(2, '0');

        return `${day}.${month}.${year}, ${hours}:${minutes}`;
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);

        const day = date.getUTCDate().toString().padStart(2, '0');
        const month = (date.getUTCMonth() + 1).toString().padStart(2, '0'); // месяцы с 0
        const year = date.getUTCFullYear();

        return `${day}.${month}.${year}`;
    }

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

    return (
        <Table headers={headers}>
            {
                bookingRequest?.bookingRequests.map((request, index) => {
                    return (
                        <TableRow>
                            <TableColumn className={'num'} content={index + 1} sticky/>
                            <TableColumn className={'minWidth250'} content={request.eventName} sticky/>
                            <TableColumn className={'width250'} content={request.bookingSchedule.map((s) => s.roomId).join('\n')}/>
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