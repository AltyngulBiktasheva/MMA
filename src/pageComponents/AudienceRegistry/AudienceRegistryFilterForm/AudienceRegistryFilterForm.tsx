import {FilterForm} from "../../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";
import {FC, useState} from "react";
import {Button, Select, SearchSelect, InputNumber, Calendar} from "urfu-ui-kit-react";
import {Nullable, SelectValue} from "../../../types/types.ts";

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
const operationDepartment = [
    {
        value: 0,
        label: 'Не выбран'
    },
    {
        value: 1,
        label: 'Операторская 1',
    },
    {
        value: 2,
        label: 'Операторская 2',
    },
];

type FilterFormType = {
    audienceType: Nullable<SelectValue>;
    audiencePlanning: Nullable<SelectValue>;
    network: Nullable<SelectValue>;
    conditioner: Nullable<SelectValue>;
    owner: Nullable<SelectValue>;
    readyState: Nullable<SelectValue>;
    operationDepartment: Nullable<SelectValue>;
    capacity: Nullable<number>;
    capacityWithPC: Nullable<number>;
    readinessPeriod: Nullable<string>;
}

type FilterFormKey = keyof FilterFormType;

export const AudienceRegistryFilterForm: FC = () => {
    const [selectedFilters, setSelectedFilters] = useState<FilterFormType>({
        audienceType: null,
        audiencePlanning: null,
        network: null,
        conditioner: null,
        owner: null,
        readyState: null,
        operationDepartment: null,
        capacity: null,
        capacityWithPC: null,
        readinessPeriod: null,
    });

    const handleFilterValueChange = (newValue: SelectValue | number | string, key: FilterFormKey) => {
        setSelectedFilters((prevState) => ({...prevState, [key]: newValue}));
    }

    const getPlaceholder = (key: FilterFormKey) => {
        if (selectedFilters[key] && (key === 'capacity' || key === 'capacityWithPC' || key === 'readinessPeriod')) {
            return selectedFilters[key];
        }

        if (selectedFilters[key]) {
            const selectValue = selectedFilters[key] as SelectValue;
            return selectValue.label;
        }

        switch (key) {
            case 'audienceType': {
                return 'Тип аудитории'
            }
            case "audiencePlanning": {
                return 'Планировка'
            }
            case "network": {
                return 'Сеть'
            }
            case "conditioner": {
                return 'Кондиционер'
            }
            case "owner": {
                return 'Владелец'
            }
            case "capacity": {
                return 'Вместимость'
            }
            case "capacityWithPC": {
                return 'Вместимость с ПК'
            }
            case "readyState": {
                return 'Степень готовности'
            }
            case "operationDepartment": {
                return 'Операторские'
            }
            case "readinessPeriod": {
                return 'Крайний срок готовности'
            }
            default: {
                return 'Выберите значение'
            }
        }
    }
    
    return (
        <FilterForm>
            <FilterFormGroup>
                <Select options={audienceType} placeholder={getPlaceholder('audienceType')} className={'filterInputs'} onChange={(e: SelectValue) => {console.log(e);handleFilterValueChange(e, "audienceType")}}/>
                <Select options={audiencePlanning} placeholder={getPlaceholder("audiencePlanning")} className={'filterInputs'} onChange={(e: SelectValue) => handleFilterValueChange(e, "audiencePlanning")}/>
                <Select options={network} placeholder={getPlaceholder("network")} className={'filterInputs'} onChange={(e: SelectValue) => handleFilterValueChange(e, "network")}/>
                <Select options={conditioner} placeholder={getPlaceholder('conditioner')} className={'filterInputs'} onChange={(e: SelectValue) => handleFilterValueChange(e, "conditioner")}/>
                <Select options={owner} placeholder={getPlaceholder('owner')} className={'filterInputs'}  onChange={(e: SelectValue) => handleFilterValueChange(e, "owner")}/>
                <InputNumber id={'1'} placeholder={getPlaceholder('capacity')} className={'filterInputs'} onChange={(e: SelectValue) => handleFilterValueChange(e, "capacity")}/>
                <InputNumber id={'2'} placeholder={getPlaceholder('capacityWithPC')} className={'filterInputs'} onChange={(e: SelectValue) => handleFilterValueChange(e, "capacityWithPC")}/>
                <Select options={readyState} placeholder={getPlaceholder('readyState')} className={'filterInputs'} onChange={(e: SelectValue) => handleFilterValueChange(e, "readyState")}/>
                <SearchSelect options={operationDepartment} placeholder={getPlaceholder("operationDepartment")} className={'filterInputs'} onChange={(e: SelectValue) => handleFilterValueChange(e, "operationDepartment")}/>
                <Calendar placeholder={getPlaceholder('readinessPeriod')} className={'filterInputs'} onChange={(e: SelectValue) => handleFilterValueChange(e, "readinessPeriod")} styleInputContainer={{zIndex: '1000'}} minWidth={'calc((100% - 16px * 2) / 3)'}/>
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'} ignoreJustifyContent>
                <Button size={'small'} variant="outline">Сохранить</Button>
                <Button size={'small'} variant="danger-outline">Сбросить</Button>
            </FilterFormGroup>
        </FilterForm>
    )
}