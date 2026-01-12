import {FC} from 'react';
import './AudienceRegistry.css'
import {AudienceRegistryTablePage} from "./AudienceRegistryTablePage/AudienceRegistryTablePage";
import {AudienceRegistryCreateFormPage} from "./AudienceRegistryCreateFormPage/AudienceRegistryCreateFormPage";
import {useCurrentPage} from "../utils";

export const AudienceRegistry: FC = () => {
    const getTablePage = () => <AudienceRegistryTablePage setCurrentPage={setCurrentPage}/>;

    const getFormPage = () => <AudienceRegistryCreateFormPage setCurrentPage={setCurrentPage}/>;

    const {currentPage, setCurrentPage, getCurrentPage} = useCurrentPage(getTablePage, getFormPage);

    return getCurrentPage(currentPage);
};