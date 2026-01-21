import {FC, useEffect, useState} from "react";
import {Form} from "../../../components/Form/Form.tsx";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {Select, InputText} from "urfu-ui-kit-react";
import {useEquipmentSchemas} from '../../../store/hooks.ts';
import {EquipmentSchemaModel, EquipmentTypeModel} from '../../../types/apiTypes.ts';
import {Nullable, SelectValue} from '../../../types/types.ts';
import {useNavigate} from "react-router-dom";
import {AppRoutes} from "../../../constants/routes/enums.ts";
import {mapToSelectValue} from "../../EquipmentRegistry/EquipmentRegistryFilterForm/utils.ts";
import {useAppContext} from "../../../contexts/AppContext.tsx";
import {mapToEquipmentTypeParams} from "./utils.ts";

export type EquipmentTypeParam = {
    paramName: string;
    paramValue: string;
    required: boolean;
}

interface Props {
    editPage?: boolean;
    currentEquipmentSchema?: EquipmentSchemaModel;
}

export const EquipmentModelCreateForm: FC<Props> = ({editPage, currentEquipmentSchema}) => {
    console.log(editPage, currentEquipmentSchema);

    const navigate = useNavigate();
    const [currentEquipmentTypes, setCurrentEquipmentTypes] = useState<Nullable<EquipmentTypeModel[]>>([]);
    const [equipmentType, setEquipmentType] = useState<Nullable<EquipmentTypeModel>>(
        currentEquipmentSchema ? currentEquipmentSchema.type : null
    );
    const [equipmentTypeParamsValues, setEquipmentTypeParamsValues] = useState<EquipmentTypeParam[]>(
        currentEquipmentSchema ? mapToEquipmentTypeParams(currentEquipmentSchema) : [])
    const [currentEquipmentTypeOption, setCurrentEquipmentTypeOption] = useState<SelectValue>(
        editPage ? mapToSelectValue([currentEquipmentSchema!.type])[0] : { value: 0, label: 'Не выбрано' }
    )
    const [name, setName] = useState<string>(currentEquipmentSchema?.name || '');

    const {equipmentTypes} = useAppContext();

    const {
        equipmentTypesList,
        fetchEquipmentTypes,
    } = equipmentTypes;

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
            setCurrentEquipmentTypes([]);
        } else {
            setCurrentEquipmentTypes(equipmentTypesList.data);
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
        const newEquipmentType = currentEquipmentTypes?.find((x) => x.name === `${newValue.label}`)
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

    const modelTypes = currentEquipmentTypes?.map((equipmentType, index) => {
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