import {FC, useEffect, useState} from "react";
import {TreeView, Button, SearchSelect} from "urfu-ui-kit-react";
import {Form} from "../../components/Form/Form.tsx";
import {FormField} from "../../components/Form/FormField/FormField.tsx";
import {CurrentPage, Nullable, SelectValue} from "../../types/types.ts";
import {Table} from "../../components/Table/Table.tsx";
import {RESPONSIBLE_PERSONS_CREATE_PAGE_TABLE_HEADERS} from "../../constants/tableHeaders/tableHeaders.tsx";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader.tsx";
import {TableRow} from "../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn.tsx";
import {useInstituteCoordinators} from '../../hooks/hooks.ts';
import {InstituteDepartmentResponseDto, LkEmployeeDto} from '../../types/apiTypes.ts';

type Option = {
    id: string;
    parentId: string | null;
    title: string;
}

const headers = RESPONSIBLE_PERSONS_CREATE_PAGE_TABLE_HEADERS.map((header) => (
    <TableHeader
        key={header.headerName}
        {...header}
    />
))

type Employee = {
    id: string;
    name: string;
}

interface ResponsiblePersonsCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}


type FilterType = {
    employee: LkEmployeeDto[];
}

type FilterKey = keyof FilterType;

export const ResponsiblePersonsCreateForm: FC<ResponsiblePersonsCreateFormProps> = ({setCurrentPage}) => {
    const [option, setOption] = useState<Nullable<Option>>(null);
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [departments, setDepartments] = useState<InstituteDepartmentResponseDto[]>([]);
    const [responsible, setResponsible] = useState<LkEmployeeDto[]>([]);

    const [selectedFilters, setSelectedFilters] = useState<FilterType>({ employee: [] });
    const [currentInstituteId, setCurrentInstituteId] = useState<string | null>(null);

    const {
        getDepartmentsList,
        getResponsibleList,
        createInstituteCoordinator,
    } = useInstituteCoordinators();

    const handleOnFiltersChange = (value: SelectValue, key: FilterKey) => {
        const employee = responsible.find((curr) => curr.fullName === value.label)!;
        setSelectedFilters((prevState) => ({...prevState, [key]: [...selectedFilters.employee, employee]}));
    }

    const tableRows = employees.map((employee, index) => (
        <TableRow key={employee.id}>
            <TableColumn content={index + 1} className={'num'}/>
            <TableColumn className={'minWidth250'}>
                <SearchSelect options={[
                    ...responsible?.filter((responsible) => !selectedFilters.employee.find((curr) => curr.userId === responsible.userId))
                        .map((responsible, index) => {
                        return { label: responsible.fullName, value: index + 1 }
                    })]} placeholder={'Введите ФИО сотрудника'} onChange={(e: SelectValue) => {handleOnFiltersChange(e, 'employee')}}/>
            </TableColumn>
            <TableColumn className={'cross'} onClick={() => handleEmployeeDelete(employee.id)}>
                <i className="u-icon icon-cross clr-red-60"></i>
            </TableColumn>
        </TableRow>
    ))

    const handleEmployeeChange = (value: string, id: string) => {
        const newEmployees = employees.map((employee) =>
            employee.id === id ? {...employee, name: value} : employee
        );

        setEmployees(newEmployees);
    };

    const handleEmployeeAdd = () => {
        setEmployees((prevState) => ([...prevState, {name: '', id: crypto.randomUUID()}]));
    }

    const handleEmployeeDelete = (id: string) => {
        const toDelete = employees.find((e) => e.id === id);
        const indexToDelete = employees.indexOf(toDelete!)
        setEmployees(employees.filter((e) => e.id !== id));
        setSelectedFilters((prevState) => ({...prevState, ['employee']: selectedFilters.employee.splice(indexToDelete, 1)}))
    }

    const handleOptionChange = (value: Option) => {
        setOption(value);
    };

    const handleOptionClear = () => {
        setOption(null)
    }

    const handleFormSave = async () => {
        const model = {
            instituteId: option!.id,
            coordinators: selectedFilters.employee.map((emp) => {
                return { id: emp.userId, fullName: emp.fullName }
            })
        }
        await createInstituteCoordinator(model);
    }

    useEffect(() => {
        const fetchDepartments = async () => {
            const departments = await getDepartmentsList();
            if (departments.length > 0) { setDepartments(departments); }
        };
        const fetchResponsible = async () => {
            const responsible = await getResponsibleList();
            if (responsible.length > 0) { setResponsible(responsible); }
        };

        fetchDepartments();
        fetchResponsible();

        return () => {};
    }, [getDepartmentsList, getResponsibleList]);

    return (
        <Form formHeader={'Добавление ответственных за институт'} path={['Ответственные за институт']} onSave={handleFormSave} setCurrentPage={setCurrentPage}>
            <FormField fieldName={'Институт или подразделение (обязательно)'}>
                <TreeView data={departments.map((department) => {
                    return { id: department.id, title: department.instituteName, parentId: department.parentId }
                })} placeholder={'Введите название института или подразделения'} isClearable isSearchable onClick={handleOptionChange} onDelete={handleOptionClear} value={option?.title} className={'fillContainer'}/>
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