import {createAction} from '@reduxjs/toolkit';
import {BookingTimeModel, RoomEventCoordinatorType} from '../types/apiTypes.ts';
import {Nullable} from '../types/types.ts';

const Action = {
    CHANGE_FULL_NAME: 'CHANGE_FULL_NAME',
    CHANGE_EMAIL: 'CHANGE_EMAIL',
    CHANGE_PHONE_NUMBER: 'CHANGE_PHONE_NUMBER',
    CHANGE_REASON: 'CHANGE_REASON',
    CHANGE_PARTICIPANTS_COUNT: 'CHANGE_PARTICIPANTS_COUNT',
    CHANGE_TECH_EMPLOYEE_REQUIRED: 'CHANGE_TECH_EMPLOYEE_REQUIRED',
    CHANGE_EVENT_HOST_FULL_NAME: 'CHANGE_EVENT_HOST_FULL_NAME',
    CHANGE_EVENT_COORDINATOR_TYPE: 'CHANGE_EVENT_COORDINATOR_TYPE',
    CHANGE_COORDINATOR_DEPARTMENT: 'CHANGE_COORDINATOR_DEPARTMENT',
    CHANGE_COORDINATOR: 'CHANGE_COORDINATOR',
    CHANGE_EVENT_NAME: 'CHANGE_EVENT_NAME',
    UPDATE_BOOKING_SCHEDULE: 'UPDATE_BOOKING_SCHEDULE',
};

export const changeFullNameHandler = createAction(
    Action.CHANGE_FULL_NAME, (value: string) => ({payload: value})
);

export const changeEmailHandler = createAction(
    Action.CHANGE_EMAIL, (value: string) => ({payload: value})
);

export const changePhoneNumberHandler = createAction(
    Action.CHANGE_PHONE_NUMBER, (value: string) => ({payload: value})
);

export const changeReasonHandler = createAction(
    Action.CHANGE_REASON, (value: string) => ({payload: value})
);

export const changeParticipantsCountHandler = createAction(
    Action.CHANGE_PARTICIPANTS_COUNT, (value: number) => ({payload: value})
);

export const changeTechEmployeeRequiredHandler = createAction(
    Action.CHANGE_TECH_EMPLOYEE_REQUIRED, (value: boolean) => ({payload: value})
);

export const changeEventHostFullNameHandler = createAction(
    Action.CHANGE_EVENT_HOST_FULL_NAME, (value: string) => ({payload: value})
);

export const changeEventCoordinatorTypeHandler = createAction(
    Action.CHANGE_EVENT_COORDINATOR_TYPE, (value: RoomEventCoordinatorType) => ({payload: value})
);

export const changeCoordinatorDepartmentHandler = createAction(
    Action.CHANGE_COORDINATOR_DEPARTMENT, (value: Nullable<{ id: string; title: string; }>) => ({payload: value})
);

export const changeCoordinatorHandler = createAction(
    Action.CHANGE_COORDINATOR, (value: Nullable<{ id: string; title: string; }>) => ({payload: value})
);

export const changeEventNameHandler = createAction(
    Action.CHANGE_EVENT_NAME, (value: string) => ({payload: value})
);

export const updateBookingScheduleHandler = createAction(
    Action.UPDATE_BOOKING_SCHEDULE, (value: BookingTimeModel) => ({payload: value})
);
