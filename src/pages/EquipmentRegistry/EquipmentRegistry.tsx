import {FC} from "react";
import {EquipmentRegistryCreateFormPage} from "./EquipmentRegistryCreateFormPage/EquipmentRegistryCreateFormPage";
import {EquipmentRegistryTablePage} from "./EquipmentRegistryTablePage/EquipmentRegistryTablePage";
import {useCurrentPage} from "../utils";

export const EquipmentRegistry: FC = () => {
    const getTablePage = () => <EquipmentRegistryTablePage setCurrentPage={setCurrentPage}/>;

    const getCreateFormPage = () => <EquipmentRegistryCreateFormPage setCurrentPage={setCurrentPage}/>;

    const {currentPage, setCurrentPage, getCurrentPage} = useCurrentPage(getTablePage, getCreateFormPage);

    return getCurrentPage(currentPage);
}