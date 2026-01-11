import {FC} from "react";
import {Button, Checkbox, InputNumber, Calendar, Select, InputText} from "urfu-ui-kit-react";
import {Form} from "../../../components/Form/Form.tsx";
import {FormField} from "../../../components/Form/FormField/FormField.tsx";
import {FormFieldsGroup} from "../../../components/Form/FormFieldsGroup/FormFieldsGroup.tsx";

const audienceType = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'AudienceType1'
    },
    {
        value: 2,
        label: 'AudienceType2'
    },
    {
        value: 3,
        label: 'AudienceType3'
    }
];
const audiencePlanning = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'AudiencePlanning1'
    },
    {
        value: 2,
        label: 'AudiencePlanning2'
    },
    {
        value: 3,
        label: 'AudiencePlanning3'
    }
];
const network = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'Проводная'
    },
    {
        value: 2,
        label: 'Беспроводная'
    },
    {
        value: 3,
        label: 'Проводная и беспроводная'
    },
];
const conditioner = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'Есть кондиционер'
    },
    {
        value: 2,
        label: 'Нет кондиционера'
    }
];
const owner = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'Owner1'
    },
    {
        value: 2,
        label: 'Owner2'
    }
];
const readyState = [
    {
        value: 0,
        label: 'Не выбрано'
    },
    {
        value: 1,
        label: 'Готов'
    },
    {
        value: 2,
        label: 'Не готов'
    }
];

export const AudienceRegistryCreateForm: FC = () => {
    return (
        <Form formHeader={'Создание аудитории'} path={['Реестр аудиторий']}>
            <FormField fieldName={'Название аудитории (обязательно)'}>
                <InputText placeholder={'Введите название аудитории'}/>
            </FormField>

            <FormField fieldName={'Краткое описание'}>
                <InputText placeholder={'Кратко опишите аудиторию'}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Тип аудитории'}>
                    <Select options={audienceType} placeholder={'Выберите тип аудитории'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Планировка'}>
                    <Select options={audiencePlanning} placeholder={'Выберите планировку аудитории'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormFieldsGroup>
                <FormField fieldName={'Вместимость'}>
                    <InputNumber placeholder={'Укажите количество мест'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Вместимость с ПК'}>
                    <InputNumber placeholder={'Укажите количество мест с ПК'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormFieldsGroup>
                <FormField fieldName={'Сеть'}>
                    <Select options={network} placeholder={'Выберите вид сети в аудитории'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Кондиционер'}>
                    <Select options={conditioner} placeholder={'Есть ли кондиционер в аудитории'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Владелец'}>
                <Select options={owner} placeholder={'Выберите лицо, владеющее аудиторией'}/>
            </FormField>

            <FormFieldsGroup>
                <FormField fieldName={'Степень готовности'}>
                    <Select options={readyState} placeholder={'Выберите степень готовности аудитории'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>

                <FormField fieldName={'Крайний срок исправлений'}>
                    <Calendar placeholder={'Выберите крайний срок исправлений'} minWidth={'calc((100% - 32px) / 2)'}/>
                </FormField>
            </FormFieldsGroup>

            <FormField fieldName={'Исключить из бронирования'} horizontal>
                <Checkbox/>
            </FormField>

            <FormField fieldName={'Схема размещения мест (pdf)'} horizontal>
                <Button variant={'outline'} icon={'download'} onClick={() => {}}>Загрузить</Button>
            </FormField>

            <FormField fieldName={'Фото'} horizontal>
                <Button variant={'outline'} icon={'download'} onClick={() => {}}>Загрузить</Button>
            </FormField>
        </Form>
    )
}