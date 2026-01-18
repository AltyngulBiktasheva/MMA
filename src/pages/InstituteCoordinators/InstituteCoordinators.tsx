import {FC} from "react";
import {useCurrentPage} from "../utils.ts";
import {InstituteCoordinatorsTablePage} from "./InstituteCoordinatorsTablePage/InstituteCoordinatorsTablePage.tsx";
import {
    InstituteCoordinatorsCreateFormPage
} from "./InstituteCoordinatorsCreateFormPage/InstituteCoordinatorsCreateFormPage.tsx";

export const InstituteCoordinators: FC = () => {
    const {currentPage, setCurrentPage} = useCurrentPage();

    const getInstituteCoordinatorsPage = () => {
        switch (currentPage) {
            case "tablePage":
                return <InstituteCoordinatorsTablePage setCurrentPage={setCurrentPage}/>
            case "createFormPage":
                return <InstituteCoordinatorsCreateFormPage setCurrentPage={setCurrentPage}/>
            default:
                return null;
        }
    }

    return getInstituteCoordinatorsPage();
}