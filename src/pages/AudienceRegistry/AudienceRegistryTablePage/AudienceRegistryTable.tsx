import {FC} from "react";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {Table} from "../../../components/Table/Table";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {AUDIENCE_REGISTRY_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {RoomModel, RoomStatusModel, RoomTypeModel} from '../../../types/apiTypes.ts';
import {CurrentPage, Nullable} from "../../../types/types.ts";
import {useRooms} from "../../../store/hooks.ts";

type RoomTableProps = {
    rooms: Nullable<RoomModel[]>;
    setCurrentPage: (page: CurrentPage) => void;
}

const headers = AUDIENCE_REGISTRY_TABLE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const AudienceRegistryTable: FC<RoomTableProps> = ({rooms, setCurrentPage}) => {
    const {fetchRoom} = useRooms();

    const convertType = (title: RoomTypeModel) => {
        switch (title) {
            case 'Unspecified':
                return 'Не выбрано';
            case 'Multimedia':
                return 'Мультимедийная';
            case 'Computer':
                return 'Компьютерный класс';
            case 'Special':
                return 'Специализированная';
            case 'Mixed':
                return 'Смешанная';
        }
    }

    const convertStatus = (title: RoomStatusModel) => {
        switch (title) {
            case 'Unspecified':
                return 'Не выбрано';
            case 'Ready':
                return 'Готова';
            case 'PartiallyReady':
                return 'Частично готова';
            case 'Malfunction':
                return 'Ничего не работает';
        }
    }

    const handleUpdateClick = (id: number) => {
        fetchRoom(id);
        setCurrentPage('updateFormPage');
    }

    return (
        <Table headers={headers}>
            {
                rooms?.map((room, index) => {
                    return (
                        <TableRow>
                            <TableColumn className={'num'} content={index + 1} sticky/>
                            <TableColumn
                                className={'width250 clr-blue-main pointer'}
                                content={room.name}
                                onClick={() => handleUpdateClick(room.id)}
                                sticky
                            />
                            <TableColumn className={'short_description'} content={room.description ?? undefined}/>
                            <TableColumn className={'width150'} content={convertType(room.parameters.type)}/>
                            <TableColumn className={'width150'} content={room.operatorDepartment?.name ?? undefined}/>
                            <TableColumn className={'operator'} content={room.owner ?? undefined}/>
                            <TableColumn className={'width150'} content={convertStatus(room.fixInfo.status)}/>
                        </TableRow>
                    )
                })
            }
        </Table>
    )
}