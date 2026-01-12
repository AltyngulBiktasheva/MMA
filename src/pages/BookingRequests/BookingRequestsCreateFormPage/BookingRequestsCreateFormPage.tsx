import {FC} from "react";
import {
    BookingRequestsCreateForm
} from "../../../pageComponents/BookingRequests/BookingRequestsCreateForm/BookingRequestsCreateForm.tsx";
import {CurrentPage} from "../../../types/types.ts";

interface BookingRequestsCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const BookingRequestsCreateFormPage: FC<BookingRequestsCreateFormProps> = ({setCurrentPage}) => {
    return <BookingRequestsCreateForm setCurrentPage={setCurrentPage}/>;
}