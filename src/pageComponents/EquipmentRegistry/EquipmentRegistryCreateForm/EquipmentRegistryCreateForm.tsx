import {FC, useState} from "react";
import {Form} from "../../../components/Form/Form.tsx";
import {Select} from "../../../components/ActionComponents/Select/Select.tsx";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {FormFieldsGroup} from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";
import {Textarea} from "../../../components/ActionComponents/Textarea/Textarea.tsx";
import {Input} from "../../../components/ActionComponents/Input/Input.tsx";

type FormType = 'one' | 'many';

const formType: {label: FormType, value: string}[] = [
    {
        label: 'one',
        value: 'Одно оборудование'
    },
    {
        label: 'many',
        value: 'Несколько оборудований'
    }
];
const audienceName = [
    {
        label: 0,
        value: 'Не выбрано',
    },
    {
        label: 1,
        value: 'Audience1',
    },
    {
        label: 2,
        value: 'Audience2',
    }
];
const equipmentType = [
    {
        label: 0,
        value: 'Не выбрано',
    },
    {
        label: 1,
        value: 'type1',
    },
    {
        label: 2,
        value: 'type2',
    }
];
const equipmentState = [
    {
        label: 0,
        value: 'Не выбрано',
    },
    {
        label: 1,
        value: 'Исправно',
    },
    {
        label: 2,
        value: 'Не исправно',
    }
];

export const EquipmentRegistryCreateForm: FC = () => {
    const [currentFormType, setCurrentFormType] = useState<FormType>('one');

    const isOneFormType = currentFormType === 'one';

    const getCurrentFormTypeForSelect = () => {
        return formType.find((type) => type.label === currentFormType);
    };

    const handleFormTypeChange = (item: {label: FormType, value: string}) => {
        setCurrentFormType(item.label);
    }

    return (
        <Form formHeader={'Создание оборудования'} path={['Реестр оборудования']}>
            <FormField fieldName={'Тип добавления оборудования'}>
                <Select items={formType} placeholder={'Выберите тип добавления оборудования'} value={getCurrentFormTypeForSelect()} onValueChange={handleFormTypeChange} minWidth={'calc((100% - 32px) / 2)'}/>
            </FormField>

            <FormField fieldName={'Название аудитории'}>
                <Select items={audienceName} placeholder={'Выберите название аудитории'} minWidth={'calc((100% - 32px) / 2)'}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Тип оборудования (обязательно)'}>
                    <Select items={equipmentType} placeholder={'Выберите тип оборудования'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Модель оборудования (обязательно)'}>
                    <Select items={equipmentType} placeholder={'Выберите модель оборудования'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            {isOneFormType && (
                <FormField fieldName={'Параметры'}>
                    <Textarea placeholder={'Заполняется автоматически'}/>
                </FormField>
            )}

            {isOneFormType && (
                <FormFieldsGroup>
                    <FormField fieldName={'Инвентарный номер'}>
                        <Input placeholder={'Инвентарный номер оборудования'}/>
                    </FormField>

                    <FormField fieldName={'Серийный номер'}>
                        <Input placeholder={'Серийный номер оборудования'}/>
                    </FormField>
                </FormFieldsGroup>
            )}

            {isOneFormType && (
                <FormField fieldName={'IP (для сетевого оборудования)'}>
                    <Input placeholder={'IP для оборудования'}/>
                </FormField>
            )}

            {isOneFormType && (
                <FormField fieldName={'Комментарий'}>
                    <Textarea placeholder={'Добавьте дополнительную информацию'}/>
                </FormField>
            )}

            {isOneFormType && (
                <FormField fieldName={'Статус'}>
                    <Select items={equipmentState} placeholder={'Выберите статус оборудования'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            )}

            {!isOneFormType && (
                <FormField fieldName={'Количество'}>
                    <Input placeholder={'Введите количество оборудования'}/>
                </FormField>
            )}
        </Form>
    )
}