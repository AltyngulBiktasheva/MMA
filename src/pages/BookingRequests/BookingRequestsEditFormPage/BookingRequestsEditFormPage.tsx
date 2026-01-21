import {FC} from "react";
import {
    BookingRequestsCreateForm
} from "../../../pageComponents/BookingRequests/BookingRequestsCreateForm/BookingRequestsCreateForm.tsx";
import {BookingRequestFormProvider} from "../../../contexts/BookingRequestsFormContext.tsx";
import {useNavigate} from "react-router-dom";
import {AppRoutes} from "../../../constants/routes/enums.ts";
import {useAppContext} from "../../../contexts/AppContext.tsx";

export const BookingRequestsEditFormPage: FC = () => {
    const navigate = useNavigate();
    const handleSuccess = () => {
        navigate(AppRoutes.BOOKING_REQUESTS)
    };

    const {bookingRequests} = useAppContext();
    const {currentBookingRequest} = bookingRequests;

    if (!currentBookingRequest.data) {
        return (
            <BookingRequestFormProvider onSuccess={handleSuccess}>
                <BookingRequestsCreateForm/>
            </BookingRequestFormProvider>
        )
    }

    return (
        <BookingRequestFormProvider onSuccess={handleSuccess}>
            <BookingRequestsCreateForm editPage currentBookingRequest={currentBookingRequest.data}/>
        </BookingRequestFormProvider>
    );
};
