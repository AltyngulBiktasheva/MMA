import {FC} from "react";
import { useNavigate } from 'react-router-dom';
import {INSTITUTE_COORDINATORS_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader.tsx";
import {Table} from "../../../components/Table/Table.tsx";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn.tsx";
import {TableRow} from "../../../components/Table/TableRow/TableRow.tsx";
import {InstituteCoordinatorModel} from '../../../types/apiTypes.ts';
import {Nullable} from "../../../types/types.ts";
import {AppRoutes, getEditPagePath} from "../../../constants/routes/enums.ts";
import {useAppContext} from "../../../contexts/AppContext.tsx";

type InstituteCoordinatorsTableProps = {
    instituteCoordinatorsList: Nullable<InstituteCoordinatorModel[]>;
}

const headers = INSTITUTE_COORDINATORS_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
))

export const InstituteCoordinatorsTable: FC<InstituteCoordinatorsTableProps> = ({instituteCoordinatorsList}) => {
    const navigate = useNavigate();

    const {instituteCoordinators} = useAppContext();
    const {fetchInstituteCoordinator} = instituteCoordinators;

    const handleUpdateClick = async (id: number) => {
        await fetchInstituteCoordinator(id);
        navigate(getEditPagePath(id, AppRoutes.INSTITUTE_COORDINATORS_EDIT));
    }

    return (
        <Table headers={headers}>
            {
                instituteCoordinatorsList?.map((coordinator, index) => (
                    <TableRow>
                        <TableColumn className={'num'} content={index + 1} />
                        <TableColumn
                            className={'width300 pointer clr-blue-main'}
                            content={coordinator.instituteName}
                            onClick={() => handleUpdateClick(coordinator.id)}/>
                        <TableColumn className={'minWidth250'} content={coordinator.coordinators.map((c) => c.fullName).join(', ')} />
                    </TableRow>
                ))
            }
        </Table>
    )
}