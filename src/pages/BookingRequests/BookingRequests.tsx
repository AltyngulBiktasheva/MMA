import {FC} from "react";
import { Routes, Route, useNavigate } from 'react-router-dom';
import {BookingRequestsTablePage} from "./BookingRequestsTablePage/BookingRequestsTablePage.tsx";
import {BookingRequestsCreateFormPage} from "./BookingRequestsCreateFormPage/BookingRequestsCreateFormPage.tsx";
import {AppRoutes} from "../../constants/routes/enums.ts";
import {BookingRequestsEditFormPage} from "./BookingRequestsEditFormPage/BookingRequestsEditFormPage.tsx";

export const BookingRequests: FC = () => {
    const navigate = useNavigate();

    const handleCreateClick = () => {
        navigate(AppRoutes.BOOKING_REQUESTS_CREATE);
    };

    return (
        <Routes>
            <Route path="/" element={<BookingRequestsTablePage onCreateClick={handleCreateClick} />} />
            <Route path="/create" element={<BookingRequestsCreateFormPage />} />
            <Route path="/edit/:id" element={<BookingRequestsEditFormPage />} />
        </Routes>
    );
};