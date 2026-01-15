import {FC, useEffect, useState} from "react";
import {Multiselect, InputText, Textarea} from "urfu-ui-kit-react";
import {Form} from "../../components/Form/Form";
import {FormField} from "../../components/Form/FormField/FormField";
import {Table} from "../../components/Table/Table";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader";
import {ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_TABLE_HEADERS} from "../../constants/tableHeaders/tableHeaders.ts";
import {TableRow} from "../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn";
import {CurrentPage, SelectValue} from "../../types/types.ts";
import {useOperatorDepartments, useRooms} from '../../hooks/hooks.ts';
import {RoomModel} from '../../types/apiTypes.ts';

type Operator = {
    name: string,
    email: string,
    id: string;
}

type FilterValues = {
    rooms: SelectValue[];
    operators: SelectValue[];
}

type FilterKeys = keyof FilterValues;

const headers = ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_TABLE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

interface AdministrationOperatorDepartmentCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AdministrationOperatorDepartmentCreateForm: FC<AdministrationOperatorDepartmentCreateFormProps> = ({setCurrentPage}) => {
    const [rooms, setRooms] = useState<RoomModel[]>([]);
    const [operators, setOperators] = useState<Operator[]>([]);

    const [selectedFilters, setSelectedFilters] = useState<FilterValues>({
        rooms: [],
        operators: [],
    });

    const [currentName, setCurrentName] = useState<string | null>(null);
    // const [currentRoomIds, setCurrentRoomIds] = useState<(number | string)[]>([]);
    // const [currentOperators, setCurrentOperators] = useState<Operator[]>([]);
    const [currentContacts, setCurrentContacts] = useState<string | null>(null);

    const {
        getRooms,
    } = useRooms();
    const {
        getOperatorsList
    } = useOperatorDepartments();

    useEffect(() => {
        const fetchRooms = async () => {
            const rooms = await getRooms({
                page: 1,
                pageSize: 1000000,
                afterRoomId: 0,
                filter: null
            });

            setRooms(rooms.rooms);
        };
        const fetchOperators = async () => {
            // const operators = { key: 'value' }
            const operators = await getOperatorsList();

            setOperators(operators.map((operator) => { return { id: operator.userId, name: operator.fullName, email: '123' } }));
        };

        fetchRooms();
        fetchOperators();

        return () => {};
    }, [getRooms, getOperatorsList]);

    const tableRows = selectedFilters.operators.map((op, index) => {
        const foundOperator = operators.find((oper) => op.label === oper.name)!;

        return (
            <TableRow key={foundOperator.name}>
                <TableColumn content={index + 1} sticky className={'num'}/>
                <TableColumn content={foundOperator.name} className={'minWidth250'}/>
                <TableColumn content={foundOperator.email} className={'width250'}/>
                <TableColumn className={'cross pointer'} onClick={() => handleOnClick(foundOperator.id)}>
                    <i className="u-icon icon-cross clr-red-60"></i>
                </TableColumn>
            </TableRow>
        )
    })

    const handleOnClick = (id: string) => {
        setOperators(prevState => prevState.filter((op) => op.id !== id))
    }

    const handleOnOperatorsChange = (value: SelectValue) => {
        const id = crypto.randomUUID();
        const email = `${id}@gmail.com`;

        setOperators(prevState => [...prevState, {name: value.label, email, id}]);
    };

    const handleNameChange = (item: string) => {
        setCurrentName(item);
    }

    const handleContactsChange = (item: string) => {
        setCurrentContacts(item);
    }

    // const handleRoomIdsChange = (item: SelectValue) => {
    //     const roomId = rooms.find((room) => room.name === item.label)?.id ?? '';
    //     setCurrentRoomIds((prev) => {
    //         if (prev.find((id) => id === roomId)) {
    //             prev = prev.filter((id) => id !== roomId);
    //         } else {
    //             prev.push(roomId)
    //         }
    //         return prev;
    //     })
    // }

    const handleOnFiltersChange = (value: SelectValue, key: FilterKeys) => {
        setSelectedFilters((prevState) => ({...prevState, [key]: value}));
    }

    const {
        createOperatorDepartment
    } = useOperatorDepartments();

    const handleSaveButtonClick = async () => {
        const requestOperators: Record<string, string> = {};

        const operatorFromInput = document.getElementsByClassName('operatorsSelect')[0].querySelector('input').value;
        
        if (!selectedFilters.operators.find((operator) => operator.label === operatorFromInput)) {
            selectedFilters.operators.push({ value: 0, label: operatorFromInput });
        }

        const _ = selectedFilters.operators.map((currentOperator) => {
            const foundOperator = operators.find((operator) => operator.name === currentOperator.label);
            if (foundOperator) {
                requestOperators[foundOperator.id] = foundOperator.name;
            }
        })!

        const model = {
            name: currentName!,
            roomIds: selectedFilters.rooms.map((currentRoom) => rooms.find((room) => room.name === currentRoom.label)!.id)!,
            operators: requestOperators,
            contacts: currentContacts!
        };

        await createOperatorDepartment(model);
    }

    return (
        <Form formHeader={'Создание операторской'} path={['Операторская']} setCurrentPage={setCurrentPage} onSave={handleSaveButtonClick}>
            <FormField fieldName={'Название операторской (обязательно)'}>
                <InputText placeholder={'Введите название операторской'} value={currentName} onChange={(v: any) => handleNameChange(v.target.value)}/>
            </FormField>

            <FormField fieldName={'Контакты'}>
                <Textarea placeholder={'Введите контакты, по которым можно будет связаться с операторской'} onChange={(e: any) => handleContactsChange(e.target.value)}/>
            </FormField>

            <FormField fieldName={'Аудитории'}>
                <Multiselect className={'roomsSelect'} options={[
                    ...rooms?.map((room, index) => {
                        return { label: room.name, value: index + 1 }
                    })]} placeholder={'Выберите аудитории операторской'} values={selectedFilters.rooms} setValues={(e: SelectValue) => {handleOnFiltersChange(e, 'rooms')}} isSearchable/>
            </FormField>

            <FormField fieldName={'Добавьте операторов'}>
                <Multiselect className={'operatorsSelect'} options={[
                    ...operators?.map((operator, index) => {
                        return { label: operator.name, value: index + 1 }
                    })]} placeholder={'Введите ФИО оператора'} values={selectedFilters.operators} setValues={(e: SelectValue) => {handleOnFiltersChange(e, 'operators')}} isSearchable/>
            </FormField>

            <Table headers={headers}>
                {tableRows}
            </Table>
        </Form>
    )
}