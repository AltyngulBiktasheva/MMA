import {FC, JSX} from "react";
import {Table} from "../../../components/Table/Table";
import {EQUIPMENT_REGISTRY_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {EquipmentModel, EquipmentsResponseModel} from '../../../types/apiTypes.ts';

type EquipmentRegistryTableProps = {
    equipments: EquipmentsResponseModel | null;
}

export const EquipmentRegistryTable: ({equipments}: EquipmentRegistryTableProps) => JSX.Element = ({ equipments }: EquipmentRegistryTableProps) => {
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
            stringParamValues.push(`${key}: ${paramValues[key]}`);
        }

        return stringParamValues;
    }

    return (
        <Table headers={headers}>
            {
                equipments?.equipments.map((equipment, index) => {
                    return (
                        <TableRow>
                            <TableColumn className={'num'} content={index + 1} sticky/>
                            <TableColumn className={'equipmentAuditory'} content={equipment.roomId} sticky/>
                            <TableColumn className={'equipmentType'} content={equipment.schema.type.name}/>
                            <TableColumn className={'width150'} content={equipment.schema.name}/>
                            <TableColumn className={'width150'} content={equipment.status}/>
                            <TableColumn className={'width250'} content={getParameterValues(equipment)}/>
                        </TableRow>
                    )
                })
            }
        </Table>
    )
};
