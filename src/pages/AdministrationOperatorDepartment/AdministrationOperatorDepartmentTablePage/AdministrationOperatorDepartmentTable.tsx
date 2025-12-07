import {FC} from "react";
import {Table} from "../../../components/Table/Table";
import {ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_HEADERS} from "../../../constants/tableHeaders/tableHeaders";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";

const headers = ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

const audiencesExample = [
    'Куйбышева, 48, № 261', 'Куйбышева, 48, № 263', 'Куйбышева, 48, № 265', 'Куйбышева, 48, № 266',
    'Куйбышева, 48, № 261', 'Куйбышева, 48, № 263', 'Куйбышева, 48, № 265', 'Куйбышева, 48, № 266',
];

export const AdministrationOperatorDepartmentTable: FC = () => {
    return (
        <Table headers={headers}>
            <TableRow>
                <TableColumn content={1} sticky className={'num'}/>
                <TableColumn content={'Операторская К-48 № 262'} sticky className={'minWidth250'}/>
                <TableColumn content={audiencesExample} className={'width250'}/>
                <TableColumn content={'Катпенова Аслзат Сагнайевна, Козлова Елена Сергеевна, Фурзикова Юлия Айдаровна'} className={'width250'}/>
                <TableColumn content={'227-20-73, добавочный 30117'} className={'width150'}/>
            </TableRow>

            <TableRow>
                <TableColumn content={2} sticky className={'num'}/>
                <TableColumn content={'Операторская К-48 № 262'} sticky className={'minWidth250'}/>
                <TableColumn content={audiencesExample} className={'width250'}/>
                <TableColumn content={'Катпенова Аслзат Сагнайевна, Козлова Елена Сергеевна, Фурзикова Юлия Айдаровна'} className={'width250'}/>
                <TableColumn content={'227-20-73, добавочный 30117'} className={'width150'}/>
            </TableRow>

            <TableRow>
                <TableColumn content={3} sticky className={'num'}/>
                <TableColumn content={'Операторская К-48 № 262'} sticky className={'minWidth250'}/>
                <TableColumn content={audiencesExample} className={'width250'}/>
                <TableColumn content={'Катпенова Аслзат Сагнайевна, Козлова Елена Сергеевна, Фурзикова Юлия Айдаровна'} className={'width250'}/>
                <TableColumn content={'227-20-73, добавочный 30117'} className={'width150'}/>
            </TableRow>

            <TableRow>
                <TableColumn content={4} sticky className={'num'}/>
                <TableColumn content={'Операторская К-48 № 262'} sticky className={'minWidth250'}/>
                <TableColumn content={audiencesExample} className={'width250'}/>
                <TableColumn content={'Катпенова Аслзат Сагнайевна, Козлова Елена Сергеевна, Фурзикова Юлия Айдаровна'} className={'width250'}/>
                <TableColumn content={'227-20-73, добавочный 30117'} className={'width150'}/>
            </TableRow>

            <TableRow>
                <TableColumn content={5} sticky className={'num'}/>
                <TableColumn content={'Операторская К-48 № 262'} sticky className={'minWidth250'}/>
                <TableColumn content={audiencesExample} className={'width250'}/>
                <TableColumn content={'Катпенова Аслзат Сагнайевна, Козлова Елена Сергеевна, Фурзикова Юлия Айдаровна'} className={'width250'}/>
                <TableColumn content={'227-20-73, добавочный 30117'} className={'width150'}/>
            </TableRow>

            <TableRow>
                <TableColumn content={6} sticky className={'num'}/>
                <TableColumn content={'Операторская К-48 № 262'} sticky className={'minWidth250'}/>
                <TableColumn content={audiencesExample} className={'width250'}/>
                <TableColumn content={'Катпенова Аслзат Сагнайевна, Козлова Елена Сергеевна, Фурзикова Юлия Айдаровна'} className={'width250'}/>
                <TableColumn content={'227-20-73, добавочный 30117'} className={'width150'}/>
            </TableRow>

            <TableRow>
                <TableColumn content={7} sticky className={'num'}/>
                <TableColumn content={'Операторская К-48 № 262'} sticky className={'minWidth250'}/>
                <TableColumn content={audiencesExample} className={'width250'}/>
                <TableColumn content={'Катпенова Аслзат Сагнайевна, Козлова Елена Сергеевна, Фурзикова Юлия Айдаровна'} className={'width250'}/>
                <TableColumn content={'227-20-73, добавочный 30117'} className={'width150'}/>
            </TableRow>

            <TableRow>
                <TableColumn content={8} sticky className={'num'}/>
                <TableColumn content={'Операторская К-48 № 262'} sticky className={'minWidth250'}/>
                <TableColumn content={audiencesExample} className={'width250'}/>
                <TableColumn content={'Катпенова Аслзат Сагнайевна, Козлова Елена Сергеевна, Фурзикова Юлия Айдаровна'} className={'width250'}/>
                <TableColumn content={'227-20-73, добавочный 30117'} className={'width150'}/>
            </TableRow>

            <TableRow>
                <TableColumn content={9} sticky className={'num'}/>
                <TableColumn content={'Операторская К-48 № 262'} sticky className={'minWidth250'}/>
                <TableColumn content={audiencesExample} className={'width250'}/>
                <TableColumn content={'Катпенова Аслзат Сагнайевна, Козлова Елена Сергеевна, Фурзикова Юлия Айдаровна'} className={'width250'}/>
                <TableColumn content={'227-20-73, добавочный 30117'} className={'width150'}/>
            </TableRow>

            <TableRow>
                <TableColumn content={10} sticky className={'num'}/>
                <TableColumn content={'Операторская К-48 № 262'} sticky className={'minWidth250'}/>
                <TableColumn content={audiencesExample} className={'width250'}/>
                <TableColumn content={'Катпенова Аслзат Сагнайевна, Козлова Елена Сергеевна, Фурзикова Юлия Айдаровна'} className={'width250'}/>
                <TableColumn content={'227-20-73, добавочный 30117'} className={'width150'}/>
            </TableRow>
        </Table>
    )
}