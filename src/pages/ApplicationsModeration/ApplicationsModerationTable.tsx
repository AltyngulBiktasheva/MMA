import {FC} from "react";
import {Table} from "../../components/Table/Table.tsx";
import {TableRow} from "../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn.tsx";
import {APPLICATIONS_MODERATION_TABLE_HEADERS} from "../../constants/tableHeaders/tableHeaders.tsx";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader.tsx";

const tableHeaders = APPLICATIONS_MODERATION_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
));

const audiences = [
    'Мира, 19, М-527',
    'Мира, 19, Э-507',
    'Мира, 28, Мт-213',
    'Мира, 28, МТ-320',
    'Мира, 19, Э-507',
    'Мира, 28, Мт-213',
    'Мира, 28, МТ-320'
];

export const ApplicationsModerationTable: FC = () => {
    return (
        <Table headers={tableHeaders}>
            <TableRow>
                <TableColumn content={'1'} className={'num'} sticky/>
                <TableColumn content={'Демонстрация сервиса бронирования ММА'} className={'minWidth250'} sticky/>
                <TableColumn content={'Софьи Ковалевской, 5, Т-106б'} className={'width250'}/>
                <TableColumn content={'06.10.2022, 11:15'} className={'width150'}/>
                <TableColumn className={'width200'}>
                    <div className="u-status u-status-large u-status-success">Одобрено</div>
                </TableColumn>
                <TableColumn content={'07.10.2022 с 14:00 по 16:00'} className={'width150'}/>
                <TableColumn content={'56'} className={'num'}/>
                <TableColumn content={''} className={'width150'}/>
            </TableRow>

            <TableRow>
                <TableColumn content={'2'} className={'num'} sticky/>
                <TableColumn content={'Бизнес-школа'} className={'minWidth250'} sticky/>
                <TableColumn content={audiences} className={'width250'}/>
                <TableColumn content={'06.10.2022, 11:15'} className={'width150'}/>
                <TableColumn className={'width200'}>
                    <div className="u-status u-status-large u-status-warning">На согласовании</div>
                </TableColumn>
                <TableColumn content={'01.11.2022 с 17:40 по 20:40 ежедневно до 23.12.2022'} className={'width150'}/>
                <TableColumn content={'74'} className={'num'}/>
                <TableColumn content={''} className={'width150'}/>
            </TableRow>

            <TableRow>
                <TableColumn content={'2'} className={'num'} sticky/>
                <TableColumn content={'Бизнес-школа'} className={'minWidth250'} sticky/>
                <TableColumn content={audiences} className={'width250'}/>
                <TableColumn content={'06.10.2022, 11:15'} className={'width150'}/>
                <TableColumn className={'width200'}>
                    <div className="u-status u-status-large u-status-danger">Отказано</div>
                </TableColumn>
                <TableColumn content={'01.11.2022 с 17:40 по 20:40 ежедневно до 23.12.2022'} className={'width150'}/>
                <TableColumn content={'74'} className={'num'}/>
                <TableColumn content={''} className={'width150'}/>
            </TableRow>
        </Table>
    )
}