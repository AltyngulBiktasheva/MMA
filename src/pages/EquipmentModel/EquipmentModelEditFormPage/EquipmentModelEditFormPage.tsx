import {FC} from "react";
import {EquipmentModelCreateForm} from "../../../pageComponents/EquipmentModel/EquipmentModelCreateForm/EquipmentModelCreateForm";
import {useAppContext} from "../../../contexts/AppContext.tsx";

export const EquipmentModelEditFormPage: FC = () => {
    const {equipmentSchemas} = useAppContext();
    const {currentEquipmentSchema} = equipmentSchemas

    if (!currentEquipmentSchema.data) return;

    return (
        <EquipmentModelCreateForm editPage currentEquipmentSchema={currentEquipmentSchema.data}/>
    )
}