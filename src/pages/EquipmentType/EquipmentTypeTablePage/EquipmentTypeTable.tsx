import {EQUIPMENT_TYPE_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders";
import {FC, JSX} from "react";
import {Table} from "../../../components/Table/Table";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {EquipmentTypesResponseModel} from '../../../types/apiTypes.ts';

type EquipmentTypeTableProps = {
    equipmentTypes: EquipmentTypesResponseModel | null;
}

export const EquipmentTypeTable: ({equipmentTypes}: EquipmentTypeTableProps) => JSX.Element = ({ equipmentTypes }: EquipmentTypeTableProps) => {
    const headers = EQUIPMENT_TYPE_TABLE_HEADERS.map((header) =>
        <TableHeader
            key={header.headerName}
            {...header}
        />
    );

    return (
        <Table headers={headers}>

            {
                equipmentTypes?.equipmentTypes.map((equipmentType, index) => {
                    return (
                        <TableRow>
                            <TableColumn className={'num'} content={1} />
                            <TableColumn className={'fillContainer'} content={equipmentType.name} />
                        </TableRow>
                        )
                })
            }

        </Table>
    )
};
