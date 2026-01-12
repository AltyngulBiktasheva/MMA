import {FC, JSX} from "react";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {Table} from "../../../components/Table/Table";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {EQUIPMENT_MODEL_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders";
import {EquipmentSchemasResponseModel, EquipmentTypesResponseModel} from '../../../types/apiTypes.ts';

type EquipmentTypeTableProps = {
    equipmentSchemas: EquipmentSchemasResponseModel | null;
}

const headers = EQUIPMENT_MODEL_TABLE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const EquipmentModelTable: ({equipmentSchemas}: EquipmentTypeTableProps) => JSX.Element = ({ equipmentSchemas }: EquipmentTypeTableProps) => {
    return (
        <Table headers={headers}>
            {
                equipmentSchemas?.equipmentSchemas.map((equipmentSchema, index) => (
                    <TableRow>
                        <TableColumn className={'num'} content={index + 1} sticky/>
                        <TableColumn content={equipmentSchema.name}/>
                        <TableColumn content={equipmentSchema.type.name}/>
                        <TableColumn content={
                            // equipmentSchema.parameterValues
                            'Параметры'
                        }/>
                    </TableRow>
                ))
            }
        </Table>
    )
};