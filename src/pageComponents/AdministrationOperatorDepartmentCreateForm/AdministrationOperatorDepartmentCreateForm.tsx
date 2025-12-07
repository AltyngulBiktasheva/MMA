import {FC, useState} from "react";
import {Form} from "../../components/Form/Form";
import {FormField} from "../../components/Form/FormField/FormField";
import {Input} from "../../components/ActionComponents/Input/Input";
import {Textarea} from "../../components/ActionComponents/Textarea/Textarea";
import {Select} from "../../components/ActionComponents/Select/Select";
import {Table} from "../../components/Table/Table";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader";
import {ADMINISTRATION_OPERATOR_DEPARTMENT_FILTER_TABLE_HEADERS} from "../../constants/tableHeaders/tableHeaders";
import {TableRow} from "../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn";

const audiences = [
    {
        label: '0',
        value: 'Не выбрано'
    },
    {
        label: '0',
        value: 'audience1'
    },
    {
        label: '0',
        value: 'audience2'
    },
    {
        label: '0',
        value: 'audience3'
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

export const AdministrationOperatorDepartmentCreateForm: FC = () => {
    const [operators, setOperators] = useState<Operator[]>([]);
    const [operator, setOperator] = useState<Operator>({name: '', email: '', id: ''});

    const tableRows = operators.map((op, index) =>
        <TableRow key={op.name}>
            <TableColumn content={index + 1} sticky className={'num'}/>
            <TableColumn content={op.name} className={'minWidth250'}/>
            <TableColumn content={op.email} className={'width250'}/>
            <TableColumn content={'Удалить'} className={'width100 clr-blue-main pointer'} onClick={() => handleOnClick(op.id)}/>
        </TableRow>
    )

    const handleOnClick = (id: string) => {
        setOperators(prevState => prevState.filter((op) => op.id !== id))
    }

    const handleOnChange = (value: string) => {
        setOperator(prevState => ({...prevState, name: value}));
    }

    const handleOnMouseLeave = () => {
        const id = crypto.randomUUID();
        const email = `${id}@gmail.com`;

        setOperators(prevState => [...prevState, {...operator, email, id}]);
    };

    return (
        <Form formHeader={'Создание операторской'} path={['Операторская']}>
            <FormField fieldName={'Название операторской (обязательно)'}>
                <Input placeholder={'Введите название операторской'}/>
            </FormField>

            <FormField fieldName={'Контакты'}>
                <Textarea placeholder={'Введите контакты, по которым можно будет связаться с операторской'}/>
            </FormField>

            <FormField fieldName={'Аудитории'}>
                <Select placeholder={'Выберите аудитории операторской'} items={audiences}/>
            </FormField>

            <FormField fieldName={'Добавьте оператора'}>
                <Input placeholder={'Введите ФИО оператора'} onValueChange={handleOnChange} onMouseLeave={handleOnMouseLeave}/>
            </FormField>

            <Table headers={headers}>
                {tableRows}
            </Table>
        </Form>
    )
}