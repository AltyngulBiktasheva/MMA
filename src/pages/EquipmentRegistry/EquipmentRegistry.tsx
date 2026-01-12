import {FC} from "react";
import {EquipmentRegistryCreateFormPage} from "./EquipmentRegistryCreateFormPage/EquipmentRegistryCreateFormPage";
import {EquipmentRegistryTablePage} from "./EquipmentRegistryTablePage/EquipmentRegistryTablePage";
import {useCurrentPage} from "../utils";

export const EquipmentRegistry: FC = () => {
    const {currentPage, setCurrentPage} = useCurrentPage();

    const getEquipmentRegistryPage = () => {
        switch (currentPage) {
            case "tablePage":
                return <EquipmentRegistryTablePage setCurrentPage={setCurrentPage}/>
            case "createFormPage":
                return <EquipmentRegistryCreateFormPage setCurrentPage={setCurrentPage}/>
            default:
                return null;
        }
    }

    return getEquipmentRegistryPage();
}