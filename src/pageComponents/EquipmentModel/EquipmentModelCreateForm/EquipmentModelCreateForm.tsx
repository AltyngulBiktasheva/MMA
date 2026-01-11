import {FC} from "react";
import {Form} from "../../../components/Form/Form.tsx";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {Input} from "../../../components/ActionComponents/Input/Input.tsx";
import {Select} from "../../../components/ActionComponents/Select/Select.tsx";

const type = [
    {
        label: '0',
        value: 'Не выбрано'
    },
    {
        label: '1',
        value: 'type1'
    },
    {
        label: '2',
        value: 'type2'
    },
    {
        label: '3',
        value: 'type3'
    },
]

export const EquipmentModelCreateForm: FC = () => {
    return (
        <Form formHeader={'Добавление модели оборудования'} path={['Модели оборудования']}>
            <FormField fieldName={'Название модели (обязательно)'}>
                <Input placeholder={'Введите название модели'}/>
            </FormField>

            <FormField fieldName={'Тип оборудования (обязательно)'}>
                <Select items={type} placeholder={'Выберите тип модели оборудования'}/>
            </FormField>
        </Form>

    )
}