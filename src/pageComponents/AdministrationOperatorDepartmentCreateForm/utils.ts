import {CreateOperatorDepartmentModel, OperatorDepartmentModel, RoomModel} from "../../types/apiTypes.ts";
import {FormValues} from "./AdministrationOperatorDepartmentCreateForm.tsx";
import {compare} from "fast-json-patch";
import {Operation} from "fast-json-patch";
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

/**
 * Маппер для преобразования OperatorDepartmentModel в структуру для сравнения
 */
export const mapOperatorDepartmentToComparableStructure = (
    department: OperatorDepartmentModel
): any => {
    return {
        name: department.name,
        contacts: department.contacts,
        roomIds: department.rooms.map(room => room.roomId),
        operators: department.operators,
    };
};

/**
 * Маппер для преобразования FormValues в структуру для сравнения
 */
export const mapFormValuesToComparableStructure = (
    form: FormValues,
    originalDepartment?: OperatorDepartmentModel
): any => {
    // Подготавливаем ID комнат из SelectValue[]
    const roomIds = form.rooms?.map(room => Number(room.value)) ||
        originalDepartment?.rooms.map(room => room.roomId) ||
        [];

    // Подготавливаем операторов в формате Record<string, string>
    const operatorsRecord: Record<string, string> = {};
    if (form.operators?.length) {
        form.operators.forEach(operator => {
            operatorsRecord[operator.value as string] = operator.label;
        });
    } else if (originalDepartment?.operators) {
        Object.assign(operatorsRecord, originalDepartment.operators);
    }

    return {
        name: form.name || originalDepartment?.name || '',
        contacts: form.contacts || originalDepartment?.contacts || '',
        roomIds: roomIds,
        operators: operatorsRecord,
    };
};

/**
 * Создает JSON Patch документ для обновления OperatorDepartmentModel
 */
export const createOperatorDepartmentPatch = (
    originalDepartment: OperatorDepartmentModel,
    form: FormValues
): Operation[] => {
    // Преобразуем оригинальный объект в структуру для сравнения
    const originalStructure = mapOperatorDepartmentToComparableStructure(originalDepartment);

    // Преобразуем форму в структуру для сравнения
    const formStructure = mapFormValuesToComparableStructure(form, originalDepartment);

    // Создаем JSON Patch с помощью compare
    return compare(originalStructure, formStructure);
};

export const mapFormValuesToRequestModel = (form: FormValues): CreateOperatorDepartmentModel => {
    if (!form.rooms || !form.operators) {
        throw new Error('Не все обязательные поля заполнены');
    }

    const roomIds = form.rooms.map(room => Number(room.value));

    // Преобразуем SelectValue[] в Record<string, string>
    const operatorsRecord: Record<string, string> = {};
    form.operators.forEach(operator => {
        operatorsRecord[operator.value as string] = operator.label;
    });

    return {
        name: form.name || '',
        contacts: form.contacts || '',
        roomIds: roomIds,
        operators: operatorsRecord,
    };
};