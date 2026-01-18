import { FC, useEffect, useState } from "react";
import {CurrentPage} from "../../../types/types";
import { ActionBar } from "../../../components/ActionBar/ActionBar";
import { PaginationBar } from "../../../components/PaginationBar/PaginationBar";
import { AudienceRegistryTable } from "./AudienceRegistryTable";
import '../AudienceRegistry.css';
import {
    AudienceRegistryFilterForm,
    FilterType
} from "../../../pageComponents/AudienceRegistry/AudienceRegistryFilterForm/AudienceRegistryFilterForm";
import { useRooms } from '../../../store/hooks';
import { mapFiltersToRoomsFilterModel } from '../../../mappers/audienceRegistryMapper';

interface AudienceRegistryTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AudienceRegistryTablePage: FC<AudienceRegistryTablePageProps> = ({ setCurrentPage }) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const {
        roomsList,
        filters,
        fetchRooms,
        setRoomsFilters,
        resetFilters
    } = useRooms();

    const [currentPage, setCurrentPageNumber] = useState(roomsList.pagination.page);
    const [currentBatchSize, setCurrentBatchSize] = useState(roomsList.pagination.pageSize);

    const handleFilterClick = () => {
        setIsFilterOpened(!isFilterOpened);
    };

    const handleAddAudience = () => {
        setCurrentPage('createFormPage');
    };

    const handleApplyFilters = (uiFilters: FilterType) => {
        const apiFilters = mapFiltersToRoomsFilterModel(uiFilters);
        setRoomsFilters(apiFilters);
        setCurrentPageNumber(1);
    };

    const handleClearFilters = () => {
        resetFilters();
        setCurrentPageNumber(1);
    };

    useEffect(() => {
        console.log(
            `Request to rooms send
            filters: `, filters, `
            pagination (page, batch): `, currentPage, currentBatchSize
        );
        fetchRooms({
            page: currentPage,
            pageSize: currentBatchSize,
            afterId: roomsList.data?.[roomsList.data.length - 1]?.id || 0,
            filter: filters,
        });
        console.log(roomsList.pagination)
    }, [currentPage, currentBatchSize, filters]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddAudience}
                onExportClick={() => {}}
                onFilterClick={handleFilterClick}
                filterForm={
                    <AudienceRegistryFilterForm
                        setFilters={handleApplyFilters}
                        onClear={handleClearFilters}
                    />
                }
                isShowFilterForm={isFilterOpened}
            />
            <AudienceRegistryTable rooms={roomsList.data} />
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={roomsList.pagination.totalCount}
            />
        </div>
    );
};