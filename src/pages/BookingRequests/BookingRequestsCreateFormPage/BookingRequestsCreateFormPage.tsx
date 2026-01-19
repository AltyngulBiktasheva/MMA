import {FC} from "react";
import {
    BookingRequestsCreateForm
} from "../../../pageComponents/BookingRequests/BookingRequestsCreateForm/BookingRequestsCreateForm.tsx";
import {CurrentPage} from "../../../types/types.ts";
import {BookingRequestFormProvider} from "../../../contexts/BookingRequestsFormContext.tsx";

interface BookingRequestsCreateFormProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const BookingRequestsCreateFormPage: FC<BookingRequestsCreateFormProps> = ({setCurrentPage}) => {
    const handleSuccess = () => {
        setCurrentPage('tablePage');
    };

    return (
        <BookingRequestFormProvider onSuccess={handleSuccess}>
            <BookingRequestsCreateForm setCurrentPage={setCurrentPage}/>
        </BookingRequestFormProvider>
    );
};
