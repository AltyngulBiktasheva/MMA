import {FC} from "react";
import {EquipmentTypeCreateForm} from "../../../pageComponents/EquipmentTypeCreateForm/EquipmentTypeCreateForm";
import {useAppContext} from "../../../contexts/AppContext.tsx";

export const EquipmentTypeEditFormPage: FC = () => {
    const {equipmentTypes} = useAppContext();

    const {currentEquipmentType} = equipmentTypes;

    if (!currentEquipmentType.data) return;

    return <EquipmentTypeCreateForm editPage currentEquipmentType={currentEquipmentType.data}/>;
}