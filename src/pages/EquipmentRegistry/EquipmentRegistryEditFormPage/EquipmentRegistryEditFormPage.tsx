import {FC, useEffect} from "react";
import {
    EquipmentRegistryCreateForm
} from "../../../pageComponents/EquipmentRegistry/EquipmentRegistryCreateForm/EquipmentRegistryCreateForm";
import {useAppContext} from "../../../contexts/AppContext.tsx";

export const EquipmentRegistryEditFormPage: FC = () => {
    const {equipments, rooms, equipmentSchemas} = useAppContext();
    const {currentEquipment} = equipments;

    if (!currentEquipment.data) return <EquipmentRegistryCreateForm />;

    const {fetchRoom} = rooms;
    const {fetchEquipmentSchema} = equipmentSchemas;

    useEffect(() => {
        if (!currentEquipment.data) return;

        fetchRoom(currentEquipment.data.roomId);
        fetchEquipmentSchema(currentEquipment.data.schemaId);
    }, []);

    return <EquipmentRegistryCreateForm editPage currentEquipment={currentEquipment.data}/>;
}