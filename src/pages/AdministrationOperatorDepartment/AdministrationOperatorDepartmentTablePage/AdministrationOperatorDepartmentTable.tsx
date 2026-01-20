import {FC, useEffect} from "react";
import { useNavigate } from 'react-router-dom';
import {Table} from "../../../components/Table/Table";
import {ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {OperatorDepartmentModel, OperatorModel} from '../../../types/apiTypes.ts';
import {Nullable} from "../../../types/types.ts";
import {useOperatorDepartments, useRooms} from "../../../store/hooks.ts";
import {AppRoutes, getEditPagePath} from "../../../constants/routes/enums.ts";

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
    const navigate = useNavigate();
    const {fetchOperatorDepartment} = useOperatorDepartments();
    const {fetchRooms, roomsList} = useRooms();

    useEffect(() => {
        fetchRooms({
            page: 1,
            pageSize: 100,
            filter: null
        });
    }, []);

    const getOperatorRooms = (operatorDepartment: OperatorDepartmentModel) => {
        const roomsIds = operatorDepartment.rooms.map((room) => room.roomId);

        const filteredRooms = roomsList.data?.filter((room) => roomsIds.includes(room.id));

        if (!filteredRooms || filteredRooms.length === 0) {
            return '';
        }

        return filteredRooms.map((room) => room.name);
    };

    const getOperatorsEmails = (operatorsObject: Record<string, string>) => {
        const ids = Object.keys(operatorsObject);

        if (!operators) return '';

        const foundOperators = operators.filter((operator) => ids.includes(operator.userId));

        return foundOperators.map((operator) => operator.email);
    }

    const handleUpdateClick = async (id: number) => {
        await fetchOperatorDepartment(id);
        navigate(getEditPagePath(id, AppRoutes.OPERATOR_DEPARTMENTS_EDIT));
    }

    return (
        <Table headers={headers}>
            {
                operatorDepartments?.map((operatorDepartment, index) => (
                    <TableRow>
                        <TableColumn content={index + 1} sticky className={'num'}/>
                        <TableColumn
                            content={operatorDepartment.name}
                            sticky
                            className={'minWidth250'}
                            onClick={() => handleUpdateClick(operatorDepartment.id)}
                        />
                        <TableColumn content={getOperatorRooms(operatorDepartment)} className={'width250'}/>
                        <TableColumn content={Object.values(operatorDepartment.operators).join(', ')} className={'width250'}/>
                        <TableColumn content={getOperatorsEmails(operatorDepartment.operators)} className={'width300'}/>
                        <TableColumn content={operatorDepartment.contacts} className={'width150'}/>
                    </TableRow>
                ))
            }
        </Table>
    )
}