import {FC} from "react";
import {useCurrentPage} from "../utils";
import {AdministrationOperatorDepartmentTablePage} from "./AdministrationOperatorDepartmentTablePage/AdministrationOperatorDepartmentTablePage";
import {AdministrationOperatorDepartmentFormPage} from "./AdministrationOperatorDepartmentFormPage/AdministrationOperatorDepartmentFormPage";

export const AdministrationOperatorDepartment: FC = () => {
    const getTablePage = () => <AdministrationOperatorDepartmentTablePage setCurrentPage={setCurrentPage}/>;

    const getCreateFormPage = () => <AdministrationOperatorDepartmentFormPage setCurrentPage={setCurrentPage}/>;

    const {currentPage, setCurrentPage, getCurrentPage} = useCurrentPage(getTablePage, getCreateFormPage);

    return getCurrentPage(currentPage);
}