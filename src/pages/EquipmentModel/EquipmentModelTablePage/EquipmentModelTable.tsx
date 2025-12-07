import {FC} from "react";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {Table} from "../../../components/Table/Table";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {EQUIPMENT_MODEL_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders";

const headers = EQUIPMENT_MODEL_TABLE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const EquipmentModelTable: FC = () => (
    <Table headers={headers}>
        <TableRow>
            <TableColumn className={'num'} content={1} sticky/>
            <TableColumn content={'Ноутбук Apple MacBook Pro'}/>
            <TableColumn content={'Ноутбуки'}/>
            <TableColumn content={'Процессор: Intel Core i9, RAM: 32GB, SSD: 1TB'}/>
        </TableRow>
        <TableRow>
            <TableColumn className={'num'} content={2} sticky/>
            <TableColumn content={'Проектор Epson EB-725Wi'}/>
            <TableColumn content={'Проекторы'}/>
            <TableColumn content={'Яркость: 4000 люмен, Разрешение: WXGA'}/>
        </TableRow>
        <TableRow>
            <TableColumn className={'num'} content={3} sticky/>
            <TableColumn content={'МФУ HP LaserJet Pro'}/>
            <TableColumn content={'Принтеры'}/>
            <TableColumn content={'Тип: лазерный, Цвет: черно-белый, Скорость: 30 стр/мин'}/>
        </TableRow>
        <TableRow>
            <TableColumn className={'num'} content={4} sticky/>
            <TableColumn content={'Системный блок Dell Precision'}/>
            <TableColumn content={'Компьютеры'}/>
            <TableColumn content={'Процессор: Intel Xeon, RAM: 64GB, Видеокарта: NVIDIA Quadro'}/>
        </TableRow>
        <TableRow>
            <TableColumn className={'num'} content={5} sticky/>
            <TableColumn content={'Интерактивная панель Samsung Flip'}/>
            <TableColumn content={'Интерактивное оборудование'}/>
            <TableColumn content={'Диагональ: 85", Разрешение: 4K, Сенсор: емкостный'}/>
        </TableRow>
        <TableRow>
            <TableColumn className={'num'} content={6} sticky/>
            <TableColumn content={'Сервер HP ProLiant'}/>
            <TableColumn content={'Серверное оборудование'}/>
            <TableColumn content={'Процессор: 2x Intel Xeon, RAM: 128GB, HDD: 4x 2TB'}/>
        </TableRow>
        <TableRow>
            <TableColumn className={'num'} content={7} sticky/>
            <TableColumn content={'Веб-камера Logitech C920'}/>
            <TableColumn content={'Периферия'}/>
            <TableColumn content={'Разрешение: Full HD, Микрофон: стерео, Автофокус: есть'}/>
        </TableRow>
        <TableRow>
            <TableColumn className={'num'} content={8} sticky/>
            <TableColumn content={'Акустическая система JBL'}/>
            <TableColumn content={'Аудиооборудование'}/>
            <TableColumn
                content={'Размер (Ш*В), м = 3.0*1.91 Соотношение сторон = 16:10 Тип установки = настенный Управление = Электрическое Размер (Ш*В), м = 3.0*1.91 Соотношение сторон = 16:10 Тип установки = настенный Управление = Электрическое'}/>
        </TableRow>
        <TableRow>
            <TableColumn className={'num'} content={9} sticky/>
            <TableColumn content={'ИБП APC Smart-UPS'}/>
            <TableColumn content={'Источники бесперебойного питания'}/>
            <TableColumn content={'Мощность: 1500VA, Время работы: 30 мин, Тип: онлайн'}/>
        </TableRow>
        <TableRow>
            <TableColumn className={'num'} content={10} sticky/>
            <TableColumn content={'Сетевое хранилище Synology'}/>
            <TableColumn content={'Сетевое оборудование'}/>
            <TableColumn content={'Диски: 4x 8TB, Интерфейсы: 2x 10GbE, RAID: SHR'}/>
        </TableRow>
    </Table>
);