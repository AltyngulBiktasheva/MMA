import axios, { AxiosInstance } from 'axios';
import {
    // Booking Requests
    GetBookingRequestsModel,
    BookingRequestsResponseModel,
    CreateBookingRequestModel,
    BookingRequestModel,
    JsonPatchDocumentOfPatchBookingRequestModel,
    AutocompleteEventHostResponseModel,
    GetFreeRoomsRequest,
    FreeRoomInfo,

    // Equipment Types
    GetEquipmentTypesModel,
    EquipmentTypesResponseModel,
    CreateEquipmentTypeModel,
    EquipmentTypeModel,
    JsonPatchDocumentOfPatchEquipmentTypeModel,

    // Equipment Schemas
    GetEquipmentSchemasModel,
    EquipmentSchemasResponseModel,
    CreateEquipmentSchemaModel,
    EquipmentSchemaModel,
    JsonPatchDocumentOfPatchEquipmentSchemaModel,

    // Equipments
    GetEquipmentsModel,
    EquipmentsResponseModel,
    CreateEquipmentModel,
    EquipmentModel,
    JsonPatchDocumentOfPatchEquipmentModel,

    // Rooms
    GetRoomsModel,
    RoomsResponseModel,
    CreateRoomModel,
    RoomModel,
    JsonPatchDocumentOfPatchRoomModel,
    AutocompleteRoomResponseModel,
    RoomScheduleResponseModel,

    // Institute Coordinators
    GetInstituteCoordinatorsModel,
    InstituteCoordinatorsResponseModel,
    CreateInstituteCoordinatorModel,
    InstituteCoordinatorModel,
    InstituteCoordinatorEmployeeModel,
    JsonPatchDocumentOfPatchInstituteCoordinatorModel,

    // Operator Departments
    GetOperatorDepartmentsModel,
    OperatorDepartmentsResponseModel,
    CreateOperatorDepartmentModel,
    OperatorDepartmentModel,
    InstituteDepartmentResponseModel,
    JsonPatchDocumentOfPatchOperatorDepartmentModel,
    OperatorModel,

    // LkEmployeeDto для ответа
    // LkEmployeeDto,
} from '../types/apiTypes.ts';

// const API_BASE_URL = 'http://localhost:5049/webapi';
const API_BASE_URL = '/webapi';

class AxiosApiClient {
    private axiosInstance: AxiosInstance;

