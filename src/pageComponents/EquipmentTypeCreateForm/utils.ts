import { v4 as uuidv4 } from 'uuid';
import {EquipmentTypeModel} from "../../types/apiTypes.ts";
import {Parameter} from "./EquipmentTypeCreateForm.tsx";

export const mapToParameters = (type: EquipmentTypeModel): Parameter[] => {
    return type.parameters.map((param) => {
        const id = uuidv4();

        return ({
            name: param.name,
            isRequired: param.required,
            id: id,
        })
    })
};