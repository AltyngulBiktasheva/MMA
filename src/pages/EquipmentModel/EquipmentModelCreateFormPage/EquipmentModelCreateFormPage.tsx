import {FC} from "react";
import {EquipmentModelCreateForm} from "../../../pageComponents/EquipmentModel/EquipmentModelCreateForm/EquipmentModelCreateForm";
import {CurrentPage} from "../../../types/types.ts";

interface EquipmentModelCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentModelCreateFormPage: FC<EquipmentModelCreateFormProps> = ({setCurrentPage}) => (
    <EquipmentModelCreateForm setCurrentPage={setCurrentPage}/>
)