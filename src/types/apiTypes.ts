// Базовые типы
export type SortDirectionModel = 'None' | 'Ascending' | 'Descending';

export type BookingFrequency = 'Undefined' | 'Everyday' | 'Weekly';

export type BookingScheduleStatus =
    | 'NotSent'
    | 'Booked'
    | 'BookingApproved'
    | 'BookingCancelled'
    | 'BookingCancelError';

export type BookingStatus =
    | 'New'
    | 'Initiated'
    | 'SentForApprovalInEdms'
    | 'RejectedInEdms'
    | 'ApprovedInEdms'
    | 'SentForModeration'
    | 'RejectedByModerator'
    | 'ApprovedByModerator'
    | 'EventFinished'
    | 'Error';

export type EquipmentStatus = 'Unspecified' | 'Ok' | 'Malfunction' | 'Error';

export type RoomLayoutModel = 'Unspecified' | 'Flat' | 'Amphitheater';
export type RoomNetTypeModel = 'Unspecified' | 'None' | 'Wired' | 'Wireless' | 'WiredAndWireless';
export type RoomStatusModel = 'Unspecified' | 'Ready' | 'PartiallyReady' | 'Malfunction';
export type RoomTypeModel = 'Unspecified' | 'Multimedia' | 'Computer' | 'Special' | 'Mixed';

export type RoomEventCoordinatorType = 'ScientificRoomEventCoordinatorModel' | 'StudentRoomEventCoordinatorModel' | 'OtherRoomEventCoordinatorModel';

export type OperationType = number;

// Модели
export interface AutocompleteEventHostResponseModel {
    id: string;
    fullName: string;
}

export interface AutocompleteRoomResponseModel {
    roomId: number | string;
    viewRoomName: string;
}

export interface BookingCreatorModel {
    fullName: string;
    email: string;
    phoneNumber: string;
}

export interface IRoomEventCoordinatorModel {
    $type: RoomEventCoordinatorType;
}

export interface BookingTimeModel {
    roomId: number;
    date: string; // format: date
    timeFrom: string; // format: time
    timeTo: string; // format: time
    frequency: BookingFrequency;
    bookingFinishDate: string | null; // format: date
}

export interface BookingRequestModel {
    id: number | string;
    creator: BookingCreatorModel;
    reason: string;
    participantsCount: number | string;
    techEmployeeRequired: boolean;
    eventHost: EventHostType;
    roomEventCoordinator: IRoomEventCoordinatorModel;
    createdAt: string; // format: date-time
    eventName: string;
    bookingSchedule: BookingTimeModel[];
    status: BookingStatus;
    moderatorComment: string | null;
    bookingScheduleStatus: BookingScheduleStatus | null;
}

export interface FilterParameterModel<T> {
    value: T;
    sortDirection: SortDirectionModel;
}

export interface FilterMultiParameterModel<T> {
    values: T[];
    sortDirection: SortDirectionModel;
}

export interface BookingRequestsFilterModel {
    createdAt?: FilterParameterModel<string> | null;
    eventName?: FilterParameterModel<string> | null;
    status?: FilterMultiParameterModel<BookingStatus> | null;
    bookingScheduleStatus?: FilterMultiParameterModel<BookingScheduleStatus> | null;
    rooms?: FilterMultiParameterModel<number> | null;
}

export interface GetBookingRequestsModel {
    page: number | string;
    pageSize: number | string;
    filter?: BookingRequestsFilterModel | null;
}

export interface BookingRequestsResponseModel {
    bookingRequests: BookingRequestModel[];
    totalCount: number;
}

export interface CreateBookingRequestModel {
    creator: BookingCreatorModel;
    reason: string;
    participantsCount: number | string;
    techEmployeeRequired: boolean;
    eventHost: EventHostType;
    roomEventCoordinator: IRoomEventCoordinatorModel;
    createdAt: string; // format: date-time
    eventName: string;
    roomIds: (number | string)[];
    bookingSchedule: BookingTimeModel[];
    status: BookingStatus;
    moderatorComment: string | null;
    bookingScheduleStatus: BookingScheduleStatus | null;
}

