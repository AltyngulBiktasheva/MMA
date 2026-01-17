import { combineReducers } from '@reduxjs/toolkit';
import bookingFormReducer from './bookingFormSlice';
import roomsReducer from './slices/roomsSlice';
import equipmentTypesReducer from './slices/equipmentTypesSlice';
import equipmentSchemasReducer from './slices/equipmentSchemasSlice';
import equipmentsReducer from './slices/equipmentsSlice';
import instituteCoordinatorsReducer from './slices/instituteCoordinatorsSlice';
import operatorDepartmentsReducer from './slices/operatorDepartmentsSlice';
import bookingRequestsReducer from './slices/bookingRequestsSlice';

export const rootReducer = combineReducers({
    bookingForm: bookingFormReducer,
    rooms: roomsReducer,
    equipmentTypes: equipmentTypesReducer,
    equipmentSchemas: equipmentSchemasReducer,
    equipments: equipmentsReducer,
    instituteCoordinators: instituteCoordinatorsReducer,
    operatorDepartments: operatorDepartmentsReducer,
    bookingRequests: bookingRequestsReducer,
});

// Экспортируем тип RootState для TypeScript
export type RootState = ReturnType<typeof rootReducer>;