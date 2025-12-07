import {useState} from "react";
import {CurrentPage} from "../types/types";

export const useCurrentPage = (defaultPage: CurrentPage = 'tablePage') => {
    const [currentPage, setCurrentPage] = useState<CurrentPage>(defaultPage);

    return {currentPage, setCurrentPage};
}