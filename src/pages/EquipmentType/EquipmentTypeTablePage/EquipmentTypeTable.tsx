import {EQUIPMENT_TYPE_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {FC} from "react";
import {Table} from "../../../components/Table/Table";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {EquipmentTypeModel} from '../../../types/apiTypes.ts';
import {Nullable} from "../../../types/types.ts";

type EquipmentTypeTableProps = {
    equipmentTypes: Nullable<EquipmentTypeModel[]>;
}

export const EquipmentTypeTable: FC<EquipmentTypeTableProps> = ({equipmentTypes}) => {
    const headers = EQUIPMENT_TYPE_TABLE_HEADERS.map((header) =>
        <TableHeader
            key={header.headerName}
            {...header}
        />
    );

    return (
        <Table headers={headers}>
            {
                equipmentTypes?.map((equipmentType, index) => {
                    return (
                        <TableRow>
                            <TableColumn className={'num'} content={index + 1} />
                            <TableColumn className={'fillContainer'} content={equipmentType.name} />
                        </TableRow>
                        )
                })
            }
        </Table>
    )
};
