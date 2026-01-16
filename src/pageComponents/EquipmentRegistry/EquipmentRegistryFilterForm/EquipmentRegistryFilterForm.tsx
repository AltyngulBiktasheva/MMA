import {FC, useState} from "react";
import {FilterForm} from "../../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";
import {Button, Multiselect, Search} from "urfu-ui-kit-react";
import {equipmentStatus} from '../../../constants/enums.ts';
import {
    EquipmentSchemaModel,
    EquipmentsFilterModel,
    EquipmentTypeModel,
    RoomModel,
} from '../../../types/apiTypes.ts';
import {Nullable, SelectValue} from '../../../types/types.ts';
import {mapToSelectValue} from "./utils.ts";
import {mapFiltersToEquipmentsFilterModel} from "../../../mappers/equipmentRegistryMapper.ts";

interface EquipmentRegistryFilterFormProps {
    setFilters: (filters: Nullable<EquipmentsFilterModel>) => void;
    rooms: RoomModel[];
    equipmentTypes: EquipmentTypeModel[];
    equipmentSchemas: EquipmentSchemaModel[];
}

export type FilterFormType = {
    rooms: Nullable<SelectValue[]>;
    types: Nullable<SelectValue[]>;
    schemas: Nullable<SelectValue[]>;
    inventoryNumber: Nullable<string>;
    serialNumber: Nullable<string>;
    statuses: Nullable<SelectValue[]>;
}

type FilterKeys = keyof FilterFormType;

const defaultFilters: FilterFormType = {
    rooms: null,
    types: null,
    statuses: null,
    schemas: null,
    inventoryNumber: null,
    serialNumber: null,
};

export const EquipmentRegistryFilterForm: FC<EquipmentRegistryFilterFormProps> = ({setFilters, rooms, equipmentTypes, equipmentSchemas}) => {
    const [currentFilters, setCurrentFilters] = useState<FilterFormType>(defaultFilters);

    const handleFilterFormChange = (key: FilterKeys, value: Nullable<SelectValue[] | SelectValue | string>) => {
        setCurrentFilters((prevState) => ({...prevState, [key]: value}));
    };

    const handleFilterFormSave = () => {
        console.log(currentFilters);
        const preparedFilters = mapFiltersToEquipmentsFilterModel(currentFilters);
        console.log(preparedFilters);
        setFilters(preparedFilters)
    };

    const handleFilterFormClear = () => {
        setCurrentFilters(defaultFilters);
        setFilters(null);
    };

    return (
        <FilterForm>
            <FilterFormGroup>
                <Multiselect
                    values={currentFilters.rooms || []}
                    options={mapToSelectValue(rooms)}
                    placeholder={'Аудитории'}
                    setValues={(e: SelectValue) => {handleFilterFormChange('rooms', e)}}
                    className={'filterInputs'}
                    isSearchable
                />
                <Multiselect
                    values={currentFilters.types || []}
                    options={mapToSelectValue(equipmentTypes)}
                    placeholder={'Типы оборудования'}
                    className={'filterInputs'}
                    setValues={(e: SelectValue) => {handleFilterFormChange('types', e)}}
                    isSearchable
                />
                <Multiselect
                    values={currentFilters.schemas || []}
                    options={mapToSelectValue(equipmentSchemas)}
                    placeholder={'Модели оборудования'}
                    className={'filterInputs'}
                    setValues={(e: SelectValue) => {handleFilterFormChange('schemas', e)}}
                    isSearchable
                />
                <Multiselect
                    values={currentFilters.statuses || []}
                    options={equipmentStatus}
                    placeholder={'Статусы'}
                    className={'filterInputs'}
                    setValues={(e: SelectValue) => {handleFilterFormChange('statuses', e)}}
                />
                <Search
                    placeholder={'Серийный номер'}
                    className={'filterInputs'}
                    value={currentFilters.serialNumber || ''}
                    onChange={(e: any) => handleFilterFormChange('serialNumber', e.target.value)}
                />
                <Search
                    placeholder={'Инвентарный номер'}
                    className={'filterInputs'}
                    value={currentFilters.inventoryNumber || ''}
                    onChange={(e: any) => handleFilterFormChange('inventoryNumber', e.target.value)}
                />
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'} ignoreJustifyContent>
                <Button size={"small"} variant={"outline"} onClick={handleFilterFormSave}>Сохранить</Button>
                <Button size={"small"} variant={"danger-outline"} onClick={handleFilterFormClear}>Сбросить</Button>
            </FilterFormGroup>
        </FilterForm>
    )
}