import {FC} from "react";
import {INSTITUTE_COORDINATORS_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader.tsx";
import {Table} from "../../../components/Table/Table.tsx";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn.tsx";
import {TableRow} from "../../../components/Table/TableRow/TableRow.tsx";
import {InstituteCoordinatorModel} from '../../../types/apiTypes.ts';
import {CurrentPage, Nullable} from "../../../types/types.ts";
import {useInstituteCoordinators} from "../../../store/hooks.ts";

type InstituteCoordinatorsTableProps = {
    instituteCoordinators: Nullable<InstituteCoordinatorModel[]>;
    setCurrentPage: (currentPage: CurrentPage) => void;
}

const headers = INSTITUTE_COORDINATORS_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
))

export const InstituteCoordinatorsTable: FC<InstituteCoordinatorsTableProps> = ({instituteCoordinators, setCurrentPage}) => {
    const {fetchInstituteCoordinator} = useInstituteCoordinators();

    const handleUpdateClick = (id: number) => {
        fetchInstituteCoordinator(id);
        setCurrentPage('updateFormPage');
    }

    return (
        <Table headers={headers}>
            {
                instituteCoordinators?.map((coordinator, index) => (
                    <TableRow>
                        <TableColumn className={'num'} content={index + 1} />
                        <TableColumn
                            className={'width300'}
                            content={coordinator.instituteName}
                            onClick={() => handleUpdateClick(coordinator.id)}/>
                        <TableColumn className={'minWidth250'} content={coordinator.coordinators.map((c) => c.fullName).join(', ')} />
                    </TableRow>
                ))
            }
        </Table>
    )
}