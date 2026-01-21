import {FC} from "react";
import { Routes, Route, useNavigate } from 'react-router-dom';
import {AdministrationOperatorDepartmentTablePage} from "./AdministrationOperatorDepartmentTablePage/AdministrationOperatorDepartmentTablePage";
import {AdministrationOperatorDepartmentCreateFormPage} from "./AdministrationOperatorDepartmentCreateFormPage/AdministrationOperatorDepartmentCreateFormPage.tsx";
import {AppRoutes} from "../../constants/routes/enums.ts";
import {
    AdministrationOperatorDepartmentEditFormPage
} from "./AdministrationOperatorDepartmentEditFormPage/AdministrationOperatorDepartmentEditFormPage.tsx";

export const AdministrationOperatorDepartment: FC = () => {
    const navigate = useNavigate();

    const handleCreateClick = () => {
        navigate(AppRoutes.OPERATOR_DEPARTMENTS_CREATE);
    };

    return (
        <Routes>
            <Route path="/" element={<AdministrationOperatorDepartmentTablePage onCreateClick={handleCreateClick} />} />
            <Route path="/create" element={<AdministrationOperatorDepartmentCreateFormPage />} />
            <Route path="/edit/:id" element={<AdministrationOperatorDepartmentEditFormPage />} />
        </Routes>
    );
}