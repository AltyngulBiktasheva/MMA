import {EQUIPMENT_TYPE_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders";
import {FC} from "react";
import {Table} from "../../../components/Table/Table";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";

export const EquipmentTypeTable: FC = () => {
    const headers = EQUIPMENT_TYPE_TABLE_HEADERS.map((header) =>
        <TableHeader
            key={header.headerName}
            {...header}
        />
    );

    return (
        <Table headers={headers}>

            <TableRow>
                <TableColumn className={'num'} content={1} />
                <TableColumn className={'fillContainer'} content={'Проектор'} />
            </TableRow>

            <TableRow>
                <TableColumn className={'num'} content={2} />
                <TableColumn className={'fillContainer'} content={'Экран проекционный'} />
            </TableRow>

            <TableRow>
                <TableColumn className={'num'} content={3} />
                <TableColumn className={'fillContainer'} content={'Доска маркерная'} />
            </TableRow>

            <TableRow>
                <TableColumn className={'num'} content={4} />
                <TableColumn className={'fillContainer'} content={'Акустическая система'} />
            </TableRow>

            <TableRow>
                <TableColumn className={'num'} content={5} />
                <TableColumn className={'fillContainer'} content={'Персональный компьютер преподавателя'} />
            </TableRow>

            <TableRow>
                <TableColumn className={'num'} content={6} />
                <TableColumn className={'fillContainer'} content={'Микрофон'} />
            </TableRow>

            <TableRow>
                <TableColumn className={'num'} content={7} />
                <TableColumn className={'fillContainer'} content={'Интерфейсы подключения внешних устройств'} />
            </TableRow>

            <TableRow>
                <TableColumn className={'num'} content={8} />
                <TableColumn className={'fillContainer'} content={'Персональный компьютер обучающегося'} />
            </TableRow>

            <TableRow>
                <TableColumn className={'num'} content={9} />
                <TableColumn className={'fillContainer'} content={'Источник бесперебойного питания'} />
            </TableRow>

            <TableRow>
                <TableColumn className={'num'} content={10} />
                <TableColumn className={'fillContainer'} content={'Видеокамера'} />
            </TableRow>

        </Table>
    )
};
