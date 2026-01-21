import {FC} from "react";
import {useNavigate} from 'react-router-dom';
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {Table} from "../../../components/Table/Table";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {AUDIENCE_REGISTRY_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {RoomModel, RoomStatusModel, RoomTypeModel} from '../../../types/apiTypes.ts';
import {Nullable} from "../../../types/types.ts";
import {AppRoutes, getEditPagePath} from "../../../constants/routes/enums.ts";
import {useAppContext} from "../../../contexts/AppContext.tsx";

type RoomTableProps = {
    roomsList: Nullable<RoomModel[]>;
}

const headers = AUDIENCE_REGISTRY_TABLE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const AudienceRegistryTable: FC<RoomTableProps> = ({ roomsList }) => {
    const navigate = useNavigate();

    const {rooms} = useAppContext();
    const { fetchRoom } = rooms;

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

    const handleUpdateClick = async (id: number) => {
        await fetchRoom(id);
        navigate(getEditPagePath(id, AppRoutes.AUDIENCE_REGISTRY_EDIT));
    }

    return (
        <Table headers={headers}>
            {
                roomsList?.map((room, index) => {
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