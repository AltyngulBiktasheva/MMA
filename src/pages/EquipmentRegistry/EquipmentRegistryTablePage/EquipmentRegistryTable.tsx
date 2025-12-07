import {FC} from "react";
import {Table} from "../../../components/Table/Table";
import {EQUIPMENT_REGISTRY_TABLE_HEADERS} from "../../../constants/tableHeaders/tableHeaders";
import {TableHeader} from "../../../components/Table/TableHeader/TableHeader";
import {TableRow} from "../../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../../components/Table/TableColumn/TableColumn";

export const EquipmentRegistryTable: FC = () => {
    const headers = EQUIPMENT_REGISTRY_TABLE_HEADERS.map((header) =>
        <TableHeader
            key={header.headerName}
            {...header}
        />
    );

    return (
        <Table headers={headers}>
            <TableRow>
                <TableColumn className={'num'} content={1} sticky/>
                <TableColumn className={'equipmentAuditory'} content={'Мира, 17а, Сп-502'} sticky/>
                <TableColumn className={'equipmentType'} content={'Персональный компьютер обучающегося'}/>
                <TableColumn className={'width150'} content={'HP ProDesk 400 G6'}/>
                <TableColumn className={'width150'} content={'Исправно'}/>
                <TableColumn
                    className={'width250'}
                    content={
                        'Тип = моноблок\n' +
                        'Процессор = intel core i5-10500\n' +
                        'Оперативная память, Гб = 16\n' +
                        'Жесткий диск (объем, тип) = 512, SSD\n' +
                        'Монитор (диагональ, разрешение) = 23.8, 1920*1080\n' +
                        'Подключение к сети = Ethernet, Wi-Fi\n' +
                        'Операционная система = Microsoft Windows 10\n' +
                        'Год выпуска = 2021'
                    }
                />
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={2} sticky/>
                <TableColumn className={'equipmentAuditory'} content={'Мира, 17а, Сп-502'} sticky/>
                <TableColumn className={'equipmentType'} content={'Персональный компьютер обучающегося'}/>
                <TableColumn className={'width150'} content={'HP ProDesk 400 G6'}/>
                <TableColumn className={'width150'} content={'Исправно'}/>
                <TableColumn
                    className={'width250'}
                    content={
                        'Тип = моноблок\n' +
                        'Процессор = intel core i5-10500\n' +
                        'Оперативная память, Гб = 16\n' +
                        'Жесткий диск (объем, тип) = 512, SSD\n' +
                        'Монитор (диагональ, разрешение) = 23.8, 1920*1080\n' +
                        'Подключение к сети = Ethernet, Wi-Fi\n' +
                        'Операционная система = Microsoft Windows 10\n' +
                        'Год выпуска = 2021'
                    }
                />
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={3} sticky/>
                <TableColumn className={'equipmentAuditory'} content={'Мира, 17а, Сп-502'} sticky/>
                <TableColumn className={'equipmentType'} content={'Персональный компьютер обучающегося'}/>
                <TableColumn className={'width150'} content={'HP ProDesk 400 G6'}/>
                <TableColumn className={'width150'} content={'Исправно'}/>
                <TableColumn
                    className={'width250'}
                    content={
                        'Тип = моноблок\n' +
                        'Процессор = intel core i5-10500\n' +
                        'Оперативная память, Гб = 16\n' +
                        'Жесткий диск (объем, тип) = 512, SSD\n' +
                        'Монитор (диагональ, разрешение) = 23.8, 1920*1080\n' +
                        'Подключение к сети = Ethernet, Wi-Fi\n' +
                        'Операционная система = Microsoft Windows 10\n' +
                        'Год выпуска = 2021'
                    }
                />
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={4} sticky/>
                <TableColumn className={'equipmentAuditory'} content={'Мира, 17а, Сп-502'} sticky/>
                <TableColumn className={'equipmentType'} content={'Персональный компьютер обучающегося'}/>
                <TableColumn className={'width150'} content={'HP ProDesk 400 G6'}/>
                <TableColumn className={'width150'} content={'Исправно'}/>
                <TableColumn
                    className={'width250'}
                    content={
                        'Тип = моноблок\n' +
                        'Процессор = intel core i5-10500\n' +
                        'Оперативная память, Гб = 16\n' +
                        'Жесткий диск (объем, тип) = 512, SSD\n' +
                        'Монитор (диагональ, разрешение) = 23.8, 1920*1080\n' +
                        'Подключение к сети = Ethernet, Wi-Fi\n' +
                        'Операционная система = Microsoft Windows 10\n' +
                        'Год выпуска = 2021'
                    }
                />
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={5} sticky/>
                <TableColumn className={'equipmentAuditory'} content={'Мира, 17а, Сп-502'} sticky/>
                <TableColumn className={'equipmentType'} content={'Персональный компьютер обучающегося'}/>
                <TableColumn className={'width150'} content={'HP ProDesk 400 G6'}/>
                <TableColumn className={'width150'} content={'Исправно'}/>
                <TableColumn
                    className={'width250'}
                    content={
                        'Тип = моноблок\n' +
                        'Процессор = intel core i5-10500\n' +
                        'Оперативная память, Гб = 16\n' +
                        'Жесткий диск (объем, тип) = 512, SSD\n' +
                        'Монитор (диагональ, разрешение) = 23.8, 1920*1080\n' +
                        'Подключение к сети = Ethernet, Wi-Fi\n' +
                        'Операционная система = Microsoft Windows 10\n' +
                        'Год выпуска = 2021'
                    }
                />
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={6} sticky/>
                <TableColumn className={'equipmentAuditory'} content={'Мира, 17а, Сп-502'} sticky/>
                <TableColumn className={'equipmentType'} content={'Персональный компьютер обучающегося'}/>
                <TableColumn className={'width150'} content={'HP ProDesk 400 G6'}/>
                <TableColumn className={'width150'} content={'Исправно'}/>
                <TableColumn
                    className={'width250'}
                    content={
                        'Тип = моноблок\n' +
                        'Процессор = intel core i5-10500\n' +
                        'Оперативная память, Гб = 16\n' +
                        'Жесткий диск (объем, тип) = 512, SSD\n' +
                        'Монитор (диагональ, разрешение) = 23.8, 1920*1080\n' +
                        'Подключение к сети = Ethernet, Wi-Fi\n' +
                        'Операционная система = Microsoft Windows 10\n' +
                        'Год выпуска = 2021'
                    }
                />
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={7} sticky/>
                <TableColumn className={'equipmentAuditory'} content={'Мира, 17а, Сп-502'} sticky/>
                <TableColumn className={'equipmentType'} content={'Персональный компьютер обучающегося'}/>
                <TableColumn className={'width150'} content={'HP ProDesk 400 G6'}/>
                <TableColumn className={'width150'} content={'Исправно'}/>
                <TableColumn
                    className={'width250'}
                    content={
                        'Тип = моноблок\n' +
                        'Процессор = intel core i5-10500\n' +
                        'Оперативная память, Гб = 16\n' +
                        'Жесткий диск (объем, тип) = 512, SSD\n' +
                        'Монитор (диагональ, разрешение) = 23.8, 1920*1080\n' +
                        'Подключение к сети = Ethernet, Wi-Fi\n' +
                        'Операционная система = Microsoft Windows 10\n' +
                        'Год выпуска = 2021'
                    }
                />
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={8} sticky/>
                <TableColumn className={'equipmentAuditory'} content={'Мира, 17а, Сп-502'} sticky/>
                <TableColumn className={'equipmentType'} content={'Персональный компьютер обучающегося'}/>
                <TableColumn className={'width150'} content={'HP ProDesk 400 G6'}/>
                <TableColumn className={'width150'} content={'Исправно'}/>
                <TableColumn
                    className={'width250'}
                    content={
                        'Тип = моноблок\n' +
                        'Процессор = intel core i5-10500\n' +
                        'Оперативная память, Гб = 16\n' +
                        'Жесткий диск (объем, тип) = 512, SSD\n' +
                        'Монитор (диагональ, разрешение) = 23.8, 1920*1080\n' +
                        'Подключение к сети = Ethernet, Wi-Fi\n' +
                        'Операционная система = Microsoft Windows 10\n' +
                        'Год выпуска = 2021'
                    }
                />
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={9} sticky/>
                <TableColumn className={'equipmentAuditory'} content={'Мира, 17а, Сп-502'} sticky/>
                <TableColumn className={'equipmentType'} content={'Персональный компьютер обучающегося'}/>
                <TableColumn className={'width150'} content={'HP ProDesk 400 G6'}/>
                <TableColumn className={'width150'} content={'Исправно'}/>
                <TableColumn
                    className={'width250'}
                    content={
                        'Тип = моноблок\n' +
                        'Процессор = intel core i5-10500\n' +
                        'Оперативная память, Гб = 16\n' +
                        'Жесткий диск (объем, тип) = 512, SSD\n' +
                        'Монитор (диагональ, разрешение) = 23.8, 1920*1080\n' +
                        'Подключение к сети = Ethernet, Wi-Fi\n' +
                        'Операционная система = Microsoft Windows 10\n' +
                        'Год выпуска = 2021'
                    }
                />
            </TableRow>
            <TableRow>
                <TableColumn className={'num'} content={10} sticky/>
                <TableColumn className={'equipmentAuditory'} content={'Мира, 17а, Сп-502'} sticky/>
                <TableColumn className={'equipmentType'} content={'Персональный компьютер обучающегося'}/>
                <TableColumn className={'width150'} content={'HP ProDesk 400 G6'}/>
                <TableColumn className={'width150'} content={'Исправно'}/>
                <TableColumn
                    className={'width250'}
                    content={
                        'Тип = моноблок\n' +
                        'Процессор = intel core i5-10500\n' +
                        'Оперативная память, Гб = 16\n' +
                        'Жесткий диск (объем, тип) = 512, SSD\n' +
                        'Монитор (диагональ, разрешение) = 23.8, 1920*1080\n' +
                        'Подключение к сети = Ethernet, Wi-Fi\n' +
                        'Операционная система = Microsoft Windows 10\n' +
                        'Год выпуска = 2021'
                    }
                />
            </TableRow>
        </Table>
    )
};
