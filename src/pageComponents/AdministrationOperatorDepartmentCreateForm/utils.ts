import {CreateOperatorDepartmentModel, OperatorDepartmentModel, RoomModel} from "../../types/apiTypes.ts";
import {FormValues} from "./AdministrationOperatorDepartmentCreateForm.tsx";
import {SelectValue} from "../../types/types.ts";

export const mapToFormValues = (department: OperatorDepartmentModel, roomsList: RoomModel[]): FormValues => {
    const roomSelectValues: SelectValue[] = department.rooms.map((room) => {
        const roomName = roomsList.find((r) => r.id === room.roomId)?.name;

        return {value: room.roomId, label: roomName || `${room.roomId}`}
    });

    return {
        name: department.name,
        contacts: department.contacts,
        operators: Object.entries(department.operators).map(([id, name]) => {
            return {value: id, label: name}
        }),
        rooms: roomSelectValues
    }
}

export const mapToRequestModel = (department: OperatorDepartmentModel): CreateOperatorDepartmentModel => {
    return {
        roomIds: department.rooms.map((room) => room.roomId),
        operators: department.operators,
        contacts: department.contacts,
        name: department.name,
    }
}