import {FC, useState, useEffect} from "react";
import {Table} from "../../components/Table/Table.tsx";
import {TableRow} from "../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn.tsx";
import {APPLICATIONS_MODERATION_TABLE_HEADERS} from "../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader.tsx";
import {BookingRequestModel, } from "../../types/apiTypes.ts";
import {Nullable} from "../../types/types.ts";
import {useRooms} from "../../store/hooks.ts";
import {getStatus} from "./getStatus.tsx";

const tableHeaders = APPLICATIONS_MODERATION_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
));

interface Props {
    bookingRequests: Nullable<BookingRequestModel[]>;
}

interface RoomMapping {
    [roomId: string]: string; // roomId -> название аудитории
}

export const ApplicationsModerationTable: FC<Props> = ({bookingRequests}) => {
    const {roomsList, fetchRooms, fetchRoom, currentRoom} = useRooms();
    const [roomMappings, setRoomMappings] = useState<Nullable<RoomMapping>>(null);
    const [roomIds, setRoomIds] = useState<string[]>([]);

    useEffect(() => {
        fetchRooms({
            page: 1,
            pageSize: 100,
            filter: null
        });
    }, []);

    useEffect(() => {
        try {
            for (let id of roomIds) {
                if (roomMappings && roomMappings[id] && roomMappings[id] !== 'Аудитория не найдена') return;
                fetchRoomById(id);
            }
        } catch (error) {
            console.error('Error loading rooms:', error);
        }
    }, [roomsList, roomIds]);

    useEffect(() => {
        if (!currentRoom.data) return;

        setRoomMappings((prevState) => ({...prevState, [currentRoom.data.id]: currentRoom.data!.name}));
    }, [currentRoom]);

    const fetchRoomById = async (roomId: string) => {
        await fetchRoom(roomId);
    };

    const mapRoomIdsToNames = (roomIds: string[]): string[] => {
        if (!roomIds || roomIds.length === 0) return [];

        if (!roomMappings) return [];

        return roomIds.map(roomId => {
            return roomMappings[roomId] || `Аудитория с ID ${roomId}`;
        });
    };

    useEffect(() => {
        if (!bookingRequests) return;

        let allRoomIds : string[] = [];

        for (let request of bookingRequests) {
            const newIds = request.bookingSchedule.map((e) => e.roomId);
            allRoomIds = [...allRoomIds, ...newIds];
        }

        setRoomIds(allRoomIds);
    }, [bookingRequests]);

    if (roomsList.loading && bookingRequests) {
        return <div>Загрузка аудиторий...</div>;
    }

    return (
        <Table headers={tableHeaders}>
            {bookingRequests && bookingRequests.map((request, index) => {
                const ids = request.bookingSchedule.map((e) => e.roomId);
                const roomNames = mapRoomIdsToNames(ids);
                const date = request.bookingSchedule.map((d) =>
                    `${d.frequency === 'Weekly' ? 'Еженедельно' : d.frequency === 'Everyday' ? 'Ежедневно' : ''}
                     ${d.frequency !== 'Undefined' ? ' начиная от ' : ''}
                     ${d.date} с ${d.timeFrom} по ${d.timeTo}
                     ${d.frequency !== 'Undefined' ? ' до ' + d.bookingFinishDate : ''}`
                )
                return (
                    <TableRow key={request.id}>
                        <TableColumn content={index + 1} className={'num'} sticky/>
                        <TableColumn content={request.eventName} className={'minWidth250'} sticky/>
                        <TableColumn content={roomNames} className={'width250'}/>
                        <TableColumn content={request.createdAt} className={'width150'}/>
                        <TableColumn className={'width200'}>
                            {getStatus(request.status)}
                        </TableColumn>
                        <TableColumn content={date} className={'width150'}/>
                        <TableColumn content={request.id} className={'num'}/>
                        <TableColumn content={request.moderatorComment} className={'width150'}/>
                    </TableRow>
                );
            })}
        </Table>
    )
}