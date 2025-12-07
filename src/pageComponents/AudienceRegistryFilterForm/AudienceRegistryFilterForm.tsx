import {FilterForm} from "../../components/FilterForm/FilterForm";
import {FilterFormGroup} from "../../components/FilterForm/FilterFormGroup/FilterFormGroup";
import {Select} from "../../components/ActionComponents/Select/Select";
import {FC} from "react";
import {NumberInput} from "../../components/ActionComponents/NumberInput/NumberInput";
import {Button} from "../../components/ActionComponents/Button/Button";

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

export const AudienceRegistryFilterForm: FC = () => {
    return (
        <FilterForm>
            <FilterFormGroup>
                <Select items={audienceType} placeholder={'Тип аудитории'} minWidth={'calc((100% - 16px * 2) / 3)'}/>
                <Select items={audiencePlanning} placeholder={'Планировка'} minWidth={'calc((100% - 16px * 2) / 3)'}/>
                <Select items={network} placeholder={'Сеть'} minWidth={'calc((100% - 16px * 2) / 3)'}/>
                <Select items={conditioner} placeholder={'Кондиционер'} minWidth={'calc((100% - 16px * 2) / 3)'}/>
                <Select items={owner} placeholder={'Владелец'} minWidth={'calc((100% - 16px * 2) / 3)'}/>
            </FilterFormGroup>

            <FilterFormGroup>
                <NumberInput placeholder={'Вместимость'} minWidth={'calc((100% - 16px * 2) / 3)'}/>
                <NumberInput placeholder={'Вместимость с ПК'} minWidth={'calc((100% - 16px * 2) / 3)'}/>
            </FilterFormGroup>

            <FilterFormGroup>
                <Select items={readyState} placeholder={'Степень готовности'} minWidth={'calc((100% - 16px * 2) / 3)'}/>
                <NumberInput placeholder={'Крайний срок готовности'} minWidth={'calc((100% - 16px * 2) / 3)'}/>
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'}>
                <Button size={'small'} content={'Сохранить'} minWidth={'150px'}/>
                <Button size={'small'} type={'danger'} content={'Сбросить'} minWidth={'150px'}/>
            </FilterFormGroup>
        </FilterForm>
    )
}