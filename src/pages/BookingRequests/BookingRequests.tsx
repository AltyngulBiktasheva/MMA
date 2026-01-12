import {FC} from "react";
import {useCurrentPage} from "../utils.ts";
import {BookingRequestsTablePage} from "./BookingRequestsTablePage/BookingRequestsTablePage.tsx";
import {BookingRequestsCreateFormPage} from "./BookingRequestsCreateFormPage/BookingRequestsCreateFormPage.tsx";

export const BookingRequests: FC = () => {
    const getTablePage = () => {
        return <BookingRequestsTablePage setCurrentPage={setCurrentPage}/>;
    };

    const getCreateFormPage = () => {
        return <BookingRequestsCreateFormPage/>;
    };

    const {currentPage, setCurrentPage, getCurrentPage} = useCurrentPage(getTablePage, getCreateFormPage);

    return getCurrentPage(currentPage);
};
