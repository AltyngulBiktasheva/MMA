import { useState, useCallback } from 'react';
import { axiosApiClient } from '../api/api.ts';
import {
    // Booking Requests
    GetBookingRequestsModel,
    CreateBookingRequestModel,
    BookingRequestModel,
    JsonPatchDocumentOfPatchBookingRequestModel,
    AutocompleteEventHostResponseModel,
    GetFreeRoomsRequest,
    FreeRoomInfo,

    // Equipment Types
    GetEquipmentTypesModel,
    CreateEquipmentTypeModel,
    EquipmentTypeModel,
    JsonPatchDocumentOfPatchEquipmentTypeModel,

    // Equipment Schemas
    GetEquipmentSchemasModel,
    CreateEquipmentSchemaModel,
    EquipmentSchemaModel,
    JsonPatchDocumentOfPatchEquipmentSchemaModel,

    // Equipments
    GetEquipmentsModel,
    CreateEquipmentModel,
    EquipmentModel,
    JsonPatchDocumentOfPatchEquipmentModel,

    // Rooms
    GetRoomsModel,
    CreateRoomModel,
    RoomModel,
    JsonPatchDocumentOfPatchRoomModel,
    AutocompleteRoomResponseModel,
    RoomScheduleResponseModel,
    RoomsResponseModel,

    // Institute Coordinators
    GetInstituteCoordinatorsModel,
    CreateInstituteCoordinatorModel,
    InstituteCoordinatorModel,
    JsonPatchDocumentOfPatchInstituteCoordinatorModel,
    InstituteCoordinatorsResponseModel,

    // Operator Departments
    GetOperatorDepartmentsModel,
    CreateOperatorDepartmentModel,
    OperatorDepartmentModel,
    InstituteDepartmentResponseModel,
    JsonPatchDocumentOfPatchOperatorDepartmentModel,
    OperatorDepartmentsResponseModel,

    // Другие типы
    EquipmentTypesResponseModel,
    EquipmentSchemasResponseModel,
    EquipmentsResponseModel,
    BookingRequestsResponseModel, OperatorModel, InstituteCoordinatorEmployeeModel,
} from '../types/apiTypes.ts';

// ============ Attachments ============

export function useAttachments() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const uploadAttachment = useCallback(async (
        id: string,
        fileName: string,
        contentLength: number,
        file: Blob | File
    ): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.uploadAttachment(id, fileName, contentLength, file);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getAttachment = useCallback(async (id: string, bucket: string): Promise<Blob> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getAttachment(id, bucket);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    return {
        uploadAttachment,
        getAttachment,
        loading,
        error,
    };
}

// ============ Booking ============

export function useBooking() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const initiateBooking = useCallback(async (bookingRequestId: number): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.initiateBooking(bookingRequestId);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const saveBooking = useCallback(async (bookingRequestId: number): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.saveBooking(bookingRequestId);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    return {
        saveBooking,
        initiateBooking,
        loading,
        error,
    };
}

// ============ Booking Requests ============

export function useBookingRequests() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getBookingRequests = useCallback(async (model: GetBookingRequestsModel): Promise<BookingRequestsResponseModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getBookingRequests(model);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const createBookingRequest = useCallback(async (model: CreateBookingRequestModel): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.createBookingRequest(model);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getBookingRequest = useCallback(async (bookingRequestId: number): Promise<BookingRequestModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getBookingRequest(bookingRequestId);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const updateBookingRequest = useCallback(async (
        bookingRequestId: number,
        patchDocument: JsonPatchDocumentOfPatchBookingRequestModel
    ): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.updateBookingRequest(bookingRequestId, patchDocument);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const autocompleteEventHost = useCallback(async (name: string): Promise<AutocompleteEventHostResponseModel[]> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.autocompleteEventHost(name);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getAvailableForBookingRooms = useCallback(async (model: GetFreeRoomsRequest): Promise<FreeRoomInfo[]> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getAvailableForBookingRooms(model);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    return {
        getBookingRequests,
        createBookingRequest,
        getBookingRequest,
        updateBookingRequest,
        autocompleteEventHost,
        getAvailableForBookingRooms,
        loading,
        error,
    };
}

// ============ Equipment Types ============

export function useEquipmentTypes() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getEquipmentTypes = useCallback(async (model: GetEquipmentTypesModel): Promise<EquipmentTypesResponseModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getEquipmentTypes(model);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const createEquipmentType = useCallback(async (model: CreateEquipmentTypeModel): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.createEquipmentType(model);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getEquipmentType = useCallback(async (equipmentTypeId: number): Promise<EquipmentTypeModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getEquipmentType(equipmentTypeId);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const updateEquipmentType = useCallback(async (
        equipmentTypeId: number,
        patchDocument: JsonPatchDocumentOfPatchEquipmentTypeModel
    ): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.updateEquipmentType(equipmentTypeId, patchDocument);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const exportEquipmentTypes = useCallback(async (): Promise<Blob> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.exportEquipmentTypes();
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    return {
        getEquipmentTypes,
        createEquipmentType,
        getEquipmentType,
        updateEquipmentType,
        exportEquipmentTypes,
        loading,
        error,
    };
}

// ============ Equipment Schemas ============

export function useEquipmentSchemas() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getEquipmentSchemas = useCallback(async (model: GetEquipmentSchemasModel): Promise<EquipmentSchemasResponseModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getEquipmentSchemas(model);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const createEquipmentSchema = useCallback(async (model: CreateEquipmentSchemaModel): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.createEquipmentSchema(model);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getEquipmentSchema = useCallback(async (equipmentSchemaId: number): Promise<EquipmentSchemaModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getEquipmentSchema(equipmentSchemaId);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const updateEquipmentSchema = useCallback(async (
        equipmentSchemaId: number,
        patchDocument: JsonPatchDocumentOfPatchEquipmentSchemaModel
    ): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.updateEquipmentSchema(equipmentSchemaId, patchDocument);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const exportEquipmentSchemas = useCallback(async (): Promise<Blob> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.exportEquipmentSchemas();
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    return {
        getEquipmentSchemas,
        createEquipmentSchema,
        getEquipmentSchema,
        updateEquipmentSchema,
        exportEquipmentSchemas,
        loading,
        error,
    };
}

// ============ Equipments ============

export function useEquipments() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getEquipments = useCallback(async (model: GetEquipmentsModel): Promise<EquipmentsResponseModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getEquipments(model);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const createEquipment = useCallback(async (model: CreateEquipmentModel): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.createEquipment(model);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getEquipment = useCallback(async (equipmentId: number): Promise<EquipmentModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getEquipment(equipmentId);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const updateEquipment = useCallback(async (
        equipmentId: number,
        patchDocument: JsonPatchDocumentOfPatchEquipmentModel
    ): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.updateEquipment(equipmentId, patchDocument);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const exportEquipments = useCallback(async (): Promise<Blob> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.exportEquipments();
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    return {
        getEquipments,
        createEquipment,
        getEquipment,
        updateEquipment,
        exportEquipments,
        loading,
        error,
    };
}

// ============ Rooms ============

export function useRooms() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getRooms = useCallback(async (model: GetRoomsModel): Promise<RoomsResponseModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getRooms(model);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const createRoom = useCallback(async (model: CreateRoomModel): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.createRoom(model);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getRoom = useCallback(async (roomId: number | string): Promise<RoomModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getRoom(roomId);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const updateRoom = useCallback(async (
        roomId: number,
        patchDocument: JsonPatchDocumentOfPatchRoomModel
    ): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.updateRoom(roomId, patchDocument);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const exportRooms = useCallback(async (): Promise<Blob> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.exportRooms();
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const autocompleteRoom = useCallback(async (roomName: string): Promise<AutocompleteRoomResponseModel[]> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.autocompleteRoom(roomName);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getRoomSchedule = useCallback(async (roomId?: number, date?: string): Promise<RoomScheduleResponseModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getRoomSchedule(roomId, date);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    return {
        getRooms,
        createRoom,
        getRoom,
        updateRoom,
        exportRooms,
        autocompleteRoom,
        getRoomSchedule,
        loading,
        error,
    };
}

// ============ Institute Coordinators ============

export function useInstituteCoordinators() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getInstituteCoordinators = useCallback(async (model: GetInstituteCoordinatorsModel): Promise<InstituteCoordinatorsResponseModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getInstituteCoordinators(model);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const createInstituteCoordinator = useCallback(async (model: CreateInstituteCoordinatorModel): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.createInstituteCoordinator(model);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getInstituteCoordinator = useCallback(async (instituteCoordinatorId: number): Promise<InstituteCoordinatorModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getInstituteCoordinator(instituteCoordinatorId);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const updateInstituteCoordinator = useCallback(async (
        instituteCoordinatorId: number,
        patchDocument: JsonPatchDocumentOfPatchInstituteCoordinatorModel
    ): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.updateInstituteCoordinator(instituteCoordinatorId, patchDocument);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getCoordinatorsList = useCallback(async (): Promise<InstituteCoordinatorEmployeeModel[]> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getCoordinatorsList();
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getDepartmentsList = useCallback(async (): Promise<InstituteDepartmentResponseModel[]> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getDepartmentsList();
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    return {
        getInstituteCoordinators,
        createInstituteCoordinator,
        getInstituteCoordinator,
        updateInstituteCoordinator,
        getCoordinatorsList,
        getDepartmentsList,
        loading,
        error,
    };
}

// ============ Operator Departments ============

export function useOperatorDepartments() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getOperatorDepartments = useCallback(async (model: GetOperatorDepartmentsModel): Promise<OperatorDepartmentsResponseModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getOperatorDepartments(model);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const createOperatorDepartment = useCallback(async (model: CreateOperatorDepartmentModel): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.createOperatorDepartment(model);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getOperatorDepartment = useCallback(async (id: number): Promise<OperatorDepartmentModel> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getOperatorDepartment(id);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const updateOperatorDepartment = useCallback(async (
        id: number,
        patchDocument: JsonPatchDocumentOfPatchOperatorDepartmentModel
    ): Promise<void> => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.updateOperatorDepartment(id, patchDocument);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const getOperatorsList = useCallback(async (): Promise<OperatorModel[]> => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getOperatorsList();
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    return {
        getOperatorDepartments,
        createOperatorDepartment,
        getOperatorDepartment,
        updateOperatorDepartment,
        getOperatorsList,
        loading,
        error,
    };
}

// ============ Общий хук для управления состоянием запросов ============

export function useApiRequest<T, P extends any[]>(
    apiFunction: (...args: P) => Promise<T>,
    dependencies: any[] = []
) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const execute = useCallback(async (...args: P): Promise<T> => {
        setLoading(true);
        setError(null);
        try {
            const result = await apiFunction(...args);
            setData(result);
            setLoading(false);
            return result;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, [apiFunction, ...dependencies]);

    const reset = useCallback(() => {
        setData(null);
        setError(null);
        setLoading(false);
    }, []);

    return {
        data,
        loading,
        error,
        execute,
        reset,
    };
}

// ============ Композитные хуки для удобства ============

export function useApi() {
    const attachments = useAttachments();
    const booking = useBooking();
    const bookingRequests = useBookingRequests();
    const equipmentTypes = useEquipmentTypes();
    const equipmentSchemas = useEquipmentSchemas();
    const equipments = useEquipments();
    const rooms = useRooms();
    const instituteCoordinators = useInstituteCoordinators();
    const operatorDepartments = useOperatorDepartments();

    return {
        attachments,
        booking,
        bookingRequests,
        equipmentTypes,
        equipmentSchemas,
        equipments,
        rooms,
        instituteCoordinators,
        operatorDepartments,
    };
}