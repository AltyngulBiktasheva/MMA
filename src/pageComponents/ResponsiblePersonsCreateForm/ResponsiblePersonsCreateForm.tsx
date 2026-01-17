import {FC, useEffect, useState} from "react";
import {TreeView, Button, SearchSelect} from "urfu-ui-kit-react";
import {Form} from "../../components/Form/Form.tsx";
import {FormField} from "../../components/Form/FormField/FormField.tsx";
import {CurrentPage, Nullable, Option, SelectValue} from "../../types/types.ts";
import {Table} from "../../components/Table/Table.tsx";
import {RESPONSIBLE_PERSONS_CREATE_PAGE_TABLE_HEADERS} from "../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader.tsx";
import {TableRow} from "../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn.tsx";
import {useInstituteCoordinators} from '../../hooks/hooks.ts';
import {InstituteDepartmentResponseDto, LkEmployeeDto} from '../../types/apiTypes.ts';

const headers = RESPONSIBLE_PERSONS_CREATE_PAGE_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
))

type EmployeeRow = {
    id: string;
    name: string;
    selectedEmployee?: LkEmployeeDto; // Добавляем поле для выбранного сотрудника
}

interface ResponsiblePersonsCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const ResponsiblePersonsCreateForm: FC<ResponsiblePersonsCreateFormProps> = ({setCurrentPage}) => {
    const [employeeRows, setEmployeeRows] = useState<EmployeeRow[]>([]);
    const [employees, setEmployees] = useState<LkEmployeeDto[]>([]); // Это массив!
    const [option, setOption] = useState<Nullable<Option>>(null);

    const [responsibleList, setResponsibleList] = useState<LkEmployeeDto[]>([]);
    const [departmentList, setDepartmentList] = useState<InstituteDepartmentResponseDto[]>([]);
    const preparedDepartments = departmentList.map((department) => {
        return { id: department.id, title: department.instituteName, parentId: department.parentId }
    })

    const {
        getDepartmentsList,
        getResponsibleList,
        createInstituteCoordinator,
    } = useInstituteCoordinators();

    useEffect(() => {
        const fetchDepartments = async () => {
            const departments = await getDepartmentsList();
            if (departments.length > 0) setDepartmentList(departments);
        };
        const fetchResponsible = async () => {
            const responsible = await getResponsibleList();
            if (responsible.length > 0) setResponsibleList(responsible);
        };

        fetchDepartments();
        fetchResponsible();

        return () => {};
    }, [getDepartmentsList, getResponsibleList]);

    const handleEmployeeAdd = () => {
        setEmployeeRows((prevState) => ([
            ...prevState,
            {name: '', id: crypto.randomUUID()}
        ]));

        console.log(departmentList, responsibleList);
    }

    const handleOnFiltersChange = (value: SelectValue, rowId: string) => {
        const employee = responsibleList.find((curr) => curr.fullName === value.label);

        if (!employee) return;

        // Обновляем общий список сотрудников
        setEmployees((prevState) => {
            // Проверяем, нет ли уже такого сотрудника
            if (prevState.some(emp => emp.userId === employee.userId)) {
                return prevState;
            }
            return [...prevState, employee];
        });

        // Обновляем строку таблицы
        setEmployeeRows((prevState) =>
            prevState.map(row =>
                row.id === rowId
                    ? {...row, selectedEmployee: employee, name: employee.fullName}
                    : row
            )
        );
    }

    const handleEmployeeDelete = (id: string) => {
        // Удаляем из rows
        setEmployeeRows(prevState => prevState.filter((e) => e.id !== id));

        // Удаляем из общего списка сотрудников
        const rowToDelete = employeeRows.find((e) => e.id === id);
        if (rowToDelete?.selectedEmployee) {
            setEmployees(prevState =>
                prevState.filter(emp => emp.userId !== rowToDelete.selectedEmployee?.userId)
            );
        }
    }

    const handleOptionChange = (value: Option) => setOption(value);

    const handleOptionClear = () => setOption(null);

    const handleFormSave = async () => {
        if (!option) {
            alert('Выберите институт или подразделение');
            return;
        }

        const model = {
            instituteId: option.id,
            coordinators: employees.map((emp) => ({
                id: emp.userId,
                fullName: emp.fullName
            }))
        }

        console.log(model);
        await createInstituteCoordinator(model);
    }

    const tableRows = employeeRows.map((employeeRow, index) => {
        // Фильтруем доступных сотрудников
        const selectOptions = responsibleList
            ?.filter(responsible =>
                // Исключаем уже выбранных сотрудников
                !employees.some(emp => emp.userId === responsible.userId)
            )
            .map((responsible) => ({
                label: responsible.fullName,
                value: String(responsible.userId) // Преобразуем в строку
            }));

        return (
            <TableRow key={employeeRow.id}>
                <TableColumn content={index + 1} className={'num'}/>
                <TableColumn className={'minWidth250'}>
                    <SearchSelect
                        options={selectOptions || []}
                        placeholder={'Введите ФИО сотрудника'}
                        onChange={(e: SelectValue) => handleOnFiltersChange(e, employeeRow.id)}
                        value={employeeRow.selectedEmployee ? {
                            label: employeeRow.selectedEmployee.fullName,
                            value: String(employeeRow.selectedEmployee.userId)
                        } : null}
                    />
                </TableColumn>
                <TableColumn className={'cross'} onClick={() => handleEmployeeDelete(employeeRow.id)}>
                    <i className="u-icon icon-cross clr-red-60"></i>
                </TableColumn>
            </TableRow>
        )
    })

    return (
        <Form
            formHeader={'Добавление ответственных за институт'}
            path={['Ответственные за институт']}
            onSave={handleFormSave}
            setCurrentPage={setCurrentPage}
        >
            <FormField fieldName={'Институт или подразделение (обязательно)'}>
                <TreeView
                    data={preparedDepartments}
                    value={option?.title}
                    onClick={handleOptionChange}
                    onDelete={handleOptionClear}
                    placeholder={'Введите название института или подразделения'}
                    isClearable
                    isSearchable
                    className={'fillContainer'}/>
            </FormField>

            <FormField fieldName={''}>
                <Button variant={'outline'} onClick={handleEmployeeAdd}>Добавить сотрудника</Button>
            </FormField>

            <Table headers={headers}>
                {tableRows}
            </Table>
        </Form>
    )
}