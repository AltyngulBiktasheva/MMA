import {FC} from "react";
import {
    EquipmentRegistryCreateForm
} from "../../../pageComponents/EquipmentRegistry/EquipmentRegistryCreateForm/EquipmentRegistryCreateForm";
import {CurrentPage} from "../../../types/types.ts";

interface EquipmentRegistryCreateFormPageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentRegistryCreateFormPage: FC<EquipmentRegistryCreateFormPageProps> = ({setCurrentPage}) => {
    return <EquipmentRegistryCreateForm setCurrentPage={setCurrentPage}/>;
}