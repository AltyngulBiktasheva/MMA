import {FC} from "react";
import {RESPONSIBLE_PERSONS_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.tsx";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader.tsx";
import {Table} from "../../../components/Table/Table.tsx";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn.tsx";
import {TableRow} from "../../../components/Table/TableRow/TableRow.tsx";
import {InstituteResponsibleResponseModel} from '../../../types/apiTypes.ts';

type ResponsiblePersonsTableProps = {
    instituteResponsible: InstituteResponsibleResponseModel | null;
}

const headers = RESPONSIBLE_PERSONS_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
))

export const ResponsiblePersonsTable: FC<ResponsiblePersonsTableProps> = ({instituteResponsible}) => {
    return (
        <Table headers={headers}>
            {
                instituteResponsible?.instituteResponsible.map((responsible, index) => (
                    <TableRow>
                        <TableColumn className={'num'} content={index + 1} />
                        <TableColumn className={'width300'} content={responsible.institute} />
                        <TableColumn className={'minWidth250'} content={responsible.coordinators.map((coordinator) => coordinator.fullName).join(', ')} />
                    </TableRow>
                ))
            }
        </Table>
    )
}