import {FC} from "react";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {Table} from "../../../components/Table/Table";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {AUDIENCE_REGISTRY_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders";

const headers = AUDIENCE_REGISTRY_TABLE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const AudienceRegistryTable: FC = () => {
    return (
        <Table headers={headers}>
            <TableRow>
                <TableColumn className={'num'} content={1} sticky/>
                <TableColumn className={'width250'} content={'Мира, 17а, Сп-502'} sticky/>
                <TableColumn className={'short_description'} content={'Аудитория для проведения тестирования'}/>
                <TableColumn className={'width150'} content={'Проводная'}/>
                <TableColumn className={'width150'} content={'Операторская М-17а Сп-502а'}/>
                <TableColumn className={'operator'} content={'Зимина Алефтина Алексеевна'}/>
                <TableColumn className={'width150'} content={'Не готова'}/>
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={2} sticky/>
                <TableColumn className={'width250'} content={'Универсиады, 7, А405'} sticky/>
                <TableColumn className={'short_description'}
                             content={'Аудитория используется для компьютерного тестирования (экзаменов) и занятий с использованием ПЭВМ'}/>
                <TableColumn className={'width150'} content={'Проводная и беспроводная'}/>
                <TableColumn className={'width150'} content={'Операторская М-21 Фт-201а'}/>
                <TableColumn className={'operator'}
                             content={'Катпенова Аслзат Сагнайевна, Козлова Елена Сергеевна, Фурзикова Юлия Геннадьевна, Васильева Ирина Дмитриевна'}/>
                <TableColumn className={'width150'} content={'Частично готова'}/>
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={3} sticky/>
                <TableColumn className={'width250'} content={'Мира, 17а, Сп-502'} sticky/>
                <TableColumn className={'short_description'} content={'Аудитория для проведения тестирования'}/>
                <TableColumn className={'width150'} content={'Беспроводная'}/>
                <TableColumn className={'width150'} content={'Операторская М-17а Сп-502а'}/>
                <TableColumn className={'operator'} content={'Зимина Алефтина Алексеевна'}/>
                <TableColumn className={'width150'} content={'Готова'}/>
            </TableRow>
        </Table>
    )
}