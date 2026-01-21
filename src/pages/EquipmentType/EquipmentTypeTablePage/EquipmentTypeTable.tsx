import {EQUIPMENT_TYPE_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {FC} from "react";
import { useNavigate } from 'react-router-dom';
import {Table} from "../../../components/Table/Table";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {EquipmentTypeModel} from '../../../types/apiTypes.ts';
import {Nullable} from "../../../types/types.ts";
import {AppRoutes, getEditPagePath} from "../../../constants/routes/enums.ts";
import {useAppContext} from "../../../contexts/AppContext.tsx";

type EquipmentTypeTableProps = {
    equipmentTypesList: Nullable<EquipmentTypeModel[]>;
}

export const EquipmentTypeTable: FC<EquipmentTypeTableProps> = ({equipmentTypesList}) => {
    const navigate = useNavigate();

    const {equipmentTypes} = useAppContext();
    const {fetchEquipmentType} = equipmentTypes;

    const headers = EQUIPMENT_TYPE_TABLE_HEADERS.map((header) =>
        <TableHeader
            key={header.headerName}
            {...header}
        />
    );

    const handleOnUpdateClick = async (id: number) => {
        await fetchEquipmentType(id);
        navigate(getEditPagePath(id, AppRoutes.EQUIPMENT_TYPES_EDIT));
    };

    return (
        <Table headers={headers}>
            {
                equipmentTypesList?.map((equipmentType, index) => {
                    return (
                        <TableRow>
                            <TableColumn className={'num'} content={index + 1} />
                            <TableColumn
                                className={'fillContainer clr-blue-main pointer'}
                                content={equipmentType.name}
                                onClick={() => handleOnUpdateClick(equipmentType.id)}
                            />
                        </TableRow>
                    )
                })
            }
        </Table>
    )
};