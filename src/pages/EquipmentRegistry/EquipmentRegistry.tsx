import { FC } from "react";
import { Routes, Route, useNavigate } from 'react-router-dom';
import { EquipmentRegistryCreateFormPage } from "./EquipmentRegistryCreateFormPage/EquipmentRegistryCreateFormPage";
import { EquipmentRegistryTablePage } from "./EquipmentRegistryTablePage/EquipmentRegistryTablePage";
import {AppRoutes} from "../../constants/routes/enums.ts";

export const EquipmentRegistry: FC = () => {
    const navigate = useNavigate();

    const handleCreateClick = () => {
        navigate(AppRoutes.EQUIPMENT_REGISTRY_CREATE);
    };

    return (
        <Routes>
            <Route path="/" element={<EquipmentRegistryTablePage onCreateClick={handleCreateClick} />} />
            <Route path="/create" element={<EquipmentRegistryCreateFormPage />} />
            <Route path="/edit/:id" element={<EquipmentRegistryCreateFormPage />} />
        </Routes>
    );
}