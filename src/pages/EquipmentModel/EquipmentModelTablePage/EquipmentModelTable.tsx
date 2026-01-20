import {FC} from "react";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {Table} from "../../../components/Table/Table";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {EQUIPMENT_MODEL_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {EquipmentSchemaModel} from '../../../types/apiTypes.ts';
import {CurrentPage, Nullable} from "../../../types/types.ts";
import {useEquipmentSchemas} from "../../../store/hooks.ts";

type EquipmentTypeTableProps = {
    equipmentSchemas: Nullable<EquipmentSchemaModel[]>;
    setCurrentPage: (currentPage: CurrentPage) => void;
}

const headers = EQUIPMENT_MODEL_TABLE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const EquipmentModelTable: FC<EquipmentTypeTableProps> = ({ equipmentSchemas, setCurrentPage }) => {
    const {fetchEquipmentSchema} = useEquipmentSchemas();

    const handleUpdateClick = (id: number) => {
        fetchEquipmentSchema(id);
        setCurrentPage('updateFormPage');
    }

    return (
        <Table headers={headers}>
            {
                equipmentSchemas?.map((equipmentSchema, index) => (
                    <TableRow>
                        <TableColumn className={'num'} content={index + 1} sticky/>
                        <TableColumn content={equipmentSchema.name} onClick={() => handleUpdateClick(equipmentSchema.id)}/>
                        <TableColumn content={equipmentSchema.type.name}/>
                        <TableColumn content={Object.entries(equipmentSchema.parameterValues).map(([key, value]) => `${key}=${value}`).join('\n')}/>
                    </TableRow>
                ))
            }
        </Table>
    )
};