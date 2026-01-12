import {FC} from "react";
import {useCurrentPage} from "../utils";
import {EquipmentTypeTablePage} from "./EquipmentTypeTablePage/EquipmentTypeTablePage";
import {EquipmentTypeCreateFormPage} from "./EquipmentTypeCreateFormPage/EquipmentTypeCreateFormPage";

export const EquipmentType: FC = () => {
    const {currentPage, setCurrentPage} = useCurrentPage();

    const getEquipmentTypePage = () => {
        switch (currentPage) {
            case "tablePage":
                return <EquipmentTypeTablePage setCurrentPage={setCurrentPage}/>
            case "createFormPage":
                return <EquipmentTypeCreateFormPage setCurrentPage={setCurrentPage}/>
            default:
                return null;
        }
    }

    return getEquipmentTypePage();
}