    constructor() {
        this.axiosInstance = axios.create({
            baseURL: API_BASE_URL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.axiosInstance.interceptors.response.use(
            (response) => response,
            (error) => {
                console.error('API Error:', error.response?.status, error.response?.data);
                return Promise.reject(error);
            }
        );
    }

    // ============ Attachments ============

    async uploadAttachment(
        id: string,
        fileName: string,
        contentLength: number,
        file: Blob | File
    ): Promise<void> {
        const formData = new FormData();
        formData.append('file', file);

        await this.axiosInstance.post('/attachments', formData, {
            params: { id, fileName },
            headers: {
                'Content-Type': 'multipart/form-data',
                'Content-Length': contentLength.toString(),
            },
        });
    }

    async getAttachment(id: string, bucket?: string): Promise<Blob> {
        const response = await this.axiosInstance.get('/attachments', {
            params: { id, bucket },
            responseType: 'blob',
        });
        return response.data;
    }

    // ============ Booking ============

    async initiateBooking(bookingRequestId: number): Promise<void> {
        // В сваггере есть дублирование параметра bookingRequestId
        // Использую только path parameter
        await this.axiosInstance.post(`/booking/initiate/${bookingRequestId}`);
    }

    async saveBooking(bookingRequestId: number): Promise<void> {
        // В сваггере есть дублирование параметра bookingRequestId
        // Использую только path parameter
        await this.axiosInstance.post(`/booking/save/${bookingRequestId}`);
    }

    // ============ Booking Requests ============

    async getBookingRequests(model: GetBookingRequestsModel): Promise<BookingRequestsResponseModel> {
        const response = await this.axiosInstance.get<BookingRequestsResponseModel>('/booking-requests', {
            params: model,
            paramsSerializer: {
                serialize: (params) => {
                    if (params.model) {
                        return `page=${params.page}&pageSize=${params.pageSize}&filter=${encodeURIComponent(JSON.stringify(params.filter))}`;
                    }
                    return '';
                }
            },
        });
        return response.data;
    }

    async createBookingRequest(model: CreateBookingRequestModel): Promise<void> {
        await this.axiosInstance.post('/booking-requests', model);
    }

    async getBookingRequest(bookingRequestId: number): Promise<BookingRequestModel> {
        const response = await this.axiosInstance.get<BookingRequestModel>(`/booking-requests/${bookingRequestId}`);
        return response.data;
    }

    async updateBookingRequest(
        bookingRequestId: number,
        patchDocument: JsonPatchDocumentOfPatchBookingRequestModel
    ): Promise<void> {
        await this.axiosInstance.patch(`/booking-requests/${bookingRequestId}`, patchDocument, {
            headers: {
                'Content-Type': 'application/json-patch+json',
            },
        });
    }

    async autocompleteEventHost(name: string): Promise<AutocompleteEventHostResponseModel[]> {
        const response = await this.axiosInstance.get<AutocompleteEventHostResponseModel[]>('/booking-requests/autocomplete', {
            params: { name },
        });
        return response.data;
    }

    async getAvailableForBookingRooms(model: GetFreeRoomsRequest): Promise<FreeRoomInfo[]> {
        const response = await this.axiosInstance.post('/booking-requests/available', model);
        return response.data;
    }

    // ============ Equipment Types ============

    async getEquipmentTypes(model: GetEquipmentTypesModel): Promise<EquipmentTypesResponseModel> {
        const response = await this.axiosInstance.get<EquipmentTypesResponseModel>('/equipment-types', {
            params: model,
            paramsSerializer: {
                serialize: (params) => {
                    if (params.model) {
                        return `page=${params.page}&pageSize=${params.pageSize}&filter=${encodeURIComponent(JSON.stringify(params.filter))}`;
                    }
                    return '';
                }
            },
        });
        return response.data;
    }

    async createEquipmentType(model: CreateEquipmentTypeModel): Promise<void> {
        await this.axiosInstance.post('/equipment-types', model);
    }

    async getEquipmentType(equipmentTypeId: number): Promise<EquipmentTypeModel> {
        const response = await this.axiosInstance.get<EquipmentTypeModel>(`/equipment-types/${equipmentTypeId}`);
        return response.data;
    }

    async updateEquipmentType(
        equipmentTypeId: number,
        patchDocument: JsonPatchDocumentOfPatchEquipmentTypeModel
    ): Promise<void> {
        await this.axiosInstance.patch(`/equipment-types/${equipmentTypeId}`, patchDocument, {
            headers: {
                'Content-Type': 'application/json-patch+json',
            },
        });
    }

    async exportEquipmentTypes(): Promise<Blob> {
        const response = await this.axiosInstance.get('/equipment-types/export', {
            responseType: 'blob',
        });
        return response.data;
    }

    // ============ Equipment Schemas ============

    async getEquipmentSchemas(model: GetEquipmentSchemasModel): Promise<EquipmentSchemasResponseModel> {
        const response = await this.axiosInstance.get<EquipmentSchemasResponseModel>('/equipment-schemas', {
            params: model,
            paramsSerializer: {
                serialize: (params) => {
                    if (params.model) {
                        return `page=${params.page}&pageSize=${params.pageSize}&filter=${encodeURIComponent(JSON.stringify(params.filter))}`;
                    }
                    return '';
                }
            },
        });
        return response.data;
    }

    async createEquipmentSchema(model: CreateEquipmentSchemaModel): Promise<void> {
        await this.axiosInstance.post('/equipment-schemas', model);
    }

    async getEquipmentSchema(equipmentSchemaId: number): Promise<EquipmentSchemaModel> {
        const response = await this.axiosInstance.get<EquipmentSchemaModel>(`/equipment-schemas/${equipmentSchemaId}`);
        return response.data;
    }

    async updateEquipmentSchema(
        equipmentSchemaId: number,
        patchDocument: JsonPatchDocumentOfPatchEquipmentSchemaModel
    ): Promise<void> {
        await this.axiosInstance.patch(`/equipment-schemas/${equipmentSchemaId}`, patchDocument, {
            headers: {
                'Content-Type': 'application/json-patch+json',
            },
        });
    }

    async exportEquipmentSchemas(): Promise<Blob> {
        const response = await this.axiosInstance.get('/equipment-schemas/export', {
            responseType: 'blob',
        });
        return response.data;
    }

    // ============ Equipments ============

    async getEquipments(model: GetEquipmentsModel): Promise<EquipmentsResponseModel> {
        const response = await this.axiosInstance.get<EquipmentsResponseModel>('/equipments', {
            params: model,
            paramsSerializer: {
                serialize: (params) => {
                    if (params.model) {
                        return `page=${params.page}&pageSize=${params.pageSize}&filter=${encodeURIComponent(JSON.stringify(params.filter))}`;
                    }
                    return '';
                }
            },
        });
        return response.data;
    }

    async createEquipment(model: CreateEquipmentModel): Promise<void> {
        await this.axiosInstance.post('/equipments', model);
    }

    async getEquipment(equipmentId: number): Promise<EquipmentModel> {
        const response = await this.axiosInstance.get<EquipmentModel>(`/equipments/${equipmentId}`);
        return response.data;
    }

    async updateEquipment(
        equipmentId: number,
        patchDocument: JsonPatchDocumentOfPatchEquipmentModel
    ): Promise<void> {
        await this.axiosInstance.patch(`/equipments/${equipmentId}`, patchDocument, {
            headers: {
                'Content-Type': 'application/json-patch+json',
            },
        });
    }

    async exportEquipments(): Promise<Blob> {
        const response = await this.axiosInstance.get('/equipments/export', {
            responseType: 'blob',
        });
        return response.data;
    }

    // ============ Rooms ============

    async getRooms(model: GetRoomsModel): Promise<RoomsResponseModel> {
        const response = await this.axiosInstance.get<RoomsResponseModel>('/rooms', {
            params: model,
            paramsSerializer: {
                serialize: (params) => {
                    return `page=${params.page}&pageSize=${params.pageSize}&filter=${encodeURIComponent(JSON.stringify(params.filter))}`;
                }
            },
        });
        return response.data;
    }

    async createRoom(model: CreateRoomModel): Promise<void> {
        await this.axiosInstance.post('/rooms', model);
    }

    async getRoom(roomId: number | string): Promise<RoomModel> {
        const response = await this.axiosInstance.get<RoomModel>(`/rooms/${roomId}`);
        return response.data;
    }

    async updateRoom(
        roomId: number,
        patchDocument: JsonPatchDocumentOfPatchRoomModel
    ): Promise<void> {
        await this.axiosInstance.patch(`/rooms/${roomId}`, patchDocument, {
            headers: {
                'Content-Type': 'application/json-patch+json',
            },
        });
    }

    async exportRooms(): Promise<Blob> {
        const response = await this.axiosInstance.get('/rooms/export', {
            responseType: 'blob',
        });
        return response.data;
    }

    async autocompleteRoom(roomName: string): Promise<AutocompleteRoomResponseModel[]> {
        const response = await this.axiosInstance.get<AutocompleteRoomResponseModel[]>('/room-schedule/autocomplete', {
            params: { roomName },
        });
        return response.data;
    }

    async getRoomSchedule(roomId?: number, date?: string): Promise<RoomScheduleResponseModel> {
        const response = await this.axiosInstance.get<RoomScheduleResponseModel>('/room-schedule', {
            params: { roomId, date },
        });
        return response.data;
    }

    // ============ Institute Coordinators ============

    async getInstituteCoordinators(model: GetInstituteCoordinatorsModel): Promise<InstituteCoordinatorsResponseModel> {
        const response = await this.axiosInstance.get<InstituteCoordinatorsResponseModel>('/institute-coordinator', {
            params: model,
            paramsSerializer: {
                serialize: (params) => {
                    if (params.model) {
                        return `page=${params.page}&pageSize=${params.pageSize}&filter=${encodeURIComponent(JSON.stringify(params.filter))}`;
                    }
                    return '';
                }
            },
        });
        return response.data;
    }

    async createInstituteCoordinator(model: CreateInstituteCoordinatorModel): Promise<void> {
        await this.axiosInstance.post('/institute-coordinator', model);
    }

    async getInstituteCoordinator(instituteCoordinatorId: number): Promise<InstituteCoordinatorModel> {
        const response = await this.axiosInstance.get<InstituteCoordinatorModel>(
            `/institute-coordinator/${instituteCoordinatorId}`
        );
        return response.data;
    }

    async updateInstituteCoordinator(
        instituteCoordinatorId: number,
        patchDocument: JsonPatchDocumentOfPatchInstituteCoordinatorModel
    ): Promise<void> {
        await this.axiosInstance.patch(`/institute-coordinator/${instituteCoordinatorId}`, patchDocument, {
            headers: {
                'Content-Type': 'application/json-patch+json',
            },
        });
    }

    async getCoordinatorsList(): Promise<InstituteCoordinatorEmployeeModel[]> {
        const response = await this.axiosInstance.get<InstituteCoordinatorEmployeeModel[]>('/institute-coordinator/coordinators');
        return response.data;
    }

    async getDepartmentsList(): Promise<InstituteDepartmentResponseModel[]> {
        const response = await this.axiosInstance.get<InstituteDepartmentResponseModel[]>('/institute-coordinator/departments');
        return response.data;
    }

    // ============ Operator Departments ============

    async getOperatorDepartments(model: GetOperatorDepartmentsModel): Promise<OperatorDepartmentsResponseModel> {
        const response = await this.axiosInstance.get<OperatorDepartmentsResponseModel>('/operator-departments', {
            params: model,
            paramsSerializer: {
                serialize: (params) => {
                    if (params.model) {
                        return `page=${params.page}&pageSize=${params.pageSize}&filter=${encodeURIComponent(JSON.stringify(params.filter))}`;
                    }
                    return '';
                }
            },
        });
        return response.data;
    }

    async createOperatorDepartment(model: CreateOperatorDepartmentModel): Promise<void> {
        await this.axiosInstance.post('/operator-departments', model);
    }

    async getOperatorDepartment(id: number): Promise<OperatorDepartmentModel> {
        const response = await this.axiosInstance.get<OperatorDepartmentModel>(`/operator-departments/${id}`);
        return response.data;
    }

    async updateOperatorDepartment(
        id: number,
        patchDocument: JsonPatchDocumentOfPatchOperatorDepartmentModel
    ): Promise<void> {
        await this.axiosInstance.patch(`/operator-departments/${id}`, patchDocument, {
            headers: {
                'Content-Type': 'application/json-patch+json',
            },
        });
    }

    async getOperatorsList(): Promise<OperatorModel[]> {
        const response = await this.axiosInstance.get<OperatorModel[]>('/operator-departments/operators');
        console.log(response.data);
        return response.data;
    }
}

export const axiosApiClient = new AxiosApiClient();