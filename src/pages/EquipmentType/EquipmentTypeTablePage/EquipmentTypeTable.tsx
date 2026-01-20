import {EQUIPMENT_TYPE_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {FC} from "react";
import {Table} from "../../../components/Table/Table";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {EquipmentTypeModel} from '../../../types/apiTypes.ts';
import {CurrentPage, Nullable} from "../../../types/types.ts";
import {useEquipmentTypes} from "../../../store/hooks.ts";

type EquipmentTypeTableProps = {
    equipmentTypes: Nullable<EquipmentTypeModel[]>;
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentTypeTable: FC<EquipmentTypeTableProps> = ({equipmentTypes, setCurrentPage}) => {
    const {fetchEquipmentType} = useEquipmentTypes();
    const headers = EQUIPMENT_TYPE_TABLE_HEADERS.map((header) =>
        <TableHeader
            key={header.headerName}
            {...header}
        />
    );

    const handleOnUpdateClick = (id: number) => {
        fetchEquipmentType(id);
        setCurrentPage('updateFormPage');
    };

    return (
        <Table headers={headers}>
            {
                equipmentTypes?.map((equipmentType, index) => {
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
