import {FC, useState} from "react";
import { v4 as uuidv4 } from 'uuid';
import {Checkbox, InputText, Button} from "urfu-ui-kit-react";
import {Form} from "../../components/Form/Form";
import {FormField} from "../../components/Form/FormField/FormField";
import {Table} from "../../components/Table/Table";
import {TableRow} from "../../components/Table/TableRow/TableRow";
import {TableColumn} from "../../components/Table/TableColumn/TableColumn";
import {
    EQUIPMENT_TYPE_FILTER_TABLE_HEADERS
} from "../../constants/tableHeaders/tableHeaders.ts";
import {TableHeader} from "../../components/Table/TableHeader/TableHeader";
import {useEquipmentTypes} from '../../store/hooks.ts';
import {EquipmentParameterDescriptorModel} from '../../types/apiTypes.ts';
import {CurrentPage} from "../../types/types.ts";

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

interface EquipmentTypeCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentTypeCreateForm: FC<EquipmentTypeCreateFormProps> = ({setCurrentPage}) => {
    const [parameters, setParameters] = useState<Parameter[]>([]);
    const [name, setName] = useState<string>('');

    const {
        createEquipmentType,
    } = useEquipmentTypes();

    const handleSaveButtonClick = async () => {
        await createEquipmentType({
            name: name,
            parameters: parameters.map<EquipmentParameterDescriptorModel>((op) => {
                return { name: op.name, required: op.isRequired }
            }),
        });

        setCurrentPage('tablePage');
    }

    const tableRows = parameters.map((op, index) =>
        <TableRow key={op.id}>
            <TableColumn content={index + 1} sticky className={'num'}/>
            <TableColumn className={'minWidth250'}>
                <InputText
                    placeholder={'Введите название параметра'}
                    value={op.name}
                    onChange={(v: any) => handleParameterChange(v.target.value, op.id)}
                />
            </TableColumn>
            <TableColumn className={'width100 centered'}>
                <Checkbox
                    checked={op.isRequired}
                    onChange={() => handleCheckboxChange(op.id)}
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

    const handleParameterChange = (value: string, id: string) => {
        const newParameters = parameters.map((parameter) =>
            parameter.id === id ? {...parameter, name: value} : parameter
        )

        setParameters(newParameters);
    }

    const handleNameChange = (value: string) => {
        setName(value);
    }

    const handleParameterAdd = () => {
        setParameters([...parameters, {name: '', isRequired: false, id: uuidv4()}])
    }

    return (
        <Form formHeader={'Добавление типа оборудования'} path={['Типы оборудования']} onSave={handleSaveButtonClick} setCurrentPage={setCurrentPage}>
            <FormField fieldName={'Название оборудования (обязательно)'}>
                <InputText placeholder={'Введите название оборудования'}
                           value={name}
                           onChange={(v: any) => handleNameChange(v.target.value)} />
            </FormField>

            <FormField fieldName={'Публиковать на портале УрФУ'} horizontal>
                <Checkbox />
            </FormField>

            <FormField fieldName={''}>
                <Button onClick={handleParameterAdd} >Добавить параметр</Button>
            </FormField>

            <Table headers={headers}>
                {tableRows}
            </Table>
        </Form>
    )
}