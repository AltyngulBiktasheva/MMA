import {FC, useEffect, useState} from "react";
import {Form} from "../../../components/Form/Form.tsx";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {Select, InputText} from "urfu-ui-kit-react";
import {useEquipmentSchemas, useEquipmentTypes} from '../../../store/hooks.ts';
import {EquipmentTypeModel} from '../../../types/apiTypes.ts';
import {Nullable, SelectValue} from '../../../types/types.ts';
import {useNavigate} from "react-router-dom";
import {AppRoutes} from "../../../constants/routes/enums.ts";

type EquipmentTypeParam = {
    paramName: string;
    paramValue: string;
    required: boolean;
}

export const EquipmentModelCreateForm: FC = () => {
    const navigate = useNavigate();
    const [equipmentTypes, setEquipmentTypes] = useState<Nullable<EquipmentTypeModel[]>>([]);
    const [equipmentType, setEquipmentType] = useState<Nullable<EquipmentTypeModel>>(null);
    const [equipmentTypeParamsValues, setEquipmentTypeParamsValues] = useState<EquipmentTypeParam[]>([])
    const [currentEquipmentTypeOption, setCurrentEquipmentTypeOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' })
    const [name, setName] = useState<string>('');

    const {
        equipmentTypesList,
        fetchEquipmentTypes,
    } = useEquipmentTypes();

    const {
        createEquipmentSchema,
    } = useEquipmentSchemas();

    useEffect(() => {
        fetchEquipmentTypes({
            page: 1,
            pageSize: 100,
            filter: null,
        });
    }, []);

    useEffect(() => {
        if (!equipmentTypesList.data) {
            setEquipmentTypes([]);
        } else {
            setEquipmentTypes(equipmentTypesList.data);
        }
    }, [equipmentTypesList]);

    const handleSaveButtonClick = async () => {
        if (!equipmentType) {
            alert('Выберите тип модели оборудования');
            return;
        }

        const parameterValues = equipmentTypeParamsValues.reduce((acc, item) => {
            acc[item.paramName] = item.paramValue;
            return acc;
        }, {} as Record<string, string>);

        await createEquipmentSchema({
            name: name,
            equipmentTypeId: equipmentType.id,
            parameterValues: parameterValues,
        });

        navigate(AppRoutes.EQUIPMENT_MODELS);
    }

    const handleEquipmentTypeChange = (newValue: SelectValue) => {
        const newEquipmentType = equipmentTypes?.find((x) => x.name === `${newValue.label}`)
        if (newEquipmentType) {
            setEquipmentType(newEquipmentType);

            const params: EquipmentTypeParam[] = newEquipmentType.parameters.map((param) => ({
                paramName: param.name,
                paramValue: '',
                required: param.required,
            }))

            setCurrentEquipmentTypeOption(newValue);
            setEquipmentTypeParamsValues(params);
        }
    }

    const handleNameChange = (value: string) => {
        setName(value);
    }

    const handleParameterChange = (name: string, value: string) => {
        setEquipmentTypeParamsValues((prevState) => prevState.map((param) => {
            if (param.paramName === name) {
                param.paramValue = value
            }

            return param;
        }));
    }

    const modelTypes = equipmentTypes?.map((equipmentType, index) => {
        return {
            label: equipmentType.name,
            value: String(index + 1)
        }
    });

    return (
        <Form formHeader={'Добавление модели оборудования'} path={['Модели оборудования']} onSave={handleSaveButtonClick}>
            <FormField fieldName={'Название модели (обязательно)'}>
                <InputText
                    placeholder={'Введите название модели'}
                    onChange={(v: any) => handleNameChange(v.target.value)}
                    value={name}
                />
            </FormField>

            <FormField fieldName={'Тип оборудования (обязательно)'}>
                <Select
                    options={modelTypes?.length !== 0 ? modelTypes : []}
                    placeholder={'Выберите тип модели оборудования'}
                    value={currentEquipmentTypeOption}
                    onChange={(e: SelectValue) => handleEquipmentTypeChange(e)}
                />
            </FormField>

            {equipmentTypeParamsValues && equipmentTypeParamsValues.map((parameter) => (
                <FormField fieldName={`${parameter.paramName}${parameter.required ? ' (обязательно)' : ''}`}>
                    <InputText
                        placeholder={`Введите ${parameter.paramName}`}
                        onChange={(e: any) => handleParameterChange(parameter.paramName, e.target.value)}
                        value={parameter.paramValue}
                    />
                </FormField>
            ))}
        </Form>

    )
}