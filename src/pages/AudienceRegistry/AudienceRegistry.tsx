import { FC } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import './AudienceRegistry.css'
import { AudienceRegistryTablePage } from "./AudienceRegistryTablePage/AudienceRegistryTablePage";
import { AudienceRegistryCreateFormPage } from "./AudienceRegistryCreateFormPage/AudienceRegistryCreateFormPage";
import {AppRoutes} from "../../constants/routes/enums.ts";

export const AudienceRegistry: FC = () => {
    const navigate = useNavigate();

    const handleCreateClick = () => {
        navigate(AppRoutes.AUDIENCE_REGISTRY_CREATE);
    };

    return (
        <Routes>
            <Route path="/" element={<AudienceRegistryTablePage onCreateClick={handleCreateClick} />} />
            <Route path="/create" element={<AudienceRegistryCreateFormPage />} />
            <Route path="/edit/:id" element={<AudienceRegistryCreateFormPage />} />
        </Routes>
    );
};