import {FC} from "react";
import {EquipmentTypeCreateForm} from "../../../pageComponents/EquipmentTypeCreateForm/EquipmentTypeCreateForm";
import {CurrentPage} from "../../../types/types.ts";

interface EquipmentTypeCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentTypeCreateFormPage: FC<EquipmentTypeCreateFormProps> = ({setCurrentPage}) => {
    return <EquipmentTypeCreateForm setCurrentPage={setCurrentPage}/>;
}