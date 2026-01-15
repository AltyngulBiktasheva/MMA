import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {BookingTimeModel, LkEmployeeDto, RoomEventCoordinatorType} from '../types/apiTypes.ts';
import {Nullable} from '../types/types.ts';
import {
    changeCoordinatorDepartmentHandler,
    changeCoordinatorHandler,
    changeEmailHandler, changeEventCoordinatorTypeHandler, changeEventHostFullNameHandler, changeEventNameHandler,
    changeFullNameHandler,
    changeParticipantsCountHandler,
    changePhoneNumberHandler,
    changeReasonHandler, changeTechEmployeeRequiredHandler, updateBookingScheduleHandler
} from './actions.ts';

interface BookingFormState {
    fullName: Nullable<string>;
    email: Nullable<string>;
    phoneNumber: Nullable<string>;
    reason: Nullable<string>;
    participantsCount: Nullable<number>;
    techEmployeeRequired: Nullable<boolean>;
    eventHostFullName: Nullable<string>;
    eventCoordinatorType: Nullable<RoomEventCoordinatorType>;
    coordinatorDepartment: Nullable<{ id: string; title: string; }>;
    coordinator: Nullable<{ id: string; title: string; }>;
    eventName: Nullable<string>;
    bookingSchedule: BookingTimeModel[];
}

const initialState: BookingFormState = {
    fullName: null,
    email: null,
    phoneNumber: null,
    reason: null,
    participantsCount: null,
    techEmployeeRequired: null,
    eventHostFullName: null,
    eventCoordinatorType: null,
    coordinatorDepartment: null,
    coordinator: null,
    eventName: null,
    bookingSchedule: [],
};

const bookingFormSlice = createSlice({
    name: 'bookingForm',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(
                changeFullNameHandler,
                (state: BookingFormState, action: PayloadAction<string>) => {
                    state.fullName = action.payload;
                },
            )
            .addCase(
                changeEmailHandler,
                (state: BookingFormState, action: PayloadAction<string>) => {
                    state.email = action.payload;
                },
            )
            .addCase(
                changePhoneNumberHandler,
                (state: BookingFormState, action: PayloadAction<string>) => {
                    state.phoneNumber = action.payload;
                },
            )
            .addCase(
                changeReasonHandler,
                (state: BookingFormState, action: PayloadAction<string>) => {
                    state.reason = action.payload;
                },
            )
            .addCase(
                changeParticipantsCountHandler,
                (state: BookingFormState, action: PayloadAction<number>) => {
                    state.participantsCount = action.payload;
                },
            )
            .addCase(
                changeTechEmployeeRequiredHandler,
                (state: BookingFormState, action: PayloadAction<boolean>) => {
                    state.techEmployeeRequired = action.payload;
                },
            )
            .addCase(
                changeEventHostFullNameHandler,
                (state: BookingFormState, action: PayloadAction<string>) => {
                    state.eventHostFullName = action.payload;
                },
            )
            .addCase(
                changeEventCoordinatorTypeHandler,
                (state: BookingFormState, action: PayloadAction<RoomEventCoordinatorType>) => {
                    state.eventCoordinatorType = action.payload;
                },
            )
            .addCase(
                changeCoordinatorDepartmentHandler,
                (state: BookingFormState, action: PayloadAction<Nullable<{ id: string; title: string; }>>) => {
                    state.coordinatorDepartment = action.payload;
                },
            )
            .addCase(
                changeCoordinatorHandler,
                (state: BookingFormState, action: PayloadAction<Nullable<{ id: string; title: string; }>>) => {
                    state.coordinator = action.payload;
                },
            )
            .addCase(
                changeEventNameHandler,
                (state: BookingFormState, action: PayloadAction<string>) => {
                    state.eventName = action.payload;
                },
            )
            .addCase(
                updateBookingScheduleHandler,
                (state: BookingFormState, action: PayloadAction<BookingTimeModel>) => {
                    if (state.bookingSchedule.find((model) => model === action.payload)) {
                        state.bookingSchedule = state.bookingSchedule.filter((model) => model !== action.payload);
                    } else {
                        state.bookingSchedule.push(action.payload);
                    }
                },
            )
    },
});

export default bookingFormSlice.reducer;
