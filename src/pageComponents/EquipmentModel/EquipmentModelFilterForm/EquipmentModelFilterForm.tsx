import {FC, useState} from "react";
import {Search, Button} from "urfu-ui-kit-react";
import {FilterForm} from "../../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";
import {EquipmentSchemasFilterModel} from '../../../types/apiTypes.ts';
import {Nullable} from '../../../types/types.ts';

interface EquipmentModelFilterFormProps {
    onFilterFormSave: (filters: EquipmentSchemasFilterModel) => void;
}

export const EquipmentModelFilterForm: FC<EquipmentModelFilterFormProps> = ({onFilterFormSave}) => {
    const [currentSchemaName, setCurrentSchemaName] = useState<Nullable<string>>(null);
    const [currentTypeName, setCurrentTypeName] = useState<Nullable<string>>(null);
    const [currentParameters, setCurrentParameters] = useState<Nullable<string>>(null);

    const handleFilterFormSave = () => {
        onFilterFormSave({
            name: currentSchemaName === null ? null : { value: currentSchemaName, sortDirection: 'None' },
            equipmentTypeName: currentTypeName === null ? null :  { value: currentTypeName, sortDirection: 'None' },
            equipmentParameters: currentParameters === null ? null : { value: currentParameters, sortDirection: 'None' },
        });
    }
    const handleFilterFormExit = () => {
        setCurrentSchemaName(null);
        setCurrentTypeName(null);
        setCurrentParameters(null);
        document.querySelectorAll('.u-input').forEach((x) => x.value = '');
        handleFilterFormSave();
    }

    const handleSchemaNameChange = (item: string) => {
        setCurrentSchemaName(item);
    }
    const handleTypeNameChange = (item: string) => {
        setCurrentTypeName(item);
    }
    const handleParametersChange = (item: string) => {
        setCurrentParameters(item);
    }

    return (
        <FilterForm>
            <FilterFormGroup>
                <Search className={'filterInputs'} placeholder={'Наименование модели'} value={currentSchemaName} onChange={(e: any) => handleSchemaNameChange(e.target.value)}/>
                <Search className={'filterInputs'} placeholder={'Наименование типа'} value={currentTypeName} onChange={(e: any) => handleTypeNameChange(e.target.value)}/>
                <Search className={'filterInputs'} placeholder={'Параметры'} value={currentParameters} onChange={(e: any) => handleParametersChange(e.target.value)}/>
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'} ignoreJustifyContent>
                <Button size={"small"} variant={"outline"} onClick={handleFilterFormSave}>Сохранить</Button>
                <Button size={"small"} variant={"danger-outline"} onClick={handleFilterFormExit}>Сбросить</Button>
            </FilterFormGroup>
        </FilterForm>
    )
}