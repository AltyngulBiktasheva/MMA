import {FC} from "react";
import {useCurrentPage} from "../utils.ts";
import {ResponsiblePersonsTablePage} from "./ResponsiblePersonsTablePage/ResponsiblePersonsTablePage.tsx";
import {
    ResponsiblePersonsCreateFormPage
} from "./ResponsiblePersonsCreateFormPage/ResponsiblePersonsCreateFormPage.tsx";

export const ResponsiblePersons: FC = () => {
    const getTablePage = () => <ResponsiblePersonsTablePage setCurrentPage={setCurrentPage}/>;

    const getCreateFormPage = () => <ResponsiblePersonsCreateFormPage setCurrentPage={setCurrentPage}/>;

    const {currentPage, setCurrentPage, getCurrentPage} = useCurrentPage(getTablePage, getCreateFormPage);

    return getCurrentPage(currentPage);
}