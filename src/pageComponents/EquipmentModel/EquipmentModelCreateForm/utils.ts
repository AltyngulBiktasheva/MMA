import {EquipmentSchemaModel} from "../../../types/apiTypes.ts";
import {EquipmentTypeParam} from "./EquipmentModelCreateForm.tsx";

export const mapToEquipmentTypeParams = (schema: EquipmentSchemaModel): EquipmentTypeParam[] => {
    return schema.type.parameters.map((param) => ({
        paramName: param.name,
        required: param.required,
        paramValue: schema.parameterValues[param.name],
    }));
}