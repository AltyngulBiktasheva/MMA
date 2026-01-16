import {BookingRequestsFilterModel, BookingScheduleStatus, BookingStatus} from "../types/apiTypes.ts";
import {Nullable, SelectValue} from "../types/types.ts";
import {formatDateToApiFormat, mapSelectValuesToArray, mapToMultiFilter, mapToSingleFilter} from "./mappers.ts";
import {
    FilterFormType
} from "../pageComponents/BookingRequests/BookingRequestsFilterForm/BookingRequestsFilterForm.tsx";

export const mapFiltersToBookingRequestsFilterModel = (
    filters: FilterFormType
): Nullable<BookingRequestsFilterModel> => {
    // Маппим статусы
    const statusMapped = mapSelectValuesToArray(filters.status) as BookingStatus[] | null;
    const bookingScheduleStatusMapped = mapSelectValuesToArray(filters.bookingScheduleStatus) as BookingScheduleStatus[] | null;

    const roomsMapped = filters.rooms
        ? filters.rooms.map((room: SelectValue) => parseInt(`${room.value}`)).filter(num => !isNaN(num))
        : null;

    // Маппим дату создания
    const createdAtMapped = formatDateToApiFormat(filters.createdAt);

    const result: BookingRequestsFilterModel = {
        eventName: mapToSingleFilter(filters.eventName),
        rooms: mapToMultiFilter(roomsMapped),
        status: mapToMultiFilter(statusMapped),
        bookingScheduleStatus: mapToMultiFilter(bookingScheduleStatusMapped),
        createdAt: mapToSingleFilter(createdAtMapped),
    };

    // Удаляем null/undefined свойства
    Object.keys(result).forEach(key => {
        if (result[key as keyof BookingRequestsFilterModel] === null ||
            result[key as keyof BookingRequestsFilterModel] === undefined) {
            delete result[key as keyof BookingRequestsFilterModel];
        }
    });

    return Object.keys(result).length > 0 ? result : null;
};