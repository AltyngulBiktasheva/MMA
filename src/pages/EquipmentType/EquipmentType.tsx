import {FC} from "react";
import { Routes, Route, useNavigate } from 'react-router-dom';
import {EquipmentTypeTablePage} from "./EquipmentTypeTablePage/EquipmentTypeTablePage";
import {EquipmentTypeCreateFormPage} from "./EquipmentTypeCreateFormPage/EquipmentTypeCreateFormPage";
import {AppRoutes} from "../../constants/routes/enums.ts";
import {EquipmentTypeEditFormPage} from "./EquipmentTypeEditFormPage/EquipmentTypeEditFormPage.tsx";

export const EquipmentType: FC = () => {
    const navigate = useNavigate();

    const handleCreateClick = () => {
        navigate(AppRoutes.EQUIPMENT_TYPES_CREATE);
    };

    return (
        <Routes>
            <Route path="/" element={<EquipmentTypeTablePage onCreateClick={handleCreateClick} />} />
            <Route path="/create" element={<EquipmentTypeCreateFormPage />} />
            <Route path="/edit/:id" element={<EquipmentTypeEditFormPage />} />
        </Routes>
    );
}