import {FC} from "react";
import {Table} from "../../../components/Table/Table";
import {EQUIPMENT_REGISTRY_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {EquipmentModel, EquipmentStatus} from '../../../types/apiTypes.ts';
import {CurrentPage, Nullable} from "../../../types/types.ts";
import {RoomMapping} from "../../../hooks/roomMappings.ts";
import {useEquipments} from "../../../store/hooks.ts";

type EquipmentRegistryTableProps = {
    equipments: Nullable<EquipmentModel[]>;
    roomMappings: Nullable<RoomMapping>;
    setCurrentPage: (currentPage: CurrentPage) => void;
}

export const EquipmentRegistryTable: FC<EquipmentRegistryTableProps> = ({equipments, roomMappings, setCurrentPage}) => {
    const {fetchEquipment} = useEquipments();

    const headers = EQUIPMENT_REGISTRY_TABLE_HEADERS.map((header) =>
        <TableHeader
            key={header.headerName}
            {...header}
        />
    );

    const getParameterValues = (equipment: EquipmentModel) => {
        const paramValues = equipment.schema.parameterValues;
        const stringParamValues: string[] = [];

        for (let key in paramValues) {
            stringParamValues.push(`${key}=${paramValues[key]}`);
        }

        return stringParamValues.join('\n');
    }

    const getStatus = (status: Nullable<EquipmentStatus>) => {
        switch (status) {
            case "Ok": return 'Исправно';
            case "Malfunction": return 'Неисправно';
            case "Unspecified": return '';
            default: return '';
        }
    }

    const getRoom = (id: number | string) => {
        return roomMappings ? roomMappings[id] : 'Аудитория не найдена';
    }

    const handleUpdateClick = (id: number) => {
        fetchEquipment(id);
        setCurrentPage('updateFormPage');
    }

    return (
        <Table headers={headers}>
            {
                equipments?.map((equipment, index) => {
                    return (
                        <TableRow>
                            <TableColumn className={'num'} content={index + 1} sticky/>
                            <TableColumn
                                className={'equipmentAuditory'}
                                content={getRoom(equipment.roomId)}
                                onClick={() => handleUpdateClick(equipment.id)}
                                sticky
                            />
                            <TableColumn className={'equipmentType'} content={equipment.schema.type.name}/>
                            <TableColumn className={'width150'} content={equipment.schema.name}/>
                            <TableColumn className={'width150'} content={getStatus(equipment.status)}/>
                            <TableColumn className={'width250'} content={getParameterValues(equipment)}/>
                        </TableRow>
                    )
                })
            }
        </Table>
    )
};
