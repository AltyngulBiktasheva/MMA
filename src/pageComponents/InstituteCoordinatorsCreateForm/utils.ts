import { v4 as uuidv4 } from 'uuid';
import {
    InstituteCoordinatorEmployeeModel,
    InstituteCoordinatorModel,
    InstituteDepartmentResponseModel
} from "../../types/apiTypes.ts";
import {EmployeeRow} from "./InstituteCoordinatorsCreateForm.tsx";
import {Nullable, Option} from "../../types/types.ts";

export const mapToEmployeeRows = (coordinators: InstituteCoordinatorModel): EmployeeRow[] => {
    return coordinators.coordinators.map((coordinator) => {
        const id = uuidv4();

        return {
            name: coordinator.fullName,
            id: id,
            selectedEmployee: mapToEmployeeModel(coordinators.instituteId, coordinator.id, coordinator.fullName),
        }
    })
};

export const mapToEmployees = (coordinators: InstituteCoordinatorModel): InstituteCoordinatorEmployeeModel[] => {
    return coordinators.coordinators.map((coordinator) => {
        return mapToEmployeeModel(coordinators.instituteId, coordinator.id, coordinator.fullName);
    })
}

export const mapToEmployeeModel = (instituteId: string, userId: string, fullName: string): InstituteCoordinatorEmployeeModel => {
    return {
        instituteId: instituteId,
        userId: userId,
        fullName: fullName,
    }
}

export const mapToOption = (departments: InstituteDepartmentResponseModel[], coordinators: InstituteCoordinatorModel) : Nullable<Option> => {
    const department = departments.find((department) => department.id === coordinators.instituteId);

    console.log(department?.id, department?.instituteName);
    if (!department) return null;

    return {
        id: department.id,
        title: department.instituteName,
        parentId: department.parentId,
    }
};