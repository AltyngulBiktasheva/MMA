import {FC} from "react";
import {FilterForm} from "../../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";
import {Button, Select, SearchSelect, Search} from "urfu-ui-kit-react";


const equipmentType = [
    {
        value: 0,
        label: 'Не выбрано',
    },
    {
        value: 1,
        label: 'type1',
    },
    {
        value: 2,
        label: 'type2',
    }
];
const equipmentState = [
    {
        value: 0,
        label: 'Не выбрано',
    },
    {
        value: 1,
        label: 'Исправно',
    },
    {
        value: 2,
        label: 'Не исправно',
    }
];

export const EquipmentRegistryFilterForm: FC = () => {
    return (
        <FilterForm>
            <FilterFormGroup>
                <SearchSelect options={equipmentType} placeholder={'Аудитория'} className={'filterInputs'}/>
                <Select options={equipmentType} placeholder={'Тип оборудования'} className={'filterInputs'}/>
                <Select options={equipmentState} placeholder={'Модель оборудования'} className={'filterInputs'}/>
                <Select options={equipmentState} placeholder={'Статус'} className={'filterInputs'}/>
                <Search placeholder={'Серийный номер'} className={'filterInputs'}/>
                <Search placeholder={'Инвентарный номер'} className={'filterInputs'}/>
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'} ignoreJustifyContent>
                <Button size={"small"} variant={"outline"}>Сохранить</Button>
                <Button size={"small"} variant={"danger-outline"}>Сбросить</Button>
            </FilterFormGroup>
        </FilterForm>
    )
}