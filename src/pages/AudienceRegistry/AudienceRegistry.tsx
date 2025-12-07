import {FC} from 'react';
import './AudienceRegistry.css'
import {AudienceRegistryTablePage} from "./AudienceRegistryTablePage/AudienceRegistryTablePage";
import {AudienceRegistryCreateFormPage} from "./AudienceRegistryCreateFormPage/AudienceRegistryCreateFormPage";
import {useCurrentPage} from "../utils";

export const AudienceRegistry: FC = () => {
    const {currentPage, setCurrentPage} = useCurrentPage();

    const getAudienceRegistryPage = () => {
        switch (currentPage) {
            case 'tablePage': return <AudienceRegistryTablePage setCurrentPage={setCurrentPage}/>;
            case "createFormPage": return <AudienceRegistryCreateFormPage />
        }
    }

    return getAudienceRegistryPage();
};