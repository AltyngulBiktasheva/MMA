import {FC} from "react";
import {useCurrentPage} from "../utils";
import {EquipmentModelTablePage} from "./EquipmentModelTablePage/EquipmentModelTablePage";
import {EquipmentModelCreateFormPage} from "./EquipmentModelCreateFormPage/EquipmentModelCreateFormPage";

export const EquipmentModel: FC = () => {
    const getTablePage = () => <EquipmentModelTablePage setCurrentPage={setCurrentPage}/>;

    const getCreateFormPage = () => <EquipmentModelCreateFormPage setCurrentPage={setCurrentPage}/>;

    const {currentPage, setCurrentPage, getCurrentPage} = useCurrentPage(getTablePage, getCreateFormPage);

    return getCurrentPage(currentPage);
}