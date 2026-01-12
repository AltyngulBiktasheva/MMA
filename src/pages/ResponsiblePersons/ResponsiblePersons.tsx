import {FC} from "react";
import {useCurrentPage} from "../utils.ts";
import {ResponsiblePersonsTablePage} from "./ResponsiblePersonsTablePage/ResponsiblePersonsTablePage.tsx";
import {
    ResponsiblePersonsCreateFormPage
} from "./ResponsiblePersonsCreateFormPage/ResponsiblePersonsCreateFormPage.tsx";

export const ResponsiblePersons: FC = () => {
    const {currentPage, setCurrentPage} = useCurrentPage();

    const getResponsiblePersonsPage = () => {
        switch (currentPage) {
            case "tablePage":
                return <ResponsiblePersonsTablePage setCurrentPage={setCurrentPage}/>
            case "createFormPage":
                return <ResponsiblePersonsCreateFormPage setCurrentPage={setCurrentPage}/>
            default:
                return null;
        }
    }

    return getResponsiblePersonsPage();
}