import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../components/ActionBar/ActionBar.tsx";
import {SearchSelect, Calendar} from "urfu-ui-kit-react"
import {Table} from "../../components/Table/Table.tsx";
import {SCHEDULE_HEADERS} from "../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader.tsx";
import {TableRow} from "../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn.tsx";
import "./Schedule.css";
import {useRooms} from '../../store/hooks.ts';
import {Nullable, SelectValue} from '../../types/types.ts';
import {mapToSelectValue} from "../../pageComponents/EquipmentRegistry/EquipmentRegistryFilterForm/utils.ts";

const headers = SCHEDULE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const Schedule: FC = () => {
    const [selectedRoom, setSelectedRoom] = useState<Nullable<SelectValue>>(null);
    const [selectedDate, setSelectedDate] = useState<any>(null);

    const [rooms, setRooms] = useState<SelectValue[]>([]);

    // Проверяем, заполнены ли оба поля
    const areBothFieldsFilled = selectedRoom !== null && selectedDate !== null;

    const handleSelectChange = (value: SelectValue) => {
        setSelectedRoom(value);
    };

    const handleDateChange = (date: any) => {
        setSelectedDate(date);
    };

    const {
        roomSchedule,
        fetchRoomSchedule,
        roomsList,
        fetchRooms,
        autocompleteResults,
        autocompleteRoom,
    } = useRooms();

    useEffect(() => {
        console.log("AUTOCOMPLETE: ", autocompleteResults.data);
    }, [autocompleteResults]);

    useEffect(() => {
        if (!selectedRoom) return;
        autocompleteRoom(selectedRoom.label);
    }, [selectedRoom]);

    useEffect(() => {
        if (roomsList.data) {
            const selectValue = mapToSelectValue(roomsList.data);
            setRooms(selectValue);
        } else {
            setRooms([]);
        }
    }, [roomsList]);

    useEffect(() => {
        fetchRooms({
            page: 1,
            pageSize: 100,
            filter: null
        });
    }, []);

    useEffect(() => {
        if (!areBothFieldsFilled) {
            return;
        }

        fetchRoomSchedule({
            roomId: Number(selectedRoom!.value),
            date: selectedDate.toISOString().slice(0, 10)
        });
    }, [selectedRoom, selectedDate]);

    const getTableContent = () => {
        if (!areBothFieldsFilled) {
            return (
                <h3 className={'clr-blue-main centered'}>
                    Выберите аудиторию и дату, для которых хотите посмотреть расписание
                </h3>
            )
        }

        if (roomSchedule.loading) {
            return <h3 className={'clr-blue-main centered'}>Загрузка расписания...</h3>;
        }

        if (roomSchedule.error) {
            return <h3 className={'clr-blue-main centered'}>Ошибка: {roomSchedule.error}</h3>;
        }

        if (!roomSchedule.data || roomSchedule.data.length === 0) {
            return <h3 className={'clr-blue-main centered'}>Расписание на выбранную дату отсутствует</h3>;
        }

        return (
            <Table headers={headers}>
                {
                    roomSchedule.data.map((data, index) => {
                        return (
                            <TableRow key={`${data.date}-${data.from}-${index}`}>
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
                    options={rooms}
                    value={selectedRoom}
                    placeholder="Выберите аудиторию"
                    disabled={roomsList.loading}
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
        </div>
    )
}