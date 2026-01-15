import {FC} from "react";
import {Table} from "../../../components/Table/Table";
import {ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {OperatorDepartmentModel, OperatorDepartmentsResponseModel} from '../../../types/apiTypes.ts';

type AdministrationOperatorDepartmentTableProps = {
    operatorDepartments: OperatorDepartmentsResponseModel | null;
}

const headers = ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const AdministrationOperatorDepartmentTable: FC<AdministrationOperatorDepartmentTableProps> = ({operatorDepartments}) => {
    const getOperatorRooms = (operatorDepartment: OperatorDepartmentModel) => {
        return operatorDepartment.rooms.map((room) =>
            `${room.scheduleAddress.address}, ${room.scheduleAddress.roomNumber}`).join('\n');
    };

    return (
        <Table headers={headers}>
            {
                operatorDepartments?.operatorDepartments.map((operatorDepartment, index) => (
                    <TableRow>
                        <TableColumn content={index + 1} sticky className={'num'}/>
                        <TableColumn content={operatorDepartment.name} sticky className={'minWidth250'}/>
                        <TableColumn content={getOperatorRooms(operatorDepartment)} className={'width250'}/>
                        {/* Не понимаю почему повторяется одна и та же инфа */}
                        <TableColumn content={Object.values(operatorDepartment.operators).join(', ')} className={'width250'}/>
                        <TableColumn content={Object.values(operatorDepartment.operators).join(', ')} className={'width300'}/>
                        <TableColumn content={operatorDepartment.contacts} className={'width150'}/>
                    </TableRow>
                ))
            }
        </Table>
    )
}