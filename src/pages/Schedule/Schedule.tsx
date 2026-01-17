import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../components/ActionBar/ActionBar.tsx";
import {SearchSelect, Calendar} from "urfu-ui-kit-react"
import {Table} from "../../components/Table/Table.tsx";
import {PaginationBar} from "../../components/PaginationBar/PaginationBar.tsx";
import {SCHEDULE_HEADERS} from "../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader.tsx";
import {TableRow} from "../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn.tsx";
import "./Schedule.css";
import {RoomModel, RoomScheduleModel} from '../../types/apiTypes.ts';
import {useRooms} from '../../hooks/hooks.ts';
import {Nullable} from '../../types/types.ts';

const headers = SCHEDULE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const Schedule: FC = () => {
    const [selectedValue, setSelectedValue] = useState<any>(null);
    const [currentRoomId, setCurrentRoomId] = useState<Nullable<string | number>>(null);
    const [selectedDate, setSelectedDate] = useState<any>(null);

    const [rooms, setRooms] = useState<RoomModel[]>([]);

    const [scheduleData, setScheduleData] = useState<RoomScheduleModel[]>([]);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);

    const [pageCount, setPageCount] = useState(1);

    // Проверяем, заполнены ли оба поля
    const areBothFieldsFilled = selectedValue !== null && selectedDate !== null;

    const handleSelectChange = (value: any) => {
        setSelectedValue(value);
        const foundRoom = rooms?.find((room) => room.name === value.label);
        setCurrentRoomId(foundRoom!.id);
    };

    const handleDateChange = (date: any) => {
        setSelectedDate(date);
    };

    const {
        getRooms,
        getRoomSchedule
    } = useRooms();

    useEffect(() => {
        const fetchRooms = async () => {
            const rooms = await getRooms({
                page: 1,
                pageSize: 1000000,
                afterId: 0,
                filter: null
            });

            setPageCount(Math.ceil(+rooms.count / currentBatchSize));
            setRooms(rooms.rooms);
        };

        fetchRooms();

        return () => {};
    }, [getRooms]);

    useEffect(() => {
        if (!areBothFieldsFilled) {
            return;
        }
        const fetchSchedule = async (roomId: number, date: string) => {
            setScheduleData((await getRoomSchedule(roomId, date)).scheduleModels);
        }

        fetchSchedule(Number(currentRoomId!), selectedDate.toISOString().slice(0, 10))
    }, [currentRoomId, selectedDate, scheduleData]);


    const getTableContent = () => {
        if (!areBothFieldsFilled) {
            return (
                <h3 className={'clr-blue-main centered'}>
                    Выберите аудиторию и дату, для которых хотите посмотреть расписание
                </h3>
            )
        }

        return (
            <Table headers={headers}>
                {
                    scheduleData.map((data, index) => {
                        return (
                            <TableRow>
                                <TableColumn className={'num'} content={index + 1} sticky/>
                                <TableColumn content={`${data.from.slice(0, 5)}-${data.to.slice(0, 5)}`} className={'width150'}/>
                                <TableColumn content={data.title} className={'minWidth250'}/>
                                <TableColumn content={data.teacher} className={'width200'}/>
                                <TableColumn content={data.groupTitle} className={'width250'}/>
                            </TableRow>
                        )
                    })
                }
            </Table>
        )
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar display={"left"}>
                <SearchSelect
                    onChange={handleSelectChange}
                    options={[
                        ...rooms?.map((room, index) => {
                            return { label: room.name, value: index + 1 }
                        })]}

                    value={selectedValue}
                    placeholder="Выберите аудиторию"
                />
                <Calendar
                    id="calendar-default"
                    onChange={handleDateChange}
                    className={"actionBarItem"}
                    style={{width: "100%"}}
                    placeholder="Выберите дату"
                    selected={selectedDate}
                />
            </ActionBar>

            {getTableContent()}

            {areBothFieldsFilled && <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={pageCount}
            />}
        </div>
    )
}