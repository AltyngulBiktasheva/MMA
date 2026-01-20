import {FC} from "react";
import { Routes, Route, useNavigate } from 'react-router-dom';
import {AdministrationOperatorDepartmentTablePage} from "./AdministrationOperatorDepartmentTablePage/AdministrationOperatorDepartmentTablePage";
import {AdministrationOperatorDepartmentFormPage} from "./AdministrationOperatorDepartmentFormPage/AdministrationOperatorDepartmentFormPage";
import {AppRoutes} from "../../constants/routes/enums.ts";

export const AdministrationOperatorDepartment: FC = () => {
    const navigate = useNavigate();

    const handleCreateClick = () => {
        navigate(AppRoutes.OPERATOR_DEPARTMENTS_CREATE);
    };

    return (
        <Routes>
            <Route path="/" element={<AdministrationOperatorDepartmentTablePage onCreateClick={handleCreateClick} />} />
            <Route path="/create" element={<AdministrationOperatorDepartmentFormPage />} />
            <Route path="/edit/:id" element={<AdministrationOperatorDepartmentFormPage />} />
        </Routes>
    );
}