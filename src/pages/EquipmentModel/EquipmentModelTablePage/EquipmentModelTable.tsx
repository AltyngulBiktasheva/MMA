import {FC} from "react";
import { useNavigate } from 'react-router-dom';
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {Table} from "../../../components/Table/Table";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {EQUIPMENT_MODEL_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {EquipmentSchemaModel} from '../../../types/apiTypes.ts';
import {Nullable} from "../../../types/types.ts";
import {AppRoutes, getEditPagePath} from "../../../constants/routes/enums.ts";
import {useAppContext} from "../../../contexts/AppContext.tsx";

type EquipmentTypeTableProps = {
    equipmentSchemasList: Nullable<EquipmentSchemaModel[]>;
}

const headers = EQUIPMENT_MODEL_TABLE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const EquipmentModelTable: FC<EquipmentTypeTableProps> = ({ equipmentSchemasList }) => {
    const navigate = useNavigate();

    const {equipmentSchemas} = useAppContext();
    const {fetchEquipmentSchema} = equipmentSchemas;

    const handleUpdateClick = async (id: number) => {
        await fetchEquipmentSchema(id);
        navigate(getEditPagePath(id, AppRoutes.EQUIPMENT_MODELS_EDIT));
    }

    return (
        <Table headers={headers}>
            {
                equipmentSchemasList?.map((equipmentSchema, index) => (
                    <TableRow>
                        <TableColumn className={'num'} content={index + 1} sticky/>
                        <TableColumn
                            content={equipmentSchema.name}
                            onClick={() => handleUpdateClick(equipmentSchema.id)}
                            className={'pointer clr-blue-main'}
                        />
                        <TableColumn content={equipmentSchema.type.name}/>
                        <TableColumn content={Object.entries(equipmentSchema.parameterValues).map(([key, value]) => `${key}=${value}`).join('\n')}/>
                    </TableRow>
                ))
            }
        </Table>
    )
};