export type EventHostType = {
    id: string;
    name: string;
}

export interface GetFreeRoomsRequest {
    date: string;
    beginTime: string;
    endTime: string;
}

export interface FreeRoomInfo {
    id: number;
    title: string;
}

// Equipment Types
export interface EquipmentParameterDescriptorModel {
    name: string;
    required: boolean;
}

export interface EquipmentTypeModel {
    id: number;
    name: string;
    parameters: EquipmentParameterDescriptorModel[];
}

export interface EquipmentTypesFilterModel {
    name?: FilterParameterModel<string> | null;
}

export interface GetEquipmentTypesModel {
    page: number;
    pageSize: number;
    filter?: EquipmentTypesFilterModel | null;
}

export interface EquipmentTypesResponseModel {
    equipmentTypes: EquipmentTypeModel[];
    totalCount: number;
}

export interface CreateEquipmentTypeModel {
    name: string;
    parameters: EquipmentParameterDescriptorModel[];
}

// Equipment Schemas
export interface EquipmentSchemaModel {
    id: number | string;
    name: string;
    typeId: number | string;
    type: EquipmentTypeModel;
    parameterValues: Record<string, string>;
}

export interface EquipmentSchemasFilterModel {
    name?: FilterParameterModel<string> | null;
    equipmentTypeName?: FilterParameterModel<string> | null;
    equipmentParameters?: FilterParameterModel<string> | null;
}

export interface GetEquipmentSchemasModel {
    page: number | string;
    pageSize: number | string;
    filter?: EquipmentSchemasFilterModel | null;
}

export interface EquipmentSchemasResponseModel {
    equipmentSchemas: EquipmentSchemaModel[];
    totalCount: number;
}

export interface CreateEquipmentSchemaModel {
    name: string;
    equipmentTypeId: number | string;
    parameterValues: Record<string, string>;
}

// Equipment
export interface EquipmentModel {
    id: number | string;
    roomId: number | string;
    schemaId: number | string;
    schema: EquipmentSchemaModel;
    inventoryNumber: string | null;
    serialNumber: string | null;
    networkEquipmentIp: string | null;
    comment: string | null;
    status: EquipmentStatus | null;
}

export interface EquipmentsFilterModel {
    rooms?: FilterMultiParameterModel<number> | null;
    types?: FilterMultiParameterModel<number> | null;
    schemas?: FilterMultiParameterModel<number> | null;
    inventoryNumber?: FilterParameterModel<string> | null;
    serialNumber?: FilterParameterModel<string> | null;
    statuses?: FilterMultiParameterModel<EquipmentStatus> | null;
}

export interface GetEquipmentsModel {
    page: number | string;
    pageSize: number | string;
    filter?: EquipmentsFilterModel | null;
}

export interface EquipmentsResponseModel {
    equipments: EquipmentModel[];
    totalCount: number;
}

export interface CreateEquipmentModel {
    roomId: number | string;
    schemaId: number | string;
    inventoryNumber?: string | null;
    serialNumber?: string | null;
    networkEquipmentIp?: string | null;
    comment?: string | null;
    status?: EquipmentStatus | null;
    count: number;
}

// Rooms
export interface FileLocationModel {
    id: string; // format: uuid
    bucket: string;
}

export interface FileDescriptorModel {
    fileName: string;
    location: FileLocationModel;
}

export interface ScheduleAddressModel {
    roomNumber: string;
    address: string;
}

export interface RoomParametersModel {
    type: RoomTypeModel;
    layout: RoomLayoutModel;
    netType: RoomNetTypeModel;
    seats: number | string | null;
    computerSeats: number | string | null;
    hasConditioning: boolean | null;
}

