import {FC} from "react";
import {useCurrentPage} from "../utils";
import {EquipmentModelTablePage} from "./EquipmentModelTablePage/EquipmentModelTablePage";
import {EquipmentModelCreateFormPage} from "./EquipmentModelCreateFormPage/EquipmentModelCreateFormPage";

export const EquipmentModel: FC = () => {
    const {currentPage, setCurrentPage} = useCurrentPage();

    const getEquipmentModelPage = () => {
        switch (currentPage) {
            case "tablePage":
                return <EquipmentModelTablePage setCurrentPage={setCurrentPage}/>
            case "createFormPage":
                return <EquipmentModelCreateFormPage setCurrentPage={setCurrentPage} />
            default:
                return null;
        }
    }

    return getEquipmentModelPage();
}