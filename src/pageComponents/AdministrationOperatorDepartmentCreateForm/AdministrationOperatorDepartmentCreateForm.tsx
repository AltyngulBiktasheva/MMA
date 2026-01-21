import {FC, useEffect, useState} from "react";
import {Multiselect, InputText, Textarea} from "urfu-ui-kit-react";
import {Form} from "../../components/Form/Form";
import {FormField} from "../../components/Form/FormField/FormField";
import {Table} from "../../components/Table/Table";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader";
import {ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_TABLE_HEADERS} from "../../constants/tableHeaders/tableHeaders.ts";
import {TableRow} from "../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn";
import {Nullable, SelectValue} from "../../types/types.ts";
import {useOperatorDepartments, useRooms} from '../../store/hooks.ts';
import {mapToSelectValue} from "../EquipmentRegistry/EquipmentRegistryFilterForm/utils.ts";
import {useNavigate} from "react-router-dom";
import {AppRoutes} from "../../constants/routes/enums.ts";
import {OperatorDepartmentModel} from "../../types/apiTypes.ts";

interface Props {
    editPage?: boolean;
    currentOperatorDepartment?: Nullable<OperatorDepartmentModel>;
}

type FormValues = {
    name: Nullable<string>;
    rooms: Nullable<SelectValue[]>;
    operators: Nullable<SelectValue[]>;
    contacts: Nullable<string>;
}

const defaultFilterValues = {
    name: null,
    rooms: null,
    operators: null,
    contacts: null,
}

type FormKeys = keyof FormValues;

const headers = ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_TABLE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const AdministrationOperatorDepartmentCreateForm: FC<Props> = ({editPage, currentOperatorDepartment}) => {
    console.log(editPage, currentOperatorDepartment);

    const navigate = useNavigate();
    const [selectedFilters, setSelectedFilters] = useState<FormValues>(defaultFilterValues);

    const [rooms, setRooms] = useState<SelectValue[]>([]);
    const [operators, setOperators] = useState<SelectValue[]>([]);

    const {
        roomsList,
        fetchRooms,
    } = useRooms();
    const {
        operatorsList,
        createOperatorDepartment,
        fetchOperatorsList,
    } = useOperatorDepartments();

    useEffect(() => {
        fetchRooms({
            page: 1,
            pageSize: 100,
            filter: null,
        });
        fetchOperatorsList();
    }, []);

    useEffect(() => {
        if (!roomsList.data) return;
        setRooms(mapToSelectValue(roomsList.data.filter(x => x.operatorDepartmentId === null)));
    }, [roomsList]);

    useEffect(() => {
        if (!operatorsList.data) return;

        const preparedOperators = operatorsList.data.map((operator) => ({
            name: operator.fullName,
            id: operator.userId,
        }));

        setOperators(mapToSelectValue(preparedOperators));
    }, [operatorsList]);

    const tableRows = selectedFilters.operators?.map((op, index) => {
        if (!operatorsList.data) return;

        const foundOperator = operatorsList.data.find((operator) => op.label === operator.fullName)!;

        return (
            <TableRow key={foundOperator.fullName}>
                <TableColumn content={index + 1} sticky className={'num'}/>
                <TableColumn content={foundOperator.fullName} className={'minWidth250'}/>
                <TableColumn content={foundOperator.email} className={'width250'}/>
                <TableColumn className={'cross pointer'} onClick={() => handleOnOperatorDelete(foundOperator.userId)}>
                    <i className="u-icon icon-cross clr-red-60"></i>
                </TableColumn>
            </TableRow>
        )
    })

    const handleOnOperatorDelete = (id: string) => {
        const newOperators = selectedFilters.operators?.filter((operator) => operator.value !== id);
        setSelectedFilters((prevState) => ({...prevState, operators: newOperators || null}));
    }

    const handleFormChange = (key: FormKeys, value: Nullable<SelectValue[] | SelectValue | string>) => {
        setSelectedFilters((prevState) => ({...prevState, [key]: value}));
    }

    const handleSaveButtonClick = async () => {
        if (!selectedFilters.rooms) {
            alert('Выберите аудитории');
            return;
        }

        if (!selectedFilters.operators) {
            alert('Выберите операторов');
            return;
        }

        const preparedRooms = selectedFilters.rooms.map((room) => room.value);
        let preparedOperators = selectedFilters.operators.reduce((acc, item) => {
            acc[item.value] = item.label;
            return acc;
        }, {} as Record<string, string>);

        const model = {
            name: selectedFilters.name || '',
            roomIds: preparedRooms,
            operators: preparedOperators,
            contacts: selectedFilters.contacts || ''
        };

        await createOperatorDepartment(model);
        navigate(AppRoutes.OPERATOR_DEPARTMENTS);
    }

    return (
        <Form formHeader={'Создание операторской'} path={['Операторская']} onSave={handleSaveButtonClick}>
            <FormField fieldName={'Название операторской (обязательно)'}>
                <InputText
                    placeholder={'Введите название операторской'}
                    value={selectedFilters.name || ''}
                    onChange={(v: any) => handleFormChange('name', v.target.value)}
                />
            </FormField>

            <FormField fieldName={'Контакты'}>
                <Textarea
                    value={selectedFilters.contacts || ''}
                    placeholder={'Введите контакты, по которым можно будет связаться с операторской'}
                    onChange={(e: any) => handleFormChange('contacts', e.target.value)}
                />
            </FormField>

            <FormField fieldName={'Аудитории'}>
                <Multiselect
                    className={'roomsSelect'}
                    options={rooms}
                    placeholder={'Выберите аудитории операторской'}
                    values={selectedFilters.rooms || []}
                    setValues={(e: SelectValue) => handleFormChange('rooms', e)}
                    isSearchable
                />
            </FormField>

            <FormField fieldName={'Добавьте операторов'}>
                <Multiselect
                    className={'operatorsSelect'}
                    options={operators}
                    placeholder={'Введите ФИО оператора'}
                    values={selectedFilters.operators || []}
                    setValues={(e: SelectValue) => handleFormChange('operators', e)}
                    isSearchable
                />
            </FormField>

            <Table headers={headers}>
                {tableRows}
            </Table>
        </Form>
    )
}