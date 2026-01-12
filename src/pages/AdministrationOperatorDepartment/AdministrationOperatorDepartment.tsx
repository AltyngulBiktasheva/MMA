import {FC} from "react";
import {useCurrentPage} from "../utils";
import {AdministrationOperatorDepartmentTablePage} from "./AdministrationOperatorDepartmentTablePage/AdministrationOperatorDepartmentTablePage";
import {AdministrationOperatorDepartmentFormPage} from "./AdministrationOperatorDepartmentFormPage/AdministrationOperatorDepartmentFormPage";

export const AdministrationOperatorDepartment: FC = () => {
    const {currentPage, setCurrentPage} = useCurrentPage();

    const getAudienceRegistryPage = () => {
        switch (currentPage) {
            case 'tablePage': return <AdministrationOperatorDepartmentTablePage setCurrentPage={setCurrentPage}/>;
            case "createFormPage": return <AdministrationOperatorDepartmentFormPage setCurrentPage={setCurrentPage}/>
        }
    }

    return getAudienceRegistryPage();
}