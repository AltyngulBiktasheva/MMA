import { TableHeader } from "../../../components/Table/TableHeader/TableHeader.tsx";
import {BOOKING_REQUESTS_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.tsx";
import {FC} from "react";
import {Table} from "../../../components/Table/Table.tsx";
import { TableRow } from "../../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn.tsx";

const headers = BOOKING_REQUESTS_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
));

export const BookingRequestsTable: FC = () => {
    return (
        <Table headers={headers}>
            <TableRow>
                <TableColumn className={'num'} content={1} sticky/>
                <TableColumn className={'minWidth250'} content={'Демонстрация сервиса бронирования ММА'} sticky/>
                <TableColumn className={'width250'} content={'Софьи Ковалевской, 5, Т-106б'}/>
                <TableColumn className={'width150'} content={'06.10.2022, 11:15'}/>
                <TableColumn className={'width150'} content={'07.10.2022 с 14:00 по 16:00'}/>
                <TableColumn className={'id'} content={'56'}/>
                <TableColumn className={'width200'} content={'Забронировано'}/>
                <TableColumn className={'width200'} content={''}/>
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={1} sticky/>
                <TableColumn className={'minWidth250'} content={'Демонстрация сервиса бронирования ММА'} sticky/>
                <TableColumn className={'width250'} content={'Софьи Ковалевской, 5, Т-106б'}/>
                <TableColumn className={'width150'} content={'06.10.2022, 11:15'}/>
                <TableColumn className={'width150'} content={'07.10.2022 с 14:00 по 16:00'}/>
                <TableColumn className={'id'} content={'56'}/>
                <TableColumn className={'width200'} content={'Забронировано'}/>
                <TableColumn className={'width200'} content={''}/>
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={1} sticky/>
                <TableColumn className={'minWidth250'} content={'Демонстрация сервиса бронирования ММА'} sticky/>
                <TableColumn className={'width250'} content={'Софьи Ковалевской, 5, Т-106б'}/>
                <TableColumn className={'width150'} content={'06.10.2022, 11:15'}/>
                <TableColumn className={'width150'} content={'07.10.2022 с 14:00 по 16:00'}/>
                <TableColumn className={'id'} content={'56'}/>
                <TableColumn className={'width200'} content={'Забронировано'}/>
                <TableColumn className={'width200'} content={''}/>
            </TableRow>
        </Table>
    )
}