import {FC, useState} from "react";
import {ActionBar} from "../../components/ActionBar/ActionBar.tsx";
import {SearchSelect, Calendar} from "urfu-ui-kit-react"
import {Table} from "../../components/Table/Table.tsx";
import {PaginationBar} from "../../components/PaginationBar/PaginationBar.tsx";
import {SCHEDULE_HEADERS} from "../../constants/tableHeaders/tableHeaders.tsx";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader.tsx";
import {TableRow} from "../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn.tsx";
import "./Schedule.css";

const options = [
    {
        label: 'Первый вариант',
        value: 1
    },
    {
        label: 'Второй вариант',
        value: 2
    },
    {
        label: 'Третий вариант',
        value: 3
    },
    {
        label: 'Четвертый вариант',
        value: 4
    },
    {
        label: 'Пятый вариант',
        value: 5
    }
];

const headers = SCHEDULE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const Schedule: FC = () => {
    const [selectedValue, setSelectedValue] = useState<any>(null);
    const [selectedDate, setSelectedDate] = useState<any>(null);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);

    const totalCount = 59;

    // Проверяем, заполнены ли оба поля
    const areBothFieldsFilled = selectedValue !== null && selectedDate !== null;

    const handleSelectChange = (value: any) => {
        setSelectedValue(value);
    };

    const handleDateChange = (date: any) => {
        setSelectedDate(date);
    };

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
                <TableRow>
                    <TableColumn className={'num'} content={1} sticky/>
                    <TableColumn content={'08:30-10:00'} className={'width150'}/>
                    <TableColumn content={'Теоретическая механика (Смешанная форма) (подгруппа 2)'} className={'minWidth250'}/>
                    <TableColumn content={'Ламоткин А.Е.'} className={'width200'}/>
                    <TableColumn content={'Модеус_КГ_2024 ИСА _2_2025'} className={'width250'}/>
                </TableRow>
                <TableRow>
                    <TableColumn className={'num'} content={1} sticky/>
                    <TableColumn content={'12:00-13:30'} className={'width150'}/>
                    <TableColumn content={'История России'} className={'minWidth250'}/>
                    <TableColumn content={'Лахтионова Е.С.'} className={'width200'}/>
                    <TableColumn content={'СТ-150018'} className={'width250'}/>
                </TableRow>
                <TableRow>
                    <TableColumn className={'num'} content={1} sticky/>
                    <TableColumn content={'14:15-15:45'} className={'width150'}/>
                    <TableColumn content={'История России'} className={'minWidth250'}/>
                    <TableColumn content={'Лахтионова Е.С.'} className={'width200'}/>
                    <TableColumn content={'СТ-150016'} className={'width250'}/>
                </TableRow>
                <TableRow>
                    <TableColumn className={'num'} content={1} sticky/>
                    <TableColumn content={'16:00-17:30'} className={'width150'}/>
                    <TableColumn content={'Моделирование и оптимизация систем водного хозяйства'} className={'minWidth250'}/>
                    <TableColumn content={'Браяловский Г.Б.'} className={'width200'}/>
                    <TableColumn content={'Модеус_КГ_2025 ИСА_1_2025'} className={'width250'}/>
                </TableRow>
            </Table>
        )
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar display={"left"}>
                <SearchSelect
                    onChange={handleSelectChange}
                    options={options}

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
                totalCount={totalCount}
            />}
        </div>
    )
}