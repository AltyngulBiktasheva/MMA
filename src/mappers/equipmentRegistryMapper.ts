import {
    FilterFormType,
} from "../pageComponents/EquipmentRegistry/EquipmentRegistryFilterForm/EquipmentRegistryFilterForm.tsx";
import {Nullable, SelectValue} from "../types/types.ts";
import {EquipmentsFilterModel, EquipmentStatus} from "../types/apiTypes.ts";
import {mapSelectValuesToArray, mapToMultiFilter, mapToSingleFilter} from "./mappers.ts";

const mapSelectValuesToNumberArray = (values: SelectValue[] | null): number[] | null => {
    if (!values || values.length === 0) return null;

    const numbers = values.map(item => {
        const num = Number(item.value);
        return isNaN(num) ? null : num;
    }).filter((num): num is number => num !== null);

    return numbers.length > 0 ? numbers : null;
};

export const mapFiltersToEquipmentsFilterModel = (
    filters: FilterFormType
): Nullable<EquipmentsFilterModel> => {
    const roomsMapped = mapSelectValuesToNumberArray(filters.rooms);
    const typesMapped = mapSelectValuesToNumberArray(filters.types);
    const schemasMapped = mapSelectValuesToNumberArray(filters.schemas);

    const statusesMapped = mapSelectValuesToArray(filters.statuses) as EquipmentStatus[] | null;

    const result: EquipmentsFilterModel = {
        rooms: mapToMultiFilter(roomsMapped),
        types: mapToMultiFilter(typesMapped),
        schemas: mapToMultiFilter(schemasMapped),
        inventoryNumber: mapToSingleFilter(filters.inventoryNumber),
        serialNumber: mapToSingleFilter(filters.serialNumber),
        statuses: mapToMultiFilter(statusesMapped),
    };

    // Удаляем null/undefined свойства
    Object.keys(result).forEach(key => {
        if (result[key as keyof EquipmentsFilterModel] === null ||
            result[key as keyof EquipmentsFilterModel] === undefined) {
            delete result[key as keyof EquipmentsFilterModel];
        }
    });

    return Object.keys(result).length > 0 ? result : null;
};