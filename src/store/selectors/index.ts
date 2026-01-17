import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../rootReducer.ts';

// Rooms Selectors
export const selectRoomsState = (state: RootState) => state.rooms.roomsList;
export const selectRooms = createSelector(
    [selectRoomsState],
    (roomsState) => roomsState.data || []
);
export const selectRoomsLoading = createSelector(
    [selectRoomsState],
    (roomsState) => roomsState.loading
);
export const selectRoomsPagination = createSelector(
    [selectRoomsState],
    (roomsState) => roomsState.pagination
);

// Equipment Types Selectors
export const selectEquipmentTypesState = (state: RootState) => state.equipmentTypes.equipmentTypesList;
export const selectEquipmentTypes = createSelector(
    [selectEquipmentTypesState],
    (typesState) => typesState.data || []
);
export const selectEquipmentTypesLoading = createSelector(
    [selectEquipmentTypesState],
    (typesState) => typesState.loading
);

// Equipment Schemas Selectors
export const selectEquipmentSchemasState = (state: RootState) => state.equipmentSchemas.equipmentSchemasList;
export const selectEquipmentSchemas = createSelector(
    [selectEquipmentSchemasState],
    (schemasState) => schemasState.data || []
);
export const selectEquipmentSchemasLoading = createSelector(
    [selectEquipmentSchemasState],
    (schemasState) => schemasState.loading
);

// Equipments Selectors
export const selectEquipmentsState = (state: RootState) => state.equipments.equipmentsList;
export const selectEquipments = createSelector(
    [selectEquipmentsState],
    (equipmentsState) => equipmentsState.data || []
);
export const selectEquipmentsLoading = createSelector(
    [selectEquipmentsState],
    (equipmentsState) => equipmentsState.loading
);

// Institute Coordinators Selectors
export const selectInstituteCoordinatorsState = (state: RootState) =>
    state.instituteCoordinators.instituteCoordinatorsList;
export const selectInstituteCoordinators = createSelector(
    [selectInstituteCoordinatorsState],
    (coordinatorsState) => coordinatorsState.data || []
);
export const selectResponsibleList = (state: RootState) =>
    state.instituteCoordinators.responsibleList.data || [];
export const selectDepartmentsList = (state: RootState) =>
    state.instituteCoordinators.departmentsList.data || [];

// Operator Departments Selectors
export const selectOperatorDepartmentsState = (state: RootState) =>
    state.operatorDepartments.operatorDepartmentsList;
export const selectOperatorDepartments = createSelector(
    [selectOperatorDepartmentsState],
    (departmentsState) => departmentsState.data || []
);
export const selectOperatorsList = (state: RootState) =>
    state.operatorDepartments.operatorsList.data || [];

// Booking Requests Selectors
export const selectBookingRequestsState = (state: RootState) =>
    state.bookingRequests.bookingRequestsList;
export const selectBookingRequests = createSelector(
    [selectBookingRequestsState],
    (requestsState) => requestsState.data || []
);
export const selectAvailableRooms = (state: RootState) =>
    state.bookingRequests.availableRooms.data || [];