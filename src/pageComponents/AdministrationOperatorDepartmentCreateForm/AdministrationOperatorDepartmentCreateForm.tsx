import {FC, useState} from "react";
import {SearchSelect, Select, InputText, Textarea} from "urfu-ui-kit-react";
import {Form} from "../../components/Form/Form";
import {FormField} from "../../components/Form/FormField/FormField";
import {Table} from "../../components/Table/Table";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader";
import {ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_TABLE_HEADERS} from "../../constants/tableHeaders/tableHeaders";
import {TableRow} from "../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn";
import {CurrentPage, SelectValue} from "../../types/types.ts";

const audiences = [
    {
        label: 'Какой-то чел',
        value: 0
    },
    {
        label: 'Очень крутой чел',
        value: 1
    },
    {
        label: 'Чел с большой буквы',
        value: 2
    },
    {
        label: 'чел с маленькой буквы',
        value: 3
    },
]

type Operator = {
    name: string,
    email: string,
    id: string;
}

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
    const [operators, setOperators] = useState<Operator[]>([]);
    // const [operator, setOperator] = useState<Operator>({name: '', email: '', id: ''});

    const tableRows = operators.map((op, index) =>
        <TableRow key={op.name}>
            <TableColumn content={index + 1} sticky className={'num'}/>
            <TableColumn content={op.name} className={'minWidth250'}/>
            <TableColumn content={op.email} className={'width250'}/>
            <TableColumn className={'cross pointer'} onClick={() => handleOnClick(op.id)}>
                <i className="u-icon icon-cross clr-red-60"></i>
            </TableColumn>
        </TableRow>
    )

    const handleOnClick = (id: string) => {
        setOperators(prevState => prevState.filter((op) => op.id !== id))
    }

    const handleOnOperatorsChange = (value: SelectValue) => {
        const id = crypto.randomUUID();
        const email = `${id}@gmail.com`;

        setOperators(prevState => [...prevState, {name: value.label, email, id}]);
    };

    return (
        <Form formHeader={'Создание операторской'} path={['Операторская']} setCurrentPage={setCurrentPage}>
            <FormField fieldName={'Название операторской (обязательно)'}>
                <InputText placeholder={'Введите название операторской'}/>
            </FormField>

            <FormField fieldName={'Контакты'}>
                <Textarea placeholder={'Введите контакты, по которым можно будет связаться с операторской'}/>
            </FormField>

            <FormField fieldName={'Аудитории'}>
                <Select placeholder={'Выберите аудитории операторской'} options={audiences}/>
            </FormField>

            <FormField fieldName={'Добавьте оператора'}>
                <SearchSelect placeholder={'Введите ФИО оператора'} onChange={handleOnOperatorsChange} options={audiences}/>
            </FormField>

            <Table headers={headers}>
                {tableRows}
            </Table>
        </Form>
    )
}