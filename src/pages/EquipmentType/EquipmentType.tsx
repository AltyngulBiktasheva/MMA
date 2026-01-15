import {FC} from "react";
import {useCurrentPage} from "../utils";
import {EquipmentTypeTablePage} from "./EquipmentTypeTablePage/EquipmentTypeTablePage";
import {EquipmentTypeCreateFormPage} from "./EquipmentTypeCreateFormPage/EquipmentTypeCreateFormPage";

export const EquipmentType: FC = () => {
    const getTablePage = () => <EquipmentTypeTablePage setCurrentPage={setCurrentPage}/>;

    const getCreateFormPage = () => <EquipmentTypeCreateFormPage setCurrentPage={setCurrentPage}/>;

    const {currentPage, setCurrentPage, getCurrentPage} = useCurrentPage(getTablePage, getCreateFormPage);

    return getCurrentPage(currentPage);
}