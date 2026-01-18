import {FC} from "react";
import {Table} from "../../../components/Table/Table";
import {ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {OperatorDepartmentModel, OperatorModel} from '../../../types/apiTypes.ts';
import {Nullable} from "../../../types/types.ts";
import {retry} from "@reduxjs/toolkit/query";

type AdministrationOperatorDepartmentTableProps = {
    operatorDepartments: Nullable<OperatorDepartmentModel[]>;
    operators: Nullable<OperatorModel[]>;
}

const headers = ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const AdministrationOperatorDepartmentTable: FC<AdministrationOperatorDepartmentTableProps> = ({operatorDepartments, operators}) => {
    const getOperatorRooms = (operatorDepartment: OperatorDepartmentModel) => {
        console.log(operatorDepartment);
        return operatorDepartment.rooms.map((room) => {
            const scheduleAddress = room.scheduleAddress;
            const address = scheduleAddress ? scheduleAddress.address : '';
            const roomNumber = scheduleAddress ? scheduleAddress.roomNumber : '';

            return `${address}, ${roomNumber}`
        }).join('\n');
    };

    const getOperatorsEmails = (operatorsObject: Record<string, string>) => {
        const ids = Object.keys(operatorsObject);

        if (!operators) return '';

        const foundOperators = operators.filter((operator) => ids.includes(operator.userId));

        return foundOperators.map((operator) => operator.email).join('\n');
    }

    console.log(operatorDepartments);

    return (
        <Table headers={headers}>
            {
                operatorDepartments?.map((operatorDepartment, index) => (
                    <TableRow>
                        <TableColumn content={index + 1} sticky className={'num'}/>
                        <TableColumn content={operatorDepartment.name} sticky className={'minWidth250'}/>
                        <TableColumn content={getOperatorRooms(operatorDepartment)} className={'width250'}/>
                        {/* Не понимаю почему повторяется одна и та же инфа */}
                        <TableColumn content={Object.values(operatorDepartment.operators).join(', ')} className={'width250'}/>
                        <TableColumn content={getOperatorsEmails(operatorDepartment.operators)} className={'width300'}/>
                        <TableColumn content={operatorDepartment.contacts} className={'width150'}/>
                    </TableRow>
                ))
            }
        </Table>
    )
}