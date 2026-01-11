import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {
    AudienceRegistryFilterForm
} from "../../../pageComponents/AudienceRegistry/AudienceRegistryFilterForm/AudienceRegistryFilterForm";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {FC, useState} from "react";
import '../AudienceRegistry.css';
import {AudienceRegistryTable} from "./AudienceRegistryTable";
import {CurrentPage} from "../../../types/types";

interface AudienceRegistryTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AudienceRegistryTablePage: FC<AudienceRegistryTablePageProps> = ({setCurrentPage}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const handleFilterClick = () => {
        setIsFilterOpened(!isFilterOpened);
    }

    const handleAddAudience = () => {
        setCurrentPage('createFormPage');
    }

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddAudience}
                onExportClick={() => {}}
                onFilterClick={handleFilterClick}
                filterForm={<AudienceRegistryFilterForm/>}
                isShowFilterForm={isFilterOpened}
            />
            <PaginationBar/>
            <AudienceRegistryTable/>
            <PaginationBar/>
        </div>
    )
}
