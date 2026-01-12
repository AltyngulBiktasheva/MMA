import {FC} from "react";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {InputText, Textarea, InputNumber, Checkbox} from 'urfu-ui-kit-react';
import {FormFieldsGroup} from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";
import {} from "../../../components/ActionComponents/Textarea/Textarea.tsx";

export const FirstStep: FC = () => {
    return (
        <>
            <FormField fieldName={'ФИО'}>
                <InputText placeholder={'Введите ваше ФИО'}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Контактный телефон (обязательно)'}>
                    <InputText placeholder={'Введите контактный телефон'}/>
                </FormField>

                <FormField fieldName={'Контактный email'}>
                    <InputText placeholder={'Введите контактный email'}/>
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Наименование мероприятия (обязательно)'}>
                <InputText placeholder={'Введите имя мероприятия'}/>
            </FormField>

            <FormField fieldName={'Обоснование (обязательно)'}>
                <Textarea placeholder={'Введите обоснование для обращения (приказ, распоряжение или другое)'}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Количество участников (обязательно)'}>
                    <InputNumber placeholder={'Введите количество участников мероприятия'}/>
                </FormField>

                <FormField fieldName={'ФИО ведущего специалиста (обязательно)'}>
                    <InputText placeholder={'Введите ФИО ведущего специалиста'}/>
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Нужен технический специалист'} horizontal>
                <Checkbox checked={false}/>
            </FormField>
        </>
    )
};
