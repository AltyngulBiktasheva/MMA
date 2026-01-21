import {FC} from "react";
import { Routes, Route, useNavigate } from 'react-router-dom';
import {EquipmentModelTablePage} from "./EquipmentModelTablePage/EquipmentModelTablePage";
import {EquipmentModelCreateFormPage} from "./EquipmentModelCreateFormPage/EquipmentModelCreateFormPage";
import {AppRoutes} from "../../constants/routes/enums.ts";
import {EquipmentModelEditFormPage} from "./EquipmentModelEditFormPage/EquipmentModelEditFormPage.tsx";

export const EquipmentModel: FC = () => {
    const navigate = useNavigate();

    const handleCreateClick = () => {
        navigate(AppRoutes.EQUIPMENT_MODELS_CREATE);
    };

    return (
        <Routes>
            <Route path="/" element={<EquipmentModelTablePage onCreateClick={handleCreateClick} />} />
            <Route path="/create" element={<EquipmentModelCreateFormPage />} />
            <Route path="/edit/:id" element={<EquipmentModelEditFormPage />} />
        </Routes>
    );
}