import {FC, useState} from "react";
import {Form} from "../../components/Form/Form";
import {FormField} from "../../components/Form/FormField/FormField";
import {Input} from "../../components/ActionComponents/Input/Input";
import {Checkbox} from "../../components/ActionComponents/Checkbox/Checkbox";
import {Table} from "../../components/Table/Table";
import {TableRow} from "../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn";
import {
    EQUIPMENT_TYPE_FILTER_TABLE_HEADERS
} from "../../constants/tableHeaders/tableHeaders";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader";

type Parameter = {
    name: string;
    isRequired: boolean;
    id: string;
}

const headers = EQUIPMENT_TYPE_FILTER_TABLE_HEADERS.map((header) =>
    <TableHeader
        key={header.headerName}
        {...header}
    />
)

export const EquipmentTypeCreateForm: FC = () => {
    const [parameters, setParameters] = useState<Parameter[]>([]);
    const [parameter, setParameter] = useState<Parameter>({name: '', isRequired: false, id: ''});

    const tableRows = parameters.map((op, index) =>
        <TableRow key={op.id}>
            <TableColumn content={index + 1} sticky className={'num'}/>
            <TableColumn content={op.name} className={'minWidth250'}/>
            <TableColumn className={'width100 centered'}>
                <Checkbox
                    checked={op.isRequired}
                    onValueChange={() => handleCheckboxChange(op.id)}
                />
            </TableColumn>
            <TableColumn className={'cross clr-blue-main pointer centered'} onClick={() => handleDelete(op.id)}>
                <i className="u-icon icon-cross clr-red-60"></i>
            </TableColumn>
        </TableRow>
    )

    const handleCheckboxChange = (id: string) => {
        setParameters(prev => prev.map((p) => {
            if (p.id !== id) return p

            return {...p, isRequired: !p.isRequired}
        }));
    }

    const handleDelete = (id: string) => {
        setParameters(parameters.filter((p) => p.id !== id))
    }

    const handleParameterChange = (value: string) => {
        setParameter({...parameter, name: value});
    }

    const handleParameterSave = () => {
        if (parameter.name.trim()) {
            setParameters([...parameters, {...parameter, id: crypto.randomUUID()}])
            setParameter({name: '', isRequired: false, id: ''});
        }
    }

    return (
        <Form formHeader={'Добавление типа оборудования'} path={['Тип оборудования']}>
            <FormField fieldName={'Название оборудования (обязательно)'}>
                <Input placeholder={'Введите название оборудования'} />
            </FormField>

            <FormField fieldName={'Публиковать на портале УрФУ'} horizontal>
                <Checkbox />
            </FormField>

            <Table headers={headers}>
                {tableRows}

                <TableRow key={'empty'}>
                    <TableColumn content={parameters.length + 1} sticky className={'num'}/>
                    <TableColumn className={'minWidth250'}>
                        <Input
                            placeholder={'Введите название параметра'}
                            onValueChange={handleParameterChange}
                            onMouseLeave={handleParameterSave}
                        />
                    </TableColumn>
                </TableRow>
            </Table>
        </Form>
    )
}