export interface RoomAttachmentsModel {
    pdfRoomScheme: FileDescriptorModel | null;
    photo: FileDescriptorModel | null;
}

export interface RoomFixStatusModel {
    status: RoomStatusModel;
    fixDeadline: string | null; // format: date-time
    comment: string | null;
}

export interface RoomModel {
    id: number;
    name: string;
    description: string | null;
    scheduleAddress: ScheduleAddressModel | null;
    parameters: RoomParametersModel;
    attachments: RoomAttachmentsModel;
    owner: string | null;
    fixInfo: RoomFixStatusModel;
    allowBooking: boolean;
    equipments: EquipmentModel[];
    operatorDepartmentId: number | string | null;
    operatorDepartment: OperatorDepartmentModel | null;
}

export interface RoomsFilterModel {
    name?: FilterParameterModel<string> | null;
    description?: FilterParameterModel<string> | null;
    roomTypes?: FilterMultiParameterModel<RoomTypeModel> | null;
    roomLayout?: FilterMultiParameterModel<RoomLayoutModel> | null;
    seats?: FilterParameterModel<number> | null;
    computerSeats?: FilterParameterModel<number> | null;
    netTypes?: FilterMultiParameterModel<RoomNetTypeModel> | null;
    conditioning?: FilterParameterModel<boolean> | null;
    operatorDepartments?: FilterMultiParameterModel<number> | null;
    operator?: FilterParameterModel<string> | null;
    owner?: FilterParameterModel<string> | null;
    roomStatuses?: FilterMultiParameterModel<RoomStatusModel> | null;
    fixDeadline?: FilterParameterModel<string> | null;
    comment?: FilterParameterModel<string> | null;
}

export interface GetRoomsModel {
    page: number | string;
    pageSize: number | string;
    filter?: RoomsFilterModel | null;
}

export interface RoomsResponseModel {
    rooms: RoomModel[];
    totalCount: number;
}

export interface CreateRoomModel {
    name: string;
    description?: string | null;
    roomNumber: string;
    address: string;
    type: RoomTypeModel;
    layout: RoomLayoutModel;
    seats?: number | string | null;
    computerSeats?: number | string | null;
    pdfRoomSchemeFile?: FileDescriptorModel | null;
    photoFile?: FileDescriptorModel | null;
    netType: RoomNetTypeModel;
    hasConditioning: boolean;
    owner?: string | null;
    roomStatus: RoomStatusModel;
    comment?: string | null;
    fixDeadline?: string | null; // format: date-time
    allowBooking: boolean;
}

export interface RoomScheduleModel {
    date: string; // format: date
    from: string; // format: time
    to: string; // format: time
    title: string;
    teacher: string;
    groupTitle: string;
}

export interface RoomScheduleResponseModel {
    scheduleModels: RoomScheduleModel[];
}

// Institute Coordinators
export interface CoordinatorModel {
    id: string;
    fullName: string;
}

export interface InstituteCoordinatorModel {
    id: number | string;
    instituteId: string;
    instituteName: string;
    coordinators: CoordinatorModel[];
}

export interface InstituteCoordinatorEmployeeModel {
    userId: string;
    fullName: string;
    instituteId: string;
}

export interface InstituteCoordinatorsFilterModel {
    instituteId?: FilterParameterModel<string> | null;
    coordinator?: FilterParameterModel<string> | null;
}

export interface GetInstituteCoordinatorsModel {
    page: number | string;
    pageSize: number | string;
    filter?: InstituteCoordinatorsFilterModel | null;
}

export interface InstituteCoordinatorsResponseModel {
    instituteCoordinators: InstituteCoordinatorModel[];
    totalCount: number;
}

export interface CreateInstituteCoordinatorModel {
    instituteId: string;
    coordinators: CoordinatorModel[];
}

// Operator Departments
export interface OperatorDepartmentRoomInfoModel {
    roomId: number;
    scheduleAddress: ScheduleAddressModel;
}

export interface OperatorDepartmentModel {
    id: number | string;
    name: string;
    rooms: OperatorDepartmentRoomInfoModel[];
    operators: Record<string, string>;
    contacts: string;
}

export interface OperatorModel {
    userId: string;
    fullName: string;
    email: string;
}

export interface OperatorDepartmentsFilterModel {
    name?: FilterParameterModel<string> | null;
    roomName?: FilterParameterModel<string> | null;
    operator?: FilterParameterModel<string> | null;
}

export interface GetOperatorDepartmentsModel {
    page: number | string;
    pageSize: number | string;
    filter?: OperatorDepartmentsFilterModel | null;
}

export interface InstituteDepartmentResponseModel {
    id: string,
    instituteName: string,
    parentId: string | null;
}

export interface OperatorDepartmentsResponseModel {
    operatorDepartments: OperatorDepartmentModel[];
    totalCount: number;
}

export interface CreateOperatorDepartmentModel {
    name: string;
    roomIds: (number | string)[];
    operators: Record<string, string>;
    contacts: string;
}

// JSON Patch Documents
export interface IContractResolver {
}

export interface Operation<T = any> {
    value: T;
    operationType: OperationType;
    path: string | null;
    op: string | null;
    from: string | null;
}

export interface JsonPatchDocument<T = any> {
    operations: Operation<T>[] | null;
    contractResolver: IContractResolver;
}

// Patch модели для каждого типа
export interface PatchBookingRequestModel {
    // Поля, которые можно патчить
    [key: string]: any;
}

export interface PatchEquipmentTypeModel {
    [key: string]: any;
}

export interface PatchEquipmentSchemaModel {
    [key: string]: any;
}

export interface PatchEquipmentModel {
    [key: string]: any;
}

export interface PatchInstituteCoordinatorModel {
    [key: string]: any;
}

export interface PatchOperatorDepartmentModel {
    [key: string]: any;
}

export interface PatchRoomModel {
    [key: string]: any;
}

export type JsonPatchDocumentOfPatchBookingRequestModel = JsonPatchDocument<PatchBookingRequestModel>;
export type JsonPatchDocumentOfPatchEquipmentTypeModel = JsonPatchDocument<PatchEquipmentTypeModel>;
export type JsonPatchDocumentOfPatchEquipmentSchemaModel = JsonPatchDocument<PatchEquipmentSchemaModel>;
export type JsonPatchDocumentOfPatchEquipmentModel = JsonPatchDocument<PatchEquipmentModel>;
export type JsonPatchDocumentOfPatchInstituteCoordinatorModel = JsonPatchDocument<PatchInstituteCoordinatorModel>;
export type JsonPatchDocumentOfPatchOperatorDepartmentModel = JsonPatchDocument<PatchOperatorDepartmentModel>;
export type JsonPatchDocumentOfPatchRoomModel = JsonPatchDocument<PatchRoomModel>;

// ============ LkEmployeeDto ============

export interface LkEmployeeDto {
    personId: string;
    userId: string;
    fullName: string;
    instituteId: string;
    institute: string;
    category: string;
    post: string;
}

// ============ Конкретные реализации IRoomEventCoordinatorModel ============

export interface ScientificRoomEventCoordinatorModel extends IRoomEventCoordinatorModel {
    coordinatorDepartmentId: string;
    coordinatorId: string;
}

export interface StudentRoomEventCoordinatorModel extends IRoomEventCoordinatorModel {
}

export interface OtherRoomEventCoordinatorModel extends IRoomEventCoordinatorModel {
}

// ============ Stream type для файлов ============

export type Stream = any;

// ============ Для работы с фильтрами ============

export interface FilterParameterModelOfint {
    value: number;
    sortDirection: SortDirectionModel;
}

export interface FilterMultiParameterModelOfint {
    values: number[];
    sortDirection: SortDirectionModel;
}

export interface FilterParameterModelOfstring {
    value: string;
    sortDirection: SortDirectionModel;
}