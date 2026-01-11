import {ReactNode, useState} from "react";
import {CurrentPage} from "../types/types";

export const useCurrentPage = (tablePage?: () => ReactNode, createFormPage?: () => ReactNode, defaultPage: CurrentPage = 'tablePage') => {
    const [currentPage, setCurrentPage] = useState<CurrentPage>(defaultPage);

    const getCurrentPage = (page: CurrentPage) => {
        if (!tablePage) {
            return null;
        }

        if (!createFormPage) {
            return tablePage();
        }

        switch (page) {
            case "tablePage":
                return tablePage();
            case "createFormPage":
                return createFormPage();
            default:
                return null;
        }
    }

    return {currentPage, setCurrentPage, getCurrentPage};
}