import {FC} from "react";
import {useCurrentPage} from "../utils.ts";
import {BookingRequestsTablePage} from "./BookingRequestsTablePage/BookingRequestsTablePage.tsx";
import {BookingRequestsCreateFormPage} from "./BookingRequestsCreateFormPage/BookingRequestsCreateFormPage.tsx";

export const BookingRequests: FC = () => {
    const getTablePage = () => <BookingRequestsTablePage setCurrentPage={setCurrentPage}/>;

    const getCreateFormPage = () => <BookingRequestsCreateFormPage setCurrentPage={setCurrentPage}/>;

    const {currentPage, setCurrentPage, getCurrentPage} = useCurrentPage(getTablePage, getCreateFormPage);

    return getCurrentPage(currentPage);
};
