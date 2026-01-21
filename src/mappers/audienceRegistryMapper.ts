import {FilterType} from "../pageComponents/AudienceRegistry/AudienceRegistryFilterForm/AudienceRegistryFilterForm.tsx";
import {Nullable} from "../types/types.ts";
import {
    RoomLayoutModel,
    RoomNetTypeModel,
    RoomsFilterModel,
    RoomStatusModel,
    RoomTypeModel
} from "../types/apiTypes.ts";
import {
    formatDateToApiFormat,
    mapSelectValuesToArray,
    mapSingleSelectToBoolean,
    mapToMultiFilter,
    mapToSingleFilter, mapToSingleFilterNumber
} from "./mappers.ts";

export const mapFiltersToRoomsFilterModel = (filters: FilterType): Nullable<RoomsFilterModel> => {
    const roomTypesMapped = mapSelectValuesToArray(filters.roomTypes) as RoomTypeModel[] | null;
    const roomLayoutMapped = mapSelectValuesToArray(filters.roomLayout) as RoomLayoutModel[] | null;
    const netTypesMapped = mapSelectValuesToArray(filters.netTypes) as RoomNetTypeModel[] | null;
    const roomStatusesMapped = mapSelectValuesToArray(filters.roomStatuses) as RoomStatusModel[] | null;
    const conditioningMapped = mapSingleSelectToBoolean(filters.conditioning);

    const operatorDepartmentsMapped = filters.operatorDepartments
        ? filters.operatorDepartments.map((department) => department.value) as number[]
        : null;

    const result: RoomsFilterModel = {
        name: mapToSingleFilter(filters.name),
        description: mapToSingleFilter(filters.description),
        roomTypes: mapToMultiFilter(roomTypesMapped),
        roomLayout: mapToMultiFilter(roomLayoutMapped),
        seats: mapToSingleFilterNumber(filters.seats),
        computerSeats: mapToSingleFilterNumber(filters.computerSeats),
        netTypes: mapToMultiFilter(netTypesMapped),
        conditioning: mapToSingleFilter(conditioningMapped),
        operatorDepartments: mapToMultiFilter(operatorDepartmentsMapped),
        operator: mapToSingleFilter(filters.operator),
        owner: mapToSingleFilter(filters.owner),
        roomStatuses: mapToMultiFilter(roomStatusesMapped),
        fixDeadline: mapToSingleFilter(formatDateToApiFormat(filters.fixDeadline)),
    };

    console.log('RESULT: ', result);

    Object.keys(result).forEach(key => {
        if (result[key as keyof RoomsFilterModel] === null ||
            result[key as keyof RoomsFilterModel] === undefined) {
            delete result[key as keyof RoomsFilterModel];
        }
    });

    return Object.keys(result).length > 0 ? result : null;
};