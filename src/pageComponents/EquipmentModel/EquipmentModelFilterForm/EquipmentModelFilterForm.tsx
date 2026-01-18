import {FC, useState} from "react";
import {InputText, Button} from "urfu-ui-kit-react";
import {FilterForm} from "../../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";
import {EquipmentSchemasFilterModel} from '../../../types/apiTypes.ts';
import {Nullable} from "../../../types/types.ts";

const defaultFilters: EquipmentSchemasFilterModel = {
    name: null,
    equipmentTypeName: null,
    equipmentParameters: null,
};

type FilterFormKey = keyof EquipmentSchemasFilterModel;

interface EquipmentModelFilterFormProps {
    setFilters: (filters: Nullable<EquipmentSchemasFilterModel>) => void;
}

export const EquipmentModelFilterForm: FC<EquipmentModelFilterFormProps> = ({setFilters}) => {
    const [currentFilters, setCurrentFilters] = useState<EquipmentSchemasFilterModel>(defaultFilters);

    const handleFilterFormSave = () => {
        console.log(currentFilters);
        setFilters(currentFilters);
    }
    
    const handleFilterFormClear = () => {
        setCurrentFilters(defaultFilters);
        setFilters(null);
    }
    
    const handleFilterFormChange = (key: FilterFormKey, value: string) => {
        const preparedValue = currentFilters[key] ? {...currentFilters[key], value: value} : {value: value, sortDirection: 'None'};
        setCurrentFilters((prevState) => (
            {
                ...prevState,
                [key]: preparedValue
            })
        );
    }

    return (
        <FilterForm>
            <FilterFormGroup>
                <InputText
                    className={'filterInputs'}
                    placeholder={'Наименование модели'}
                    value={currentFilters.name?.value || ''}
                    onChange={(e: any) => handleFilterFormChange('name', e.target.value)}/>
                <InputText
                    className={'filterInputs'}
                    placeholder={'Наименование типа'}
                    value={currentFilters.equipmentTypeName?.value || ''}
                    onChange={(e: any) => handleFilterFormChange('equipmentTypeName', e.target.value)}/>
                <InputText
                    className={'filterInputs'}
                    placeholder={'Параметры'}
                    value={currentFilters.equipmentParameters?.value || ''}
                    onChange={(e: any) => handleFilterFormChange('equipmentParameters', e.target.value)}/>
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'} ignoreJustifyContent>
                <Button size={"small"} variant={"outline"} onClick={handleFilterFormSave}>Сохранить</Button>
                <Button size={"small"} variant={"danger-outline"} onClick={handleFilterFormClear}>Сбросить</Button>
            </FilterFormGroup>
        </FilterForm>
    )
}