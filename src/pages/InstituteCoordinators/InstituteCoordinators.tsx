import {FC} from "react";
import { Routes, Route, useNavigate } from 'react-router-dom';
import {InstituteCoordinatorsTablePage} from "./InstituteCoordinatorsTablePage/InstituteCoordinatorsTablePage.tsx";
import {
    InstituteCoordinatorsCreateFormPage
} from "./InstituteCoordinatorsCreateFormPage/InstituteCoordinatorsCreateFormPage.tsx";
import {AppRoutes} from "../../constants/routes/enums.ts";
import {
    InstituteCoordinatorsEditFormPage
} from "./InstituteCoordinatorsEditFormPage/InstituteCoordinatorsEditFormPage.tsx";

export const InstituteCoordinators: FC = () => {
    const navigate = useNavigate();

    const handleCreateClick = () => {
        navigate(AppRoutes.INSTITUTE_COORDINATORS_CREATE);
    };

    return (
        <Routes>
            <Route path="/" element={<InstituteCoordinatorsTablePage onCreateClick={handleCreateClick} />} />
            <Route path="/create" element={<InstituteCoordinatorsCreateFormPage />} />
            <Route path="/edit/:id" element={<InstituteCoordinatorsEditFormPage />} />
        </Routes>
    );
}