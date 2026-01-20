import {FC} from "react";
import { useNavigate } from 'react-router-dom';
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {Table} from "../../../components/Table/Table";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {EQUIPMENT_MODEL_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {EquipmentSchemaModel} from '../../../types/apiTypes.ts';
import {Nullable} from "../../../types/types.ts";
import {useEquipmentSchemas} from "../../../store/hooks.ts";
import {AppRoutes, getEditPagePath} from "../../../constants/routes/enums.ts";

type EquipmentTypeTableProps = {
    equipmentSchemas: Nullable<EquipmentSchemaModel[]>;
}

const headers = EQUIPMENT_MODEL_TABLE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const EquipmentModelTable: FC<EquipmentTypeTableProps> = ({ equipmentSchemas }) => {
    const navigate = useNavigate();
    const {fetchEquipmentSchema} = useEquipmentSchemas();

    const handleUpdateClick = async (id: number) => {
        await fetchEquipmentSchema(id);
        navigate(getEditPagePath(id, AppRoutes.EQUIPMENT_MODELS_EDIT));
    }

    return (
        <Table headers={headers}>
            {
                equipmentSchemas?.map((equipmentSchema, index) => (
                    <TableRow>
                        <TableColumn className={'num'} content={index + 1} sticky/>
                        <TableColumn
                            content={equipmentSchema.name}
                            onClick={() => handleUpdateClick(equipmentSchema.id)}
                            className="pointer"
                        />
                        <TableColumn content={equipmentSchema.type.name}/>
                        <TableColumn content={Object.entries(equipmentSchema.parameterValues).map(([key, value]) => `${key}=${value}`).join('\n')}/>
                    </TableRow>
                ))
            }
        </Table>
    )
};