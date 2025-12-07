import {FC} from "react";
import {FilterForm} from "../../components/FilterForm/FilterForm";
import {Select} from "../../components/ActionComponents/Select/Select";
import {FilterFormGroup} from "../../components/FilterForm/FilterFormGroup/FilterFormGroup";
import {Button} from "../../components/ActionComponents/Button/Button";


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

export const EquipmentRegistryFilterForm: FC = () => {
    return (
        <FilterForm>
            <FilterFormGroup>
                <Select items={equipmentType} placeholder={'Тип оборудования'} minWidth={'calc((100% - 16px * 2) / 3)'}/>
                <Select items={equipmentState} placeholder={'Модель оборудования'} minWidth={'calc((100% - 16px * 2) / 3)'}/>
                <Select items={equipmentState} placeholder={'Статус'} minWidth={'calc((100% - 16px * 2) / 3)'}/>
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'}>
                <Button size={'small'} content={'Сохранить'} minWidth={'150px'}/>
                <Button size={'small'} type={'danger'} content={'Сбросить'} minWidth={'150px'}/>
            </FilterFormGroup>
        </FilterForm>
    )
}