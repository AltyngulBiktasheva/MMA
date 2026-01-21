import { Nullable } from '../../../types/types.ts';
import {CreateRoomModel, RoomModel} from "../../../types/apiTypes.ts";
import {FormType} from "./AudienceRegistryCreateForm.tsx";
import {convertLayout, convertNetType, convertStatus, convertType} from "../../../mappers/simleMappers.ts";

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

export const mapRoomModelToRequestModel = (room: RoomModel): CreateRoomModel => {
    return {
        name: room!.name,
        description: room!.description,
        roomNumber: room!.scheduleAddress?.roomNumber || '',
        address: room!.scheduleAddress?.address || '',
        type: room!.parameters.type,
        layout: room!.parameters.layout,
        seats: room!.parameters.seats,
        computerSeats: room!.parameters.computerSeats,
        pdfRoomSchemeFile: room!.attachments.pdfRoomScheme,
        photoFile: room!.attachments.photo,
        netType: room!.parameters.netType,
        hasConditioning: room!.parameters.hasConditioning || false,
        owner: room!.owner,
        roomStatus: room!.fixInfo.status,
        comment: room!.fixInfo.comment,
        fixDeadline: room!.fixInfo.fixDeadline?.split('T')[0],
        allowBooking: room!.allowBooking,
    }
}