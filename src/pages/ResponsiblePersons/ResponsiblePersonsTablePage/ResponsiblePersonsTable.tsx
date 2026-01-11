import {FC} from "react";
import {RESPONSIBLE_PERSONS_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders.tsx";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader.tsx";
import {Table} from "../../../components/Table/Table.tsx";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn.tsx";
import {TableRow} from "../../../components/Table/TableRow/TableRow.tsx";

const headers = RESPONSIBLE_PERSONS_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
))

export const ResponsiblePersonsTable: FC = () => {
    return (
        <Table headers={headers}>
            <TableRow>
                <TableColumn className={'num'} content={1} />
                <TableColumn className={'width300'} content={'Институт экономики и управления'} />
                <TableColumn className={'minWidth250'} content={'Яшин Александр Александрович, Кшецкий Сергей Анатольевич, Мальцева Юлия Анатольевна'} />
            </TableRow>
        </Table>
    )
}