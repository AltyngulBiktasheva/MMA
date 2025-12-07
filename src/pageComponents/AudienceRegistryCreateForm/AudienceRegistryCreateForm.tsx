import {FC} from "react";
import {Form} from "../../components/Form/Form";
import {FormField} from "../../components/Form/FormField/FormField";
import {Input} from "../../components/ActionComponents/Input/Input";
import {FormFieldsGroup} from "../../components/Form/FormFieldsGroup/FormFieldsGroup";
import {Select} from "../../components/ActionComponents/Select/Select";
import {NumberInput} from "../../components/ActionComponents/NumberInput/NumberInput";
import {Checkbox} from "../../components/ActionComponents/Checkbox/Checkbox";
import {FileLoader} from "../../components/ActionComponents/FileLoader/FileLoader";

const audienceType = [
    {
        label: 0,
        value: 'Не выбрано'
    },
    {
        label: 1,
        value: 'AudienceType1'
    },
    {
        label: 2,
        value: 'AudienceType2'
    },
    {
        label: 3,
        value: 'AudienceType3'
    }
];
const audiencePlanning = [
    {
        label: 0,
        value: 'Не выбрано'
    },
    {
        label: 1,
        value: 'AudiencePlanning1'
    },
    {
        label: 2,
        value: 'AudiencePlanning2'
    },
    {
        label: 3,
        value: 'AudiencePlanning3'
    }
];
const network = [
    {
        label: 0,
        value: 'Не выбрано'
    },
    {
        label: 1,
        value: 'Проводная'
    },
    {
        label: 2,
        value: 'Беспроводная'
    },
    {
        label: 3,
        value: 'Проводная и беспроводная'
    },
];
const conditioner = [
    {
        label: 0,
        value: 'Не выбрано'
    },
    {
        label: 1,
        value: 'Есть кондиционер'
    },
    {
        label: 2,
        value: 'Нет кондиционера'
    }
];
const owner = [
    {
        label: 0,
        value: 'Не выбрано'
    },
    {
        label: 1,
        value: 'Owner1'
    },
    {
        label: 2,
        value: 'Owner2'
    }
];
const readyState = [
    {
        label: 0,
        value: 'Не выбрано'
    },
    {
        label: 1,
        value: 'Готов'
    },
    {
        label: 2,
        value: 'Не готов'
    }
];

export const AudienceRegistryCreateForm: FC = () => {
    return (
        <Form formHeader={'Создание аудитории'} path={['Реестр аудиторий']}>
            <FormField fieldName={'Название аудитории (обязательно)'}>
                <Input placeholder={'Введите название аудитории'}/>
            </FormField>

            <FormField fieldName={'Краткое описание'}>
                <Input placeholder={'Кратко опишите аудиторию'}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Тип аудитории'}>
                    <Select items={audienceType} placeholder={'Выберите тип аудитории'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Планировка'}>
                    <Select items={audiencePlanning} placeholder={'Выберите планировку аудитории'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormFieldsGroup>
                <FormField fieldName={'Вместимость'}>
                    <NumberInput placeholder={'Укажите количество мест'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Вместимость с ПК'}>
                    <NumberInput placeholder={'Укажите количество мест с ПК'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormFieldsGroup>
                <FormField fieldName={'Сеть'}>
                    <Select items={network} placeholder={'Выберите вид сети в аудитории'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Кондиционер'}>
                    <Select items={conditioner} placeholder={'Есть ли кондиционер в аудитории'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Владелец'}>
                <Select items={owner} placeholder={'Выберите лицо, владеющее аудиторией'}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Степень готовности'}>
                    <Select items={readyState} placeholder={'Выберите степень готовности аудитории'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Крайний срок исправлений'}>
                    <NumberInput placeholder={'Выберите крайний срок исправлений'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Исключить из бронирования'} horizontal>
                <Checkbox/>
            </FormField>

            <FormField fieldName={'Схема размещения мест (pdf)'} horizontal>
                <FileLoader/>
            </FormField>

            <FormField fieldName={'Фото'} horizontal>
                <FileLoader/>
            </FormField>
        </Form>
    )
}