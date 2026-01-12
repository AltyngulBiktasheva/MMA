import {FC, useEffect, useState} from "react";
import {Form} from "../../../components/Form/Form.tsx";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {Input} from "../../../components/ActionComponents/Input/Input.tsx";
import {Select} from "../../../components/ActionComponents/Select/Select.tsx";
import {useEquipmentSchemas, useEquipmentTypes} from '../../../hooks/hooks.ts';
import {EquipmentTypeModel} from '../../../types/apiTypes.ts';
import {SelectValue} from '../../../types/types.ts';

export const EquipmentModelCreateForm: FC = () => {
    const [equipmentTypes, setEquipmentTypes] = useState<EquipmentTypeModel[] | null>([]);
    const [equipmentTypeId, setEquipmentTypeId] = useState<number | string>('');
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
        await createEquipmentSchema({
            name: name,
            equipmentTypeId: equipmentTypeId,
            parameterValues: {
                '123': 'name'
            },
        });
    }

    const handleEquipmentTypeChange = (newValue: SelectValue) => {
        setEquipmentTypeId(equipmentTypes?.filter((x) => x.name === newValue.value)[0].id)
    }

    const handleNameChange = (value: string) => {
        setName(value);
    }

    return (
        <Form formHeader={'Добавление модели оборудования'} path={['Модели оборудования']} onSave={handleSaveButtonClick}>
            <FormField fieldName={'Название модели (обязательно)'}>
                <Input placeholder={'Введите название модели'}
                       onValueChange={(v: string) => handleNameChange(v)}/>
            </FormField>

            <FormField fieldName={'Тип оборудования (обязательно)'}>
                <Select items={[{
                    label: '0',
                    value: 'Не выбрано'
                },
                    ...equipmentTypes?.map((equipmentType, index) => {
                        return {
                            label: String(index + 1),
                            value: equipmentType.name
                        }
                    })
                ]}
                        placeholder={'Выберите тип модели оборудования'}
                        onValueChange={(e: SelectValue) => {console.log(e);handleEquipmentTypeChange(e)}}
                />
            </FormField>
        </Form>

    )
}