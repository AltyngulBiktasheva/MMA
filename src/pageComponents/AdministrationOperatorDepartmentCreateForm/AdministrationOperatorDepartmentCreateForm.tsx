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
import {
    OperatorDepartmentModel,
} from "../../types/apiTypes.ts";
import {
    createOperatorDepartmentPatch,
    mapFormValuesToRequestModel,
    mapToFormValues,
} from "./utils.ts";
import {Operation} from "fast-json-patch";

interface Props {
    editPage?: boolean;
    currentOperatorDepartment?: Nullable<OperatorDepartmentModel>;
}

export type FormValues = {
    name: Nullable<string>;
    rooms: Nullable<SelectValue[]>;
    operators: Nullable<SelectValue[]>;
    contacts: Nullable<string>;
}

const defaultFormValues = {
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
    const navigate = useNavigate();
    const [selectedFormValues, setSelectedFormValues] = useState<FormValues>(defaultFormValues);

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
        updateOperatorDepartment,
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

        if (currentOperatorDepartment) {
            setSelectedFormValues(mapToFormValues(currentOperatorDepartment, roomsList.data));
        }
    }, [roomsList.data]);

    useEffect(() => {
        if (!operatorsList.data) return;

        const preparedOperators = operatorsList.data.map((operator) => ({
            name: operator.fullName,
            id: operator.userId,
        }));

        setOperators(mapToSelectValue(preparedOperators));
    }, [operatorsList]);

    const tableRows = selectedFormValues.operators?.map((op, index) => {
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
        const newOperators = selectedFormValues.operators?.filter((operator) => operator.value !== id);
        setSelectedFormValues((prevState) => ({...prevState, operators: newOperators || null}));
    }

    const handleFormChange = (key: FormKeys, value: Nullable<SelectValue[] | SelectValue | string>) => {
        setSelectedFormValues((prevState) => ({...prevState, [key]: value}));
    }

    const handleSaveButtonClick = async () => {
        if (!selectedFormValues.rooms) {
            alert('Выберите аудитории');
            return;
        }

        if (!selectedFormValues.operators) {
            alert('Выберите операторов');
            return;
        }

        try {
            if (editPage && currentOperatorDepartment) {
                const patching: Operation[] = createOperatorDepartmentPatch(
                    currentOperatorDepartment,
                    selectedFormValues
                );

                if (patching.length === 0) {
                    alert('Нет изменений для сохранения');
                    return;
                }

                await updateOperatorDepartment(currentOperatorDepartment.id, patching);
            } else {
                const model = mapFormValuesToRequestModel(selectedFormValues);
                await createOperatorDepartment(model);
            }

            navigate(AppRoutes.OPERATOR_DEPARTMENTS);
        } catch (error) {
            console.error('Ошибка при сохранении операторской:', error);
            alert('Произошла ошибка при сохранении');
        }
    }

    return (
        <Form formHeader={`${editPage ? 'Редактирование' : 'Добавление'} операторской`} path={['Операторская']}
              onSave={handleSaveButtonClick}>
            <FormField fieldName={'Название операторской (обязательно)'}>
                <InputText
                    placeholder={'Введите название операторской'}
                    value={selectedFormValues.name || ''}
                    onChange={(v: any) => handleFormChange('name', v.target.value)}
                />
            </FormField>

            <FormField fieldName={'Контакты'}>
                <Textarea
                    value={selectedFormValues.contacts || ''}
                    placeholder={'Введите контакты, по которым можно будет связаться с операторской'}
                    onChange={(e: any) => handleFormChange('contacts', e.target.value)}
                />
            </FormField>

            {!editPage && (
                <FormField fieldName={'Аудитории'}>
                    <Multiselect
                        className={'roomsSelect'}
                        options={rooms}
                        placeholder={'Выберите аудитории операторской'}
                        values={selectedFormValues.rooms || []}
                        setValues={(e: SelectValue) => handleFormChange('rooms', e)}
                        isSearchable
                    />
                </FormField>
            )}

            <FormField fieldName={'Добавьте операторов'}>
                <Multiselect
                    className={'operatorsSelect'}
                    options={operators}
                    placeholder={'Введите ФИО оператора'}
                    values={selectedFormValues.operators || []}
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