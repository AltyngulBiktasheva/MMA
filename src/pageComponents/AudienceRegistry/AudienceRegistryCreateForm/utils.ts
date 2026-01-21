import { Nullable } from '../../../types/types.ts';
import {
    FileDescriptorModel, PatchRoomModel,
    RoomLayoutModel,
    RoomModel, RoomNetTypeModel,
    RoomStatusModel,
    RoomTypeModel,
    ScheduleAddressModel
} from "../../../types/apiTypes.ts";
import {FormType} from "./AudienceRegistryCreateForm.tsx";
import {convertLayout, convertNetType, convertStatus, convertType} from "../../../mappers/simleMappers.ts";
import {compare, Operation} from "fast-json-patch";

/**
 * Маппер из RoomModel в FormType
 * @param room Объект RoomModel
 * @returns Объект FormType
 */
export const mapRoomModelToFormType = (room: Nullable<RoomModel>): Nullable<FormType> => {
    if (room === null) return null;

    return {
        // Прямой маппинг простых полей
        name: room.name,
        description: room.description,
        allowBooking: room.allowBooking,
        owner: room.owner,
        comment: room.fixInfo?.comment,
        roomNumber: room.scheduleAddress?.roomNumber || null,
        address: room.scheduleAddress?.address || null,
        seats: room.parameters?.seats ? +room.parameters?.seats : null,
        computerSeats: room.parameters?.computerSeats ? +room.parameters?.computerSeats : null,

        // Преобразовать roomType из parameters.type в SelectValue
        roomType: room.parameters?.type
            ? { value: room.parameters.type, label: convertType(room.parameters.type) }
            : null,

        // Преобразовать roomLayout из parameters.layout в SelectValue
        roomLayout: room.parameters?.layout
            ? { value: room.parameters.layout, label: convertLayout(room.parameters.layout) }
            : null,

        // Преобразовать netType из parameters.internetType в SelectValue
        netType: room.parameters?.netType
            ? { value: room.parameters.netType, label: convertNetType(room.parameters.netType) }
            : null,

        // Преобразовать hasConditioning из boolean в SelectValue
        hasConditioning: room.parameters?.hasConditioning !== null
            ? {
                value: room.parameters.hasConditioning ? 'True' : 'False',
                label: room.parameters.hasConditioning ? 'Есть кондиционер' : 'Нет кондиционера'
            }
            : {
                value: 'Unspecified',
                label: 'Не выбрано'
            },

        // Преобразовать roomStatus из fixInfo.fixStatus в SelectValue
        roomStatus: room.fixInfo?.status
            ? { value: room.fixInfo.status, label: convertStatus(room.fixInfo.status) }
            : null,

        // Преобразовать fixDeadline из fixInfo.deadlineDate в строку формата YYYY-MM-DD
        fixDeadline: room.fixInfo?.fixDeadline
            ? new Date(room.fixInfo.fixDeadline).toISOString().split('T')[0]
            : null,

        // Взять pdfRoomSchemeFile из attachments.schema
        pdfRoomSchemeFile: room.attachments?.pdfRoomScheme ?? null,

        // Взять photoFile из attachments.photo
        photoFile: room.attachments?.photo ?? null,
    };
};


/**
 * Маппер для преобразования FormType в PatchRoomModel
 * Используется при редактировании (сравнивается с оригинальным RoomModel)
 */
export const mapFormTypeAndRoomModelToPatchRoomModel = (
    form: FormType,
    originalRoom: RoomModel
): PatchRoomModel => {
    // Преобразуем SelectValue в enum типы
    const roomTypeValue = form.roomType?.value as RoomTypeModel || originalRoom.parameters.type;
    const roomLayoutValue = form.roomLayout?.value as RoomLayoutModel || originalRoom.parameters.layout;
    const netTypeValue = form.netType?.value as RoomNetTypeModel || originalRoom.parameters.netType;
    const roomStatusValue = form.roomStatus?.value as RoomStatusModel || originalRoom.fixInfo.status;

    // Преобразуем hasConditioning из SelectValue в boolean
    let hasConditioningValue: boolean | null;
    if (form.hasConditioning?.value === 'True') {
        hasConditioningValue = true;
    } else if (form.hasConditioning?.value === 'False') {
        hasConditioningValue = false;
    } else {
        hasConditioningValue = originalRoom.parameters.hasConditioning;
    }

    // Преобразуем fixDeadline из строки в Date, если изменилось
    let fixDeadlineDate: Date | null = null;
    if (form.fixDeadline) {
        fixDeadlineDate = new Date(form.fixDeadline);
    }

    return {
        name: form.name,
        description: form.description,
        scheduleAddress: form.roomNumber && form.address
            ? {
                roomNumber: form.roomNumber,
                address: form.address,
            } as ScheduleAddressModel
            : originalRoom.scheduleAddress,
        type: roomTypeValue,
        layout: roomLayoutValue,
        netType: netTypeValue,
        seats: form.seats !== null ? Number(form.seats) : originalRoom.parameters.seats,
        computerSeats: form.computerSeats !== null ? Number(form.computerSeats) : originalRoom.parameters.computerSeats,
        pdfRoomSchemeFile: form.pdfRoomSchemeFile as FileDescriptorModel || undefined,
        photoFile: form.photoFile as FileDescriptorModel || undefined,
        hasConditioning: hasConditioningValue,
        owner: form.owner,
        roomStatus: roomStatusValue,
        comment: form.comment,
        fixDeadline: fixDeadlineDate || undefined,
        allowBooking: !form.allowBooking, // Обратите внимание: инвертируется!
    };
};

/**
 * Маппер для создания JSON Patch документа при сравнении оригинального RoomModel и FormType
 */
export const createRoomPatchDocument = (
    originalRoom: RoomModel,
    form: FormType
): Operation[] => {
    // Сначала преобразуем FormType в PatchRoomModel
    const patchModel = mapFormTypeAndRoomModelToPatchRoomModel(form, originalRoom);

    // Затем создаем объект для сравнения
    const originalForComparison = {
        name: originalRoom.name,
        description: originalRoom.description,
        scheduleAddress: originalRoom.scheduleAddress,
        type: originalRoom.parameters.type,
        layout: originalRoom.parameters.layout,
        netType: originalRoom.parameters.netType,
        seats: originalRoom.parameters.seats,
        computerSeats: originalRoom.parameters.computerSeats,
        pdfRoomSchemeFile: originalRoom.attachments.pdfRoomScheme,
        photoFile: originalRoom.attachments.photo,
        hasConditioning: originalRoom.parameters.hasConditioning,
        owner: originalRoom.owner,
        roomStatus: originalRoom.fixInfo.status,
        comment: originalRoom.fixInfo.comment,
        fixDeadline: originalRoom.fixInfo.fixDeadline ?
            new Date(originalRoom.fixInfo.fixDeadline).toISOString().split('T')[0] :
            null,
        allowBooking: originalRoom.allowBooking,
    };

    const updatedForComparison = {
        name: patchModel.name,
        description: patchModel.description,
        scheduleAddress: patchModel.scheduleAddress,
        type: patchModel.type,
        layout: patchModel.layout,
        netType: patchModel.netType,
        seats: patchModel.seats,
        computerSeats: patchModel.computerSeats,
        pdfRoomSchemeFile: patchModel.pdfRoomSchemeFile,
        photoFile: patchModel.photoFile,
        hasConditioning: patchModel.hasConditioning,
        owner: patchModel.owner,
        roomStatus: patchModel.roomStatus,
        comment: patchModel.comment,
        fixDeadline: patchModel.fixDeadline ?
            new Date(patchModel.fixDeadline).toISOString().split('T')[0] :
            null,
        allowBooking: patchModel.allowBooking,
    };

    // Используем fast-json-patch для создания патча
    return compare(originalForComparison, updatedForComparison);
};

/**
 * Вспомогательная функция для сравнения только измененных полей
 */
export const getChangedFieldsOnly = (
    originalRoom: RoomModel,
    form: FormType
): Partial<PatchRoomModel> => {
    const patchModel = mapFormTypeAndRoomModelToPatchRoomModel(form, originalRoom);
    const result: Partial<PatchRoomModel> = {};

    // Сравниваем каждое поле
    if (patchModel.name !== originalRoom.name) result.name = patchModel.name;
    if (patchModel.description !== originalRoom.description) result.description = patchModel.description;

    // Сравниваем scheduleAddress
    if (patchModel.scheduleAddress?.roomNumber !== originalRoom.scheduleAddress?.roomNumber ||
        patchModel.scheduleAddress?.address !== originalRoom.scheduleAddress?.address) {
        result.scheduleAddress = patchModel.scheduleAddress;
    }

    if (patchModel.type !== originalRoom.parameters.type) result.type = patchModel.type;
    if (patchModel.layout !== originalRoom.parameters.layout) result.layout = patchModel.layout;
    if (patchModel.netType !== originalRoom.parameters.netType) result.netType = patchModel.netType;
    if (patchModel.seats !== originalRoom.parameters.seats) result.seats = patchModel.seats;
    if (patchModel.computerSeats !== originalRoom.parameters.computerSeats) result.computerSeats = patchModel.computerSeats;

    // Сравниваем файлы
    if (JSON.stringify(patchModel.pdfRoomSchemeFile) !== JSON.stringify(originalRoom.attachments.pdfRoomScheme)) {
        result.pdfRoomSchemeFile = patchModel.pdfRoomSchemeFile;
    }
    if (JSON.stringify(patchModel.photoFile) !== JSON.stringify(originalRoom.attachments.photo)) {
        result.photoFile = patchModel.photoFile;
    }

    if (patchModel.hasConditioning !== originalRoom.parameters.hasConditioning) result.hasConditioning = patchModel.hasConditioning;
    if (patchModel.owner !== originalRoom.owner) result.owner = patchModel.owner;
    if (patchModel.roomStatus !== originalRoom.fixInfo.status) result.roomStatus = patchModel.roomStatus;
    if (patchModel.comment !== originalRoom.fixInfo.comment) result.comment = patchModel.comment;

    // Сравниваем даты
    const originalDeadline = originalRoom.fixInfo.fixDeadline ?
        new Date(originalRoom.fixInfo.fixDeadline).toISOString().split('T')[0] :
        null;
    const newDeadline = patchModel.fixDeadline ?
        new Date(patchModel.fixDeadline).toISOString().split('T')[0] :
        null;
    if (newDeadline !== originalDeadline) {
        result.fixDeadline = patchModel.fixDeadline;
    }

    if (patchModel.allowBooking !== !originalRoom.allowBooking) result.allowBooking = patchModel.allowBooking;

    return result;
};