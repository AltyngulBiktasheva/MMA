import {FC, useState} from "react";
import {TreeView, Button, InputText} from "urfu-ui-kit-react";
import {Form} from "../../components/Form/Form.tsx";
import {FormField} from "../../components/Form/FormField/FormField.tsx";
import {CurrentPage, Nullable} from "../../types/types.ts";
import {Table} from "../../components/Table/Table.tsx";
import {RESPONSIBLE_PERSONS_CREATE_PAGE_TABLE_HEADERS} from "../../constants/tableHeaders/tableHeaders.tsx";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader.tsx";
import {TableRow} from "../../components/Table/TableRow/TableRow.tsx";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn.tsx";

const options = [
    {
        id: 1,
        parentId: null,
        title: 'Корневая папка 1'
    },
    {
        id: 2,
        parentId: 1,
        title: 'Подпапка 1.1'
    },
    {
        id: 3,
        parentId: 1,
        title: 'Подпапка 1.2'
    },
    {
        id: 4,
        parentId: 2,
        title: 'Файл 1.1.1'
    },
    {
        id: 5,
        parentId: 2,
        title: 'Файл 1.1.2'
    },
    {
        id: 6,
        parentId: null,
        title: 'Корневая папка 2'
    },
    {
        id: 7,
        parentId: 6,
        title: 'Подпапка 2.1'
    },
    {
        id: 8,
        parentId: 7,
        title: 'Файл 2.1.1'
    }
];

type Option = {
    id: number;
    parentId: Nullable<number>;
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

export const ResponsiblePersonsCreateForm: FC<ResponsiblePersonsCreateFormProps> = ({setCurrentPage}) => {
    const [option, setOption] = useState<Nullable<Option>>(null);
    const [employees, setEmployees] = useState<Employee[]>([]);

    const tableRows = employees.map((employee, index) => (
        <TableRow key={employee.id}>
            <TableColumn content={index + 1} className={'num'}/>
            <TableColumn className={'minWidth250'}>
                <InputText
                    placeholder={'Введите ФИО сотрудника'}
                    value={employee.name}
                    onChange={(v: any) => handleEmployeeChange(v.target.value, employee.id)}
                />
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
        setEmployees(employees.filter((e) => e.id !== id));
    }

    const handleOptionChange = (value: Option) => {
        setOption(value);
    };

    const handleOptionClear = () => {
        setOption(null)
    }

    const handleFormSave = () => {

    }

    return (
        <Form formHeader={'Добавление ответственных за институт'} path={['Ответственные за институт']} onSave={handleFormSave} setCurrentPage={setCurrentPage}>
            <FormField fieldName={'Институт или подразделение (обязательно)'}>
                <TreeView data={options} placeholder={'Введите название института или подразделения'} isClearable isSearchable onClick={handleOptionChange} onDelete={handleOptionClear} value={option?.title} className={'fillContainer'}/>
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