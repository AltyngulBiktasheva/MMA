import {
    FilterParameterModel,
    FilterMultiParameterModel,
    RoomsFilterModel,
    RoomTypeModel, RoomLayoutModel, RoomNetTypeModel, RoomStatusModel
} from '../../../types/apiTypes';
import {Nullable, SelectValue} from '../../../types/types';
import {FilterType} from "./AudienceRegistryFilterForm.tsx";

const formatDateToApiFormat = (dateString: string | null): string | null => {
    if (!dateString) return null;

    try {
        const date = new Date(dateString);

        if (isNaN(date.getTime())) {
            console.warn('Invalid date format:', dateString);
            return null;
        }

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    } catch (error) {
        console.error('Error formatting date:', error);
        return null;
    }
};

const mapSingleSelectToBoolean = (value: SelectValue | null): Nullable<boolean> => {
    if (!value || value.value === 'Unspecified') return null;
    return value.value === 'True';
};

const mapSelectValuesToArray = (values: SelectValue[] | null): Nullable<(string | number)[]> => {
    if (!values || values.length === 0) return null;

    const result = values.map(v => v.value).filter(v => v !== 'Unspecified');
    return result.length > 0 ? result : null;
};

const mapToSingleFilter = <T>(value: T | null): Nullable<FilterParameterModel<T>> => {
    if (value === null || value === undefined || value === '') return null;

    return {
        value: value as T,
        sortDirection: 'None'
    };
};

const mapToMultiFilter = <T>(values: T[] | null): Nullable<FilterMultiParameterModel<T>> => {
    if (!values || values.length === 0) return null;

    return {
        values: values as T[],
        sortDirection: 'None'
    };
};

export const mapFiltersToRoomsFilterModel = (filters: FilterType): Nullable<RoomsFilterModel> => {
    const roomTypesMapped = mapSelectValuesToArray(filters.roomTypes) as RoomTypeModel[] | null;
    const roomLayoutMapped = mapSelectValuesToArray(filters.roomLayout) as RoomLayoutModel[] | null;
    const netTypesMapped = mapSelectValuesToArray(filters.netTypes) as RoomNetTypeModel[] | null;
    const roomStatusesMapped = mapSelectValuesToArray(filters.roomStatuses) as RoomStatusModel[] | null;
    const conditioningMapped = mapSingleSelectToBoolean(filters.conditioning);

    const operatorDepartmentsMapped = filters.operatorDepartments
        ? filters.operatorDepartments as number[]
        : null;

    const result: RoomsFilterModel = {
        name: mapToSingleFilter(filters.name),
        description: mapToSingleFilter(filters.description),
        roomTypes: mapToMultiFilter(roomTypesMapped),
        roomLayout: mapToMultiFilter(roomLayoutMapped),
        seats: mapToSingleFilter(filters.seats),
        computerSeats: mapToSingleFilter(filters.computerSeats),
        netTypes: mapToMultiFilter(netTypesMapped),
        conditioning: mapToSingleFilter(conditioningMapped),
        operatorDepartments: mapToMultiFilter(operatorDepartmentsMapped),
        operator: mapToSingleFilter(filters.operator),
        owner: mapToSingleFilter(filters.owner),
        roomStatuses: mapToMultiFilter(roomStatusesMapped),
        fixDeadline: mapToSingleFilter(formatDateToApiFormat(filters.fixDeadline)),
    };

    Object.keys(result).forEach(key => {
        if (result[key as keyof RoomsFilterModel] === null ||
            result[key as keyof RoomsFilterModel] === undefined) {
            delete result[key as keyof RoomsFilterModel];
        }
    });

    return Object.keys(result).length > 0 ? result : null;
};