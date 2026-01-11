import {FC, useState} from "react";
import {Button, Multiselect} from "urfu-ui-kit-react";
import {FilterForm} from "../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";
import {SelectValue} from "../../types/types.ts";

const someOptions = [
    {
        label: 'Первый вариант',
        value: 1
    },
    {
        label: 'Второй вариант',
        value: 2
    },
    {
        label: 'Третий вариант',
        value: 3
    },
    {
        label: 'Четвертый вариант',
        value: 4
    },
    {
        label: 'Пятый вариант',
        value: 5
    }
];

type FilterValues = {
    operatorDepartments: SelectValue[];
    audiences: SelectValue[];
    operators: SelectValue[];
}

type FilterKeys = keyof FilterValues;

export const OperatorDepartmentTablePageFilterForm: FC = () => {
    const [selectedFilters, setSelectedFilters] = useState<FilterValues>({
        operatorDepartments: [],
        audiences: [],
        operators: [],
    });

    const getPlaceholder = (key: FilterKeys) => {
        switch (key) {
            case "operatorDepartments": {
                return 'Операторские'
            }
            case "audiences": {
                return 'Аудитории'
            }
            case "operators": {
                return 'Операторы'
            }
            default: {
                return 'Выберите значения'
            }
        }
    };

    const handleOnFiltersChange = (value: SelectValue, key: FilterKeys) => {
        console.log(value);
        setSelectedFilters((prevState) => ({...prevState, [key]: value}));
    }

    return (
        <FilterForm>
            <FilterFormGroup>
                <Multiselect options={someOptions} values={selectedFilters.operatorDepartments} setValues={(e: SelectValue) => {handleOnFiltersChange(e, 'operatorDepartments')}} className={'filterInputs'} placeholder={getPlaceholder('operatorDepartments')} isSearchable/>
                <Multiselect options={someOptions} values={selectedFilters.audiences} setValues={(e: SelectValue) => handleOnFiltersChange(e, 'audiences')} className={'filterInputs'} placeholder={getPlaceholder('audiences')} isSearchable/>
                <Multiselect options={someOptions} values={selectedFilters.operators} setValues={(e: SelectValue) => handleOnFiltersChange(e, 'operators')} className={'filterInputs'} placeholder={getPlaceholder('operators')} isSearchable/>
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'} ignoreJustifyContent>
                <Button size={"small"} variant={"outline"} onClick={() => {}}>Сохранить</Button>
                <Button size={"small"} variant={"danger-outline"} onClick={() => {}}>Сбросить</Button>
            </FilterFormGroup>
        </FilterForm>
    )
}