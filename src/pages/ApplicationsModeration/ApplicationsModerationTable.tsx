import {FC, useState, useEffect} from "react";
import {Table} from "../../components/Table/Table.tsx";
import {TableRow} from "../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn.tsx";
import {APPLICATIONS_MODERATION_TABLE_HEADERS} from "../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader.tsx";
import {BookingRequestsResponseModel} from "../../types/apiTypes.ts";
import {Nullable} from "../../types/types.ts";
import {useRooms} from "../../hooks/hooks.ts";
import {getStatus} from "./getStatus.tsx";

const tableHeaders = APPLICATIONS_MODERATION_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
));

interface Props {
    bookingRequests: Nullable<BookingRequestsResponseModel>;
}

interface RoomMapping {
    [roomId: number]: string; // roomId -> название аудитории
}

export const ApplicationsModerationTable: FC<Props> = ({bookingRequests}) => {
    const {getRoom} = useRooms();
    const [roomMappings, setRoomMappings] = useState<RoomMapping>({});
    const [loadingRooms, setLoadingRooms] = useState<boolean>(false);

    // Функция для загрузки комнат
    const fetchRooms = async (roomIds: number[]) => {
        if (roomIds.length === 0) return;

        setLoadingRooms(true);
        const mappings: RoomMapping = {};

        try {
            // Загружаем комнаты параллельно
            const roomPromises = roomIds.map(async (roomId) => {
                // Проверяем, есть ли уже в кэше
                if (roomMappings[roomId]) return;

                try {
                    const room = await getRoom(roomId);
                    if (room && room.name) {
                        mappings[roomId] = room.name;
                    }
                } catch (error) {
                    console.error(`Failed to load room ${roomId}:`, error);
                    mappings[roomId] = `Аудитория ${roomId}`;
                }
            });

            await Promise.all(roomPromises);

            // Обновляем маппинг
            setRoomMappings(prev => ({...prev, ...mappings}));
        } catch (error) {
            console.error('Error loading rooms:', error);
        } finally {
            setLoadingRooms(false);
        }
    };

    // Функция для преобразования ID комнат в названия
    const mapRoomIdsToNames = (roomIds: number[]): string[] => {
        if (!roomIds || roomIds.length === 0) return [];

        return roomIds.map(roomId => {
            return roomMappings[roomId] || `Аудитория ${roomId}`;
        });
    };

    // При изменении bookingRequests загружаем комнаты
    useEffect(() => {
        if (!bookingRequests?.bookingRequests) return;

        // Собираем все уникальные roomIds из всех запросов
        const allRoomIds = bookingRequests.bookingRequests.flatMap(request =>
            request.roomIds || []
        ).filter((roomId, index, array) =>
            array.indexOf(roomId) === index // Убираем дубликаты
        ) as number[];

        if (allRoomIds.length > 0) {
            fetchRooms(allRoomIds);
        }
    }, [bookingRequests]);

    // Если загрузка, показываем загрузку
    if (loadingRooms && bookingRequests?.bookingRequests) {
        return <div>Загрузка аудиторий...</div>;
    }

    return (
        <Table headers={tableHeaders}>
            {bookingRequests?.bookingRequests.map((request, index) => {
                const roomNames = mapRoomIdsToNames(request.roomIds as number[]);
                const date = request.bookingSchedule.map((d) =>
                    `${d.frequency === 'Weekly' ? 'Еженедельно' : d.frequency === 'Everyday' ? 'Ежедневно' : ''}
                     ${d.frequency !== 'Undefined' ? ' начиная от ' : ''}
                     ${d.date} с ${d.timeFrom} по ${d.timeTo}
                     ${d.frequency !== 'Undefined' ? ' до ' + d.bookingFinishDate : ''}`
                )
                return (
                    <TableRow key={request.id || index}>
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