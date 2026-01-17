import { ReactNode, useState } from "react";
import { CurrentPage } from "../types/types";

export const useCurrentPage = (
    tablePage?: (props: any) => ReactNode,
    createFormPage?: (props: any) => ReactNode,
    defaultPage: CurrentPage = 'tablePage'
) => {
    const [currentPage, setCurrentPage] = useState<CurrentPage>(defaultPage);

    const getCurrentPage = (page: CurrentPage) => {
        if (!tablePage) {
            return null;
        }

        if (!createFormPage) {
            return tablePage({});
        }

        switch (page) {
            case "tablePage":
                return tablePage({ setCurrentPage });
            case "createFormPage":
                return createFormPage({ setCurrentPage });
            default:
                return null;
        }
    };

    return { currentPage, setCurrentPage, getCurrentPage };
};