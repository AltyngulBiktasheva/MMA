import {FC, useState} from "react";
import {FilterForm} from "../../../components/FilterForm/FilterForm.tsx";
import {FilterFormGroup} from "../../../components/FilterForm/FilterFormGroup/FilterFormGroup.tsx";
import {Button, Multiselect, Search} from "urfu-ui-kit-react";
import {equipmentStatus} from '../../../constants/enums.ts';
import {
    EquipmentSchemaModel,
    EquipmentsFilterModel,
    EquipmentStatus,
    EquipmentTypeModel,
    RoomModel,
} from '../../../types/apiTypes.ts';
import {Nullable, SelectValue} from '../../../types/types.ts';

interface EquipmentRegistryFilterFormProps {
    onFilterFormSave: (filters: EquipmentsFilterModel) => void;
    rooms: RoomModel[];
    equipmentTypes: EquipmentTypeModel[];
    equipmentSchemas: EquipmentSchemaModel[];
}

type FilterValues = {
    rooms: SelectValue[];
    equipmentTypes: SelectValue[];
    equipmentSchemas: SelectValue[];
    statuses: SelectValue[];
}

type FilterKeys = keyof FilterValues;

export const EquipmentRegistryFilterForm: FC<EquipmentRegistryFilterFormProps> = ({onFilterFormSave, rooms, equipmentTypes, equipmentSchemas}) => {
    const [currentRoomIds, setCurrentRoomIds] = useState<number[]>([]);
    const [currentEquipmentTypeIds, setCurrentEquipmentTypeIds] = useState<number[]>([]);
    const [currentEquipmentSchemaIds, setCurrentEquipmentSchemaIds] = useState<number[]>([]);
    const [currentSerialNumber, setCurrentSerialNumber] = useState<Nullable<string>>(null);
    const [currentInventoryNumber, setCurrentInventoryNumber] = useState<Nullable<string>>(null);
    const [currentStatuses, setCurrentStatuses] = useState<EquipmentStatus[]>([]);

    const [selectedFilters, setSelectedFilters] = useState<FilterValues>({
        rooms: [],
        equipmentTypes: [],
        equipmentSchemas: [],
        statuses: [],
    });

    const handleFilterFormSave = () => {
        const roomIds = rooms
            .filter((room) => selectedFilters.rooms.find((filterRoom) => filterRoom.label === room.name))
            .map((room) => +room.id)
        setCurrentRoomIds(roomIds);
        const equipmentTypeIds = equipmentTypes
            .filter((equipmentType) => selectedFilters.equipmentTypes.find((filterEquipmentType) => filterEquipmentType.label === equipmentType.name))
            .map((equipmentType) => +equipmentType.id)
        setCurrentEquipmentTypeIds(equipmentTypeIds);
        const equipmentSchemaIds = equipmentSchemas
            .filter((equipmentSchema) => selectedFilters.equipmentSchemas.find((filterEquipmentSchema) => filterEquipmentSchema.label === equipmentSchema.name))
            .map((equipmentSchema) => +equipmentSchema.id)
        setCurrentEquipmentSchemaIds(equipmentSchemaIds);
        const statuses = equipmentStatus
            .filter((status) => selectedFilters.statuses.find((filterStatus) => filterStatus.value === status.value))
            .map((status) => {
                switch (status.label) {
                    case 'Не выбрано':
                        return 'Unspecified';
                    case 'Исправно':
                        return 'Ok';
                    case 'Неисправно':
                        return 'Malfunction';
                    case 'Сообщение об ошибке':
                        return 'Error';
                }
            })
        setCurrentStatuses(statuses)

        onFilterFormSave({
            rooms: currentRoomIds.length === 0 ? null : { values: currentRoomIds, sortDirection: 'None' },
            types: currentEquipmentTypeIds.length === 0 ? null : { values: currentEquipmentTypeIds, sortDirection: 'None' },
            schemas: currentEquipmentSchemaIds.length === 0 ? null : { values: currentEquipmentSchemaIds, sortDirection: 'None' },
            serialNumber: currentSerialNumber === null ? null : { value: currentSerialNumber, sortDirection: 'None' },
            inventoryNumber: currentInventoryNumber === null ? null : { value: currentInventoryNumber, sortDirection: 'None' },
            statuses: currentStatuses.length === 0 ? null : { values: currentStatuses, sortDirection: 'None' },
        });
    }
    const handleFilterFormExit = () => {
        setCurrentRoomIds([]);
        setCurrentEquipmentTypeIds([]);
        setCurrentEquipmentSchemaIds([]);
        setCurrentSerialNumber(null);
        setCurrentInventoryNumber(null);
        setCurrentStatuses([]);

        document.querySelectorAll('.u-input').forEach((x) => x.value = '');

        setSelectedFilters({
            rooms: [],
            equipmentTypes: [],
            equipmentSchemas: [],
            statuses: [],
        });

        handleFilterFormSave();
    }

    const handleOnFiltersChange = (value: SelectValue, key: FilterKeys) => {
        setSelectedFilters((prevState) => ({...prevState, [key]: value}));
    }
    const handleSerialNumberChange = (item: string) => {
        setCurrentSerialNumber(item);
    }
    const handleInventoryNumberChange = (item: string) => {
        setCurrentInventoryNumber(item);
    }

    return (
        <FilterForm>
            <FilterFormGroup>
                <Multiselect
                    options={[...rooms?.map((room, index) => {
                        return { label: room.name, value: index + 1 }
                    })]}
                    placeholder={'Аудитории'}
                    className={'filterInputs'}
                    values={selectedFilters.rooms}
                    setValues={(e: SelectValue) => {handleOnFiltersChange(e, 'rooms')}}
                    isSearchable
                />
                <Multiselect
                    options={[...equipmentTypes?.map((equipmentType, index) => {
                        return { label: equipmentType.name, value: index + 1 }
                    })]}
                    placeholder={'Типы оборудования'}
                    className={'filterInputs'}
                    values={selectedFilters.equipmentTypes}
                    setValues={(e: SelectValue) => {handleOnFiltersChange(e, 'equipmentTypes')}}
                    isSearchable
                />
                <Multiselect
                    options={[...equipmentSchemas?.filter((equipmentSchema) =>
                            selectedFilters.equipmentTypes.find((equipmentType) =>
                                equipmentType.label === equipmentSchema.type.name))
                        .map((equipmentSchema, index) => {
                            return { label: equipmentSchema.name, value: index + 1 }
                        })
                    ]}
                    placeholder={'Модели оборудования'}
                    className={'filterInputs'}
                    values={selectedFilters.equipmentSchemas}
                    setValues={(e: SelectValue) => {handleOnFiltersChange(e, 'equipmentSchemas')}}
                    isSearchable
                />
                <Multiselect
                    options={equipmentStatus}
                    placeholder={'Статусы'}
                    className={'filterInputs'}
                    values={selectedFilters.statuses}
                    setValues={(e: SelectValue) => {handleOnFiltersChange(e, 'statuses')}}
                />
                <Search
                    placeholder={'Серийный номер'}
                    className={'filterInputs'}
                    value={currentSerialNumber}
                    onChange={(e: any) => handleSerialNumberChange(e.target.value)}
                />
                <Search
                    placeholder={'Инвентарный номер'}
                    className={'filterInputs'}
                    value={currentInventoryNumber}
                    onChange={(e: any) => handleInventoryNumberChange(e.target.value)}
                />
            </FilterFormGroup>

            <FilterFormGroup gap={'24px'} ignoreJustifyContent>
                <Button size={"small"} variant={"outline"} onClick={handleFilterFormSave}>Сохранить</Button>
                <Button size={"small"} variant={"danger-outline"} onClick={handleFilterFormExit}>Сбросить</Button>
            </FilterFormGroup>
        </FilterForm>
    )
}