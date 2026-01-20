import {FC} from "react";
import {
    BookingRequestsCreateForm
} from "../../../pageComponents/BookingRequests/BookingRequestsCreateForm/BookingRequestsCreateForm.tsx";
import {BookingRequestFormProvider} from "../../../contexts/BookingRequestsFormContext.tsx";
import {useNavigate} from "react-router-dom";
import {AppRoutes} from "../../../constants/routes/enums.ts";

export const BookingRequestsCreateFormPage: FC = () => {
    const navigate = useNavigate();
    const handleSuccess = () => {
        navigate(AppRoutes.BOOKING_REQUESTS)
    };

    return (
        <BookingRequestFormProvider onSuccess={handleSuccess}>
            <BookingRequestsCreateForm />
        </BookingRequestFormProvider>
    );
};
