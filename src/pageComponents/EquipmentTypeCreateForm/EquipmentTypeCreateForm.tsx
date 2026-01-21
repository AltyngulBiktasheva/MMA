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
import {CreateEquipmentTypeModel, EquipmentParameterDescriptorModel, EquipmentTypeModel} from '../../types/apiTypes.ts';
import {useNavigate} from "react-router-dom";
import {AppRoutes} from "../../constants/routes/enums.ts";
import {useAppContext} from "../../contexts/AppContext.tsx";
import {mapToParameters} from "./utils.ts";
import {compare} from "fast-json-patch";

export type Parameter = {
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

interface Props {
    editPage?: boolean;
    currentEquipmentType?: EquipmentTypeModel;
}

export const EquipmentTypeCreateForm: FC<Props> = ({editPage, currentEquipmentType}) => {
    const navigate = useNavigate();
    const [parameters, setParameters] = useState<Parameter[]>(
        currentEquipmentType ? mapToParameters(currentEquipmentType) : []
    );
    const [name, setName] = useState<string>(currentEquipmentType?.name || '');

    const {equipmentTypes} = useAppContext();
    const {
        createEquipmentType,
        updateEquipmentType,
    } = equipmentTypes;

    const handleSaveButtonClick = async () => {
        const model = {
            name: name,
            parameters: parameters.map<EquipmentParameterDescriptorModel>((op) => {
                return { name: op.name, required: op.isRequired }
            }),
        }

        if (editPage && currentEquipmentType) {
            const preparedOldModel: CreateEquipmentTypeModel = {
                name: currentEquipmentType.name,
                parameters: currentEquipmentType.parameters,
            }

            const patching = compare(preparedOldModel, model);

            await updateEquipmentType(currentEquipmentType.id, patching);
        } else {
            await createEquipmentType(model);
        }

        navigate(AppRoutes.EQUIPMENT_TYPES);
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
        <Form formHeader={`${editPage ? 'Редактирование' : 'Добавление'} типа оборудования`} path={['Типы оборудования']} onSave={handleSaveButtonClick}>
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