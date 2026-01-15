import {FC, useEffect, useState} from "react";
import {Form} from "../../../components/Form/Form.tsx";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {Select, InputText} from "urfu-ui-kit-react";
import {useEquipmentSchemas, useEquipmentTypes} from '../../../hooks/hooks.ts';
import {EquipmentTypeModel} from '../../../types/apiTypes.ts';
import {CurrentPage, Nullable, SelectValue} from '../../../types/types.ts';

type EquipmentTypeParam = {
    paramName: string;
    paramValue: string;
    required: boolean;
}

interface EquipmentModelCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentModelCreateForm: FC<EquipmentModelCreateFormProps> = ({setCurrentPage}) => {
    const [equipmentTypes, setEquipmentTypes] = useState<EquipmentTypeModel[] | null>([]);
    const [equipmentType, setEquipmentType] = useState<Nullable<EquipmentTypeModel>>(null);
    const [equipmentTypeParamsValues, setEquipmentTypeParamsValues] = useState<EquipmentTypeParam[]>([])
    const [currentEquipmentTypeOption, setCurrentEquipmentTypeOption] = useState<SelectValue>({ value: 0, label: 'Не выбрано' })
    const [name, setName] = useState<string>('');

    const {
        getEquipmentTypes,
    } = useEquipmentTypes();

    const {
        createEquipmentSchema,
    } = useEquipmentSchemas();

    useEffect(() => {
        const fetchEquipmentTypes = async () => {
            const equipmentTypes = await getEquipmentTypes({
                page: 1,
                pageSize: 1000000,
                afterEquipmentTypeId: 0,
                filter: null
            });

            setEquipmentTypes(equipmentTypes.equipmentTypes);
            console.log(equipmentTypes)
        };

        fetchEquipmentTypes();

        return () => {};
    }, [getEquipmentTypes]);

    useEffect(() => {
        console.log(equipmentTypes);
    }, [equipmentTypes]);

    const handleSaveButtonClick = async () => {
        // Валидация
        if (!equipmentType) return;

        const parameterValues = equipmentTypeParamsValues.reduce((acc, item) => {
            acc[item.paramName] = item.paramValue;
            return acc;
        }, {} as Record<string, string>);

        await createEquipmentSchema({
            name: name,
            equipmentTypeId: equipmentType.id,
            parameterValues: parameterValues,
        });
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
        <Form formHeader={'Добавление модели оборудования'} path={['Модели оборудования']} onSave={handleSaveButtonClick} setCurrentPage={setCurrentPage}>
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