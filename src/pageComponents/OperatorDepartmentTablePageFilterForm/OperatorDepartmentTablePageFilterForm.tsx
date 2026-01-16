import {FC, useState} from "react";
import {Button, InputText} from "urfu-ui-kit-react";
import {FilterForm} from "../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";
import {Nullable} from "../../types/types.ts";
import {OperatorDepartmentsFilterModel} from "../../types/apiTypes.ts";

type FilterKeys = 'name' | 'roomName' | 'operator';

interface OperatorDepartmentTablePageFilterFormProps {
    setFilters: (filters: Nullable<OperatorDepartmentsFilterModel>) => void;
}

const defaultFilters: OperatorDepartmentsFilterModel = {
    name: null,
    roomName: null,
    operator: null,
};

export const OperatorDepartmentTablePageFilterForm: FC<OperatorDepartmentTablePageFilterFormProps> = ({setFilters}) => {
    const [currentFilters, setCurrentFilters] = useState<OperatorDepartmentsFilterModel>(defaultFilters);
    const getPlaceholder = (key: FilterKeys) => {
        switch (key) {
            case "name": {
                return 'Операторские'
            }
            case "roomName": {
                return 'Аудитории'
            }
            case "operator": {
                return 'Операторы'
            }
            default: {
                return 'Выберите значения'
            }
        }
    };

    const handleOnFiltersChange = (value: string, key: FilterKeys) => {
        console.log(value);
        const preparedValue = currentFilters[key] ? {...currentFilters[key], value: value} : {value: value, sortDirection: 'None'};
        setCurrentFilters((prevState) => (
            {
                ...prevState,
                [key]: preparedValue
            })
        );
    };

    const handleFilterSave = () => {
        console.log(currentFilters);
        setFilters(currentFilters);
    }

    const handleFilterClear = () => {
        setCurrentFilters(defaultFilters);
        setFilters(null);
    }

    return (
        <FilterForm>
            <FilterFormGroup>
                <InputText
                    value={currentFilters.name?.value || ''}
                    onChange={(e: any) => {handleOnFiltersChange(e.target.value, 'name')}}
                    className={'filterInputs'}
                    placeholder={getPlaceholder('name')}
                    isSearchable/>
                <InputText
                    value={currentFilters.roomName?.value || ''}
                    onChange={(e: any) => handleOnFiltersChange(e.target.value, 'roomName')}
                    className={'filterInputs'}
                    placeholder={getPlaceholder('roomName')}
                    isSearchable/>
                <InputText
                    value={currentFilters.operator?.value || ''}
                    onChange={(e: any) => handleOnFiltersChange(e.target.value, 'operator')}
                    className={'filterInputs'}
                    placeholder={getPlaceholder('operator')}
                    isSearchable/>
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'} ignoreJustifyContent>
                <Button size={"small"} variant={"outline"} onClick={handleFilterSave}>Сохранить</Button>
                <Button size={"small"} variant={"danger-outline"} onClick={handleFilterClear}>Сбросить</Button>
            </FilterFormGroup>
        </FilterForm>
    )
}