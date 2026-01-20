import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from './index';
import type {RootState} from "./rootReducer.ts";
import {
    BookingRequestsFilterModel,
    CreateBookingRequestModel,
    CreateEquipmentModel,
    CreateEquipmentSchemaModel,
    CreateEquipmentTypeModel,
    CreateInstituteCoordinatorModel,
    CreateOperatorDepartmentModel,
    CreateRoomModel,
    EquipmentSchemasFilterModel,
    EquipmentsFilterModel,
    EquipmentTypesFilterModel,
    GetBookingRequestsModel,
    GetEquipmentSchemasModel,
    GetEquipmentsModel,
    GetEquipmentTypesModel, GetFreeRoomsRequest,
    GetInstituteCoordinatorsModel,
    GetOperatorDepartmentsModel,
    GetRoomsModel,
    InstituteCoordinatorsFilterModel,
    JsonPatchDocumentOfPatchBookingRequestModel,
    JsonPatchDocumentOfPatchEquipmentModel,
    JsonPatchDocumentOfPatchEquipmentSchemaModel,
    JsonPatchDocumentOfPatchEquipmentTypeModel,
    JsonPatchDocumentOfPatchInstituteCoordinatorModel,
    JsonPatchDocumentOfPatchOperatorDepartmentModel,
    JsonPatchDocumentOfPatchRoomModel,
    OperatorDepartmentsFilterModel,
    RoomsFilterModel
} from "../types/apiTypes.ts";
import {
    autocompleteRoom,
    createRoom,
    fetchRoom,
    fetchRooms,
    fetchRoomSchedule, resetAutocompleteResults,
    resetRoomFilters, resetRoomSchedule,
    setRoomFilters,
    updateRoom
} from './slices/roomsSlice.ts';
import {Nullable} from "../types/types.ts";
import {
    createEquipmentType,
    fetchEquipmentType,
    fetchEquipmentTypes,
    resetEquipmentTypesFilters, setEquipmentTypesFilters,
    updateEquipmentType
} from "./slices/equipmentTypesSlice.ts";
import {
    createEquipmentSchema,
    fetchEquipmentSchema,
    fetchEquipmentSchemas,
    resetEquipmentSchemasFilters,
    setEquipmentSchemasFilters,
    updateEquipmentSchema
} from "./slices/equipmentSchemasSlice.ts";
import {
    createEquipment,
    fetchEquipment,
    fetchEquipments, resetEquipmentsFilters,
    setEquipmentsFilters,
    updateEquipment
} from './slices/equipmentsSlice.ts';
import {
    createInstituteCoordinator, fetchDepartmentsList,
    fetchInstituteCoordinator,
    fetchInstituteCoordinators,
    fetchResponsibleList, resetInstituteCoordinatorsFilters, setInstituteCoordinatorsFilters,
    updateInstituteCoordinator
} from './slices/instituteCoordinatorsSlice.ts';
import {
    createOperatorDepartment,
    fetchOperatorDepartment,
    fetchOperatorDepartments, fetchOperatorsList, resetOperatorDepartmentsFilters, setOperatorDepartmentsFilters,
    updateOperatorDepartment
} from './slices/operatorDepartmentsSlice.ts';
import {
    createBookingRequest, fetchAvailableRooms,
    fetchBookingRequest,
    fetchBookingRequests, resetBookingFilters, setBookingFilters,
    updateBookingRequest
} from "./slices/bookingRequestsSlice.ts";

// Базовые хуки
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Room Hooks
export const useRooms = () => {
    const dispatch = useAppDispatch();
    const roomsState = useAppSelector(state => state.rooms);

    return {
        roomsList: roomsState.roomsList,
        currentRoom: roomsState.currentRoom,
        roomSchedule: roomsState.roomSchedule,
        autocompleteResults: roomsState.autocompleteResults,
        filters: roomsState.filters,

        fetchRooms: (params: GetRoomsModel) => dispatch(fetchRooms(params)),
        fetchRoom: (roomId: number | string) => dispatch(fetchRoom(roomId)),
        createRoom: (roomData: CreateRoomModel) => dispatch(createRoom(roomData)),
        updateRoom: (roomId: number, patchDocument: JsonPatchDocumentOfPatchRoomModel) =>
            dispatch(updateRoom({ roomId, patchDocument })),
        fetchRoomSchedule: (params: { roomId?: number; date?: string }) => dispatch(fetchRoomSchedule(params)),
        autocompleteRoom: (roomName: string) => dispatch(autocompleteRoom(roomName)),
        setRoomsFilters: (filters: Nullable<RoomsFilterModel>) => dispatch(setRoomFilters(filters)),
        resetFilters: () => dispatch(resetRoomFilters()),
        resetRoomSchedule: () => dispatch(resetRoomSchedule()),
        resetAutocompleteResults: () => dispatch(resetAutocompleteResults()),
    };
};

// Equipment Types Hooks
export const useEquipmentTypes = () => {
    const dispatch = useAppDispatch();
    const equipmentTypesState = useAppSelector(state => state.equipmentTypes);

    return {
        equipmentTypesList: equipmentTypesState.equipmentTypesList,
        currentEquipmentType: equipmentTypesState.currentEquipmentType,
        filters: equipmentTypesState.filters,

        fetchEquipmentTypes: (params: GetEquipmentTypesModel) => dispatch(fetchEquipmentTypes(params)),
        fetchEquipmentType: (equipmentTypeId: number) => dispatch(fetchEquipmentType(equipmentTypeId)),
        createEquipmentType: (equipmentTypeData: CreateEquipmentTypeModel) =>
            dispatch(createEquipmentType(equipmentTypeData)),
        updateEquipmentType: (equipmentTypeId: number, patchDocument: JsonPatchDocumentOfPatchEquipmentTypeModel) =>
            dispatch(updateEquipmentType({ equipmentTypeId, patchDocument })),
        setEquipmentTypesFilters: (filters: Nullable<EquipmentTypesFilterModel>) => dispatch(setEquipmentTypesFilters(filters)),
        resetFilters: () => dispatch(resetEquipmentTypesFilters()),
    };
};

// Equipment Schemas Hooks
export const useEquipmentSchemas = () => {
    const dispatch = useAppDispatch();
    const equipmentSchemasState = useAppSelector(state => state.equipmentSchemas);

    return {
        equipmentSchemasList: equipmentSchemasState.equipmentSchemasList,
        currentEquipmentSchema: equipmentSchemasState.currentEquipmentSchema,
        filters: equipmentSchemasState.filters,

        fetchEquipmentSchemas: (params: GetEquipmentSchemasModel) => dispatch(fetchEquipmentSchemas(params)),
        fetchEquipmentSchema: (equipmentSchemaId: number) => dispatch(fetchEquipmentSchema(equipmentSchemaId)),
        createEquipmentSchema: (equipmentSchemaData: CreateEquipmentSchemaModel) =>
            dispatch(createEquipmentSchema(equipmentSchemaData)),
        updateEquipmentSchema: (equipmentSchemaId: number, patchDocument: JsonPatchDocumentOfPatchEquipmentSchemaModel) =>
            dispatch(updateEquipmentSchema({ equipmentSchemaId, patchDocument })),
        setEquipmentSchemasFilters: (filters: Nullable<EquipmentSchemasFilterModel>) => dispatch(setEquipmentSchemasFilters(filters)),
        resetFilters: () => dispatch(resetEquipmentSchemasFilters()),
    };
};

// Equipments Hooks
export const useEquipments = () => {
    const dispatch = useAppDispatch();
    const equipmentsState = useAppSelector(state => state.equipments);

    return {
        equipmentsList: equipmentsState.equipmentsList,
        currentEquipment: equipmentsState.currentEquipment,
        filters: equipmentsState.filters,

        fetchEquipments: (params: GetEquipmentsModel) => dispatch(fetchEquipments(params)),
        fetchEquipment: (equipmentId: number) => dispatch(fetchEquipment(equipmentId)),
        createEquipment: (equipmentData: CreateEquipmentModel) => dispatch(createEquipment(equipmentData)),
        updateEquipment: (equipmentId: number, patchDocument: JsonPatchDocumentOfPatchEquipmentModel) =>
            dispatch(updateEquipment({ equipmentId, patchDocument })),
        setEquipmentFilters: (filters: Nullable<EquipmentsFilterModel>) => dispatch(setEquipmentsFilters(filters)),
        resetFilters: () => dispatch(resetEquipmentsFilters()),
    };
};

// Institute Coordinators Hooks
export const useInstituteCoordinators = () => {
    const dispatch = useAppDispatch();
    const instituteCoordinatorsState = useAppSelector(state => state.instituteCoordinators);

    return {
        instituteCoordinatorsList: instituteCoordinatorsState.instituteCoordinatorsList,
        currentInstituteCoordinator: instituteCoordinatorsState.currentInstituteCoordinator,
        responsibleList: instituteCoordinatorsState.responsibleList,
        departmentsList: instituteCoordinatorsState.departmentsList,
        filters: instituteCoordinatorsState.filters,

        fetchInstituteCoordinators: (params: GetInstituteCoordinatorsModel) =>
            dispatch(fetchInstituteCoordinators(params)),
        fetchInstituteCoordinator: (instituteResponsibleId: number) =>
            dispatch(fetchInstituteCoordinator(instituteResponsibleId)),
        createInstituteCoordinator: (coordinatorData: CreateInstituteCoordinatorModel) =>
            dispatch(createInstituteCoordinator(coordinatorData)),
        updateInstituteCoordinator: (
            instituteResponsibleId: number,
            patchDocument: JsonPatchDocumentOfPatchInstituteCoordinatorModel
        ) => dispatch(updateInstituteCoordinator({ instituteResponsibleId, patchDocument })),
        fetchResponsibleList: () => dispatch(fetchResponsibleList()),
        fetchDepartmentsList: () => dispatch(fetchDepartmentsList()),
        setInstituteResponsibleFilters: (filters: Nullable<InstituteCoordinatorsFilterModel>) => dispatch(setInstituteCoordinatorsFilters(filters)),
        resetFilters: () => dispatch(resetInstituteCoordinatorsFilters()),
    };
};

// Operator Departments Hooks
export const useOperatorDepartments = () => {
    const dispatch = useAppDispatch();
    const operatorDepartmentsState = useAppSelector(state => state.operatorDepartments);

    return {
        operatorDepartmentsList: operatorDepartmentsState.operatorDepartmentsList,
        currentOperatorDepartment: operatorDepartmentsState.currentOperatorDepartment,
        operatorsList: operatorDepartmentsState.operatorsList,
        filters: operatorDepartmentsState.filters,

        fetchOperatorDepartments: (params: GetOperatorDepartmentsModel) =>
            dispatch(fetchOperatorDepartments(params)),
        fetchOperatorDepartment: (id: number) => dispatch(fetchOperatorDepartment(id)),
        createOperatorDepartment: (departmentData: CreateOperatorDepartmentModel) =>
            dispatch(createOperatorDepartment(departmentData)),
        updateOperatorDepartment: (id: number, patchDocument: JsonPatchDocumentOfPatchOperatorDepartmentModel) =>
            dispatch(updateOperatorDepartment({ id, patchDocument })),
        fetchOperatorsList: () => dispatch(fetchOperatorsList()),
        setOperatorDepartmentsFilters: (filters: Nullable<OperatorDepartmentsFilterModel>) => dispatch(setOperatorDepartmentsFilters(filters)),
        resetFilters: () => dispatch(resetOperatorDepartmentsFilters()),
    };
};

// Booking Requests Hooks
export const useBookingRequests = () => {
    const dispatch = useAppDispatch();
    const bookingRequestsState = useAppSelector(state => state.bookingRequests);

    return {
        bookingRequestsList: bookingRequestsState.bookingRequestsList,
        currentBookingRequest: bookingRequestsState.currentBookingRequest,
        availableRooms: bookingRequestsState.availableRooms,
        filters: bookingRequestsState.filters,

        fetchBookingRequests: (params: GetBookingRequestsModel) =>
            dispatch(fetchBookingRequests(params)),
        fetchBookingRequest: (bookingRequestId: number) =>
            dispatch(fetchBookingRequest(bookingRequestId)),
        createBookingRequest: (bookingRequestData: CreateBookingRequestModel) =>
            dispatch(createBookingRequest(bookingRequestData)),
        updateBookingRequest: (
            bookingRequestId: number,
            patchDocument: JsonPatchDocumentOfPatchBookingRequestModel
        ) => dispatch(updateBookingRequest({ bookingRequestId, patchDocument })),
        fetchAvailableRooms: (params: GetFreeRoomsRequest) =>
            dispatch(fetchAvailableRooms(params)),
        setBookingFilters: (filters: Nullable<BookingRequestsFilterModel>) => dispatch(setBookingFilters(filters)),
        resetFilters: () => dispatch(resetBookingFilters()),
    };
};