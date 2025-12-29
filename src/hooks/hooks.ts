import { useState, useCallback } from 'react';
import { axiosApiClient } from '../api/api.ts';
import {
    GetEquipmentTypesModel,
    CreateEquipmentTypeModel,
    GetRoomsModel,
    CreateRoomModel,
    GetOperatorDepartmentsModel,
    CreateOperatorDepartmentModel,
    GetEquipmentsModel,
    CreateEquipmentModel,
    GetEquipmentSchemasModel,
    CreateEquipmentSchemaModel,
    GetInstituteResponsibleModel,
    CreateInstituteResponsibleModel,
    GetBookingRequestsModel,
    CreateBookingRequestModel,
} from '../types/apiTypes.ts';

// Custom hook для Equipment Types
export function useEquipmentTypes() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getEquipmentTypes = useCallback(async (model: GetEquipmentTypesModel) => {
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

    const createEquipmentType = useCallback(async (model: CreateEquipmentTypeModel) => {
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

    return {
        getEquipmentTypes,
        createEquipmentType,
        loading,
        error,
    };
}

// Custom hook для Rooms
export function useRooms() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getRooms = useCallback(async (model: GetRoomsModel) => {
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

    const createRoom = useCallback(async (model: CreateRoomModel) => {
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

    return {
        getRooms,
        createRoom,
        loading,
        error,
    };
}

// Custom hook для Operator Departments
export function useOperatorDepartments() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getOperatorDepartments = useCallback(async (model: GetOperatorDepartmentsModel) => {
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

    const createOperatorDepartment = useCallback(async (model: CreateOperatorDepartmentModel) => {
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

    return {
        getOperatorDepartments,
        createOperatorDepartment,
        loading,
        error,
    };
}

// Custom hook для Equipments
export function useEquipments() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getEquipments = useCallback(async (model: GetEquipmentsModel) => {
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

    const createEquipment = useCallback(async (model: CreateEquipmentModel) => {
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

    return {
        getEquipments,
        createEquipment,
        loading,
        error,
    };
}

// Custom hook для Equipment Schemas
export function useEquipmentSchemas() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getEquipmentSchemas = useCallback(async (model: GetEquipmentSchemasModel) => {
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

    const createEquipmentSchema = useCallback(async (model: CreateEquipmentSchemaModel) => {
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

    return {
        getEquipmentSchemas,
        createEquipmentSchema,
        loading,
        error,
    };
}

// Custom hook для Institute Responsible
export function useInstituteResponsible() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getInstituteResponsible = useCallback(async (model: GetInstituteResponsibleModel) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosApiClient.getInstituteResponsible(model);
            setLoading(false);
            return response;
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    const createInstituteResponsible = useCallback(async (model: CreateInstituteResponsibleModel) => {
        setLoading(true);
        setError(null);
        try {
            await axiosApiClient.createInstituteResponsible(model);
            setLoading(false);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error';
            setError(errorMessage);
            setLoading(false);
            throw err;
        }
    }, []);

    return {
        getInstituteResponsible,
        createInstituteResponsible,
        loading,
        error,
    };
}

// Custom hook для Booking Requests
export function useBookingRequests() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getBookingRequests = useCallback(async (model: GetBookingRequestsModel) => {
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

    const createBookingRequest = useCallback(async (model: CreateBookingRequestModel) => {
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

    return {
        getBookingRequests,
        createBookingRequest,
        loading,
        error,
    };
}