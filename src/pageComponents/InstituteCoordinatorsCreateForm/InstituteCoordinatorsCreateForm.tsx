import {FC, useEffect, useState} from "react";
import { v4 as uuidv4 } from 'uuid';
import {TreeView, Button, SearchSelect} from "urfu-ui-kit-react";
import {Form} from "../../components/Form/Form.tsx";
import {FormField} from "../../components/Form/FormField/FormField.tsx";
import {Nullable, Option, SelectValue} from "../../types/types.ts";
import {Table} from "../../components/Table/Table.tsx";
import {INSTITUTE_COORDINATORS_CREATE_PAGE_TABLE_HEADERS} from "../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader.tsx";
import {TableRow} from "../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn.tsx";
import {
    InstituteCoordinatorEmployeeModel, InstituteCoordinatorModel,
    InstituteDepartmentResponseModel,
} from '../../types/apiTypes.ts';
import {useNavigate} from "react-router-dom";
import {AppRoutes} from "../../constants/routes/enums.ts";
import {useAppContext} from "../../contexts/AppContext.tsx";
import {mapToEmployeeRows, mapToEmployees, mapToOption} from "./utils.ts";

const headers = INSTITUTE_COORDINATORS_CREATE_PAGE_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
))

export type EmployeeRow = {
    id: string;
    name: string;
    selectedEmployee?: InstituteCoordinatorEmployeeModel;
}

interface Props {
    editPage?: boolean;
    currentInstituteCoordinator?: InstituteCoordinatorModel;
}

export const InstituteCoordinatorsCreateForm: FC<Props> = ({editPage, currentInstituteCoordinator}) => {
    console.log(editPage, currentInstituteCoordinator);

    const navigate = useNavigate();

    const [departments, setDepartments] = useState<InstituteDepartmentResponseModel[]>([]);
    const preparedDepartments = departments.map((department) => {
        return { id: department.id, title: department.instituteName, parentId: department.parentId }
    })

    const [employeeRows, setEmployeeRows] = useState<EmployeeRow[]>(
        currentInstituteCoordinator ? mapToEmployeeRows(currentInstituteCoordinator) : []
    );
    const [employees, setEmployees] = useState<InstituteCoordinatorEmployeeModel[]>([]);
    const [option, setOption] = useState<Nullable<Option>>(null);

    const [instituteCoordinatorsList, setInstituteCoordinatorsList] = useState<InstituteCoordinatorEmployeeModel[]>(
        currentInstituteCoordinator
            ? mapToEmployees(currentInstituteCoordinator)
            : []
    );


    const {instituteCoordinators} = useAppContext();
    const {
        departmentsList,
        responsibleList,
        fetchResponsibleList,
        fetchDepartmentsList,
        createInstituteCoordinator,
    } = instituteCoordinators;

    useEffect(() => {
        if (!departmentsList.data) {
            setDepartments([]);
        } else {
            setDepartments(departmentsList.data);
        }

        setOption(
            currentInstituteCoordinator
                ? mapToOption(departments, currentInstituteCoordinator)
                : null
        )
    }, [departmentsList]);

    useEffect(() => {
        if (!responsibleList.data) {
            setInstituteCoordinatorsList([]);
        } else {
            setInstituteCoordinatorsList(responsibleList.data);
        }
    }, [responsibleList]);

    useEffect(() => {
        fetchDepartmentsList();
        fetchResponsibleList();
    }, []);

    const handleEmployeeAdd = () => {
        setEmployeeRows((prevState) => ([
            ...prevState,
            {name: '', id: uuidv4()}
        ]));

        console.log(departments, instituteCoordinatorsList);
    }

    const handleOnFiltersChange = (value: SelectValue, rowId: string) => {
        const employee = instituteCoordinatorsList.find((curr) => curr.fullName === value.label);

        if (!employee) return;

        setEmployees((prevState) => {
            if (prevState.some(emp => emp.userId === employee.userId)) {
                return prevState;
            }
            return [...prevState, employee];
        });

        setEmployeeRows((prevState) =>
            prevState.map(row =>
                row.id === rowId
                    ? {...row, selectedEmployee: employee, name: employee.fullName}
                    : row
            )
        );
    }

    const handleEmployeeDelete = (id: string) => {
        setEmployeeRows(prevState => prevState.filter((e) => e.id !== id));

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

        await createInstituteCoordinator(model);
        navigate(AppRoutes.INSTITUTE_COORDINATORS);
    }

    const tableRows = employeeRows.map((employeeRow, index) => {
        const selectOptions = instituteCoordinatorsList
            ?.filter(responsible =>
                !employees.some(emp => emp.userId === responsible.userId)
            )
            .map((responsible) => ({
                label: responsible.fullName,
                value: String(responsible.userId)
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
                        portalOn
                    />
                </TableColumn>
                <TableColumn className={'cross'} onClick={() => handleEmployeeDelete(employeeRow.id)}>
                    <i className="u-icon icon-cross clr-red-60"></i>
                </TableColumn>
            </TableRow>
        )
    })

    useEffect(() => {
        console.log(option);
    }, [option]);

    return (
        <Form
            formHeader={'Добавление ответственных за институт'}
            path={['Ответственные за институт']}
            onSave={handleFormSave}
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