import { FC, useEffect, useState } from "react";
import { ActionBar } from "../../../components/ActionBar/ActionBar";
import { PaginationBar } from "../../../components/PaginationBar/PaginationBar";
import { AudienceRegistryTable } from "./AudienceRegistryTable";
import '../AudienceRegistry.css';
import {
    AudienceRegistryFilterForm,
    FilterType
} from "../../../pageComponents/AudienceRegistry/AudienceRegistryFilterForm/AudienceRegistryFilterForm";
import { mapFiltersToRoomsFilterModel } from '../../../mappers/audienceRegistryMapper';
import {useAppContext} from "../../../contexts/AppContext.tsx";

interface AudienceRegistryTablePageProps {
    onCreateClick: () => void;
}

export const AudienceRegistryTablePage: FC<AudienceRegistryTablePageProps> = ({ onCreateClick }) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const {rooms} = useAppContext();
    const {
        roomsList,
        filters,
        fetchRooms,
        setRoomsFilters,
        resetFilters
    } = rooms;

    useEffect(() => {
        return () => {
            resetFilters();
        }
    }, []);

    const [currentPage, setCurrentPageNumber] = useState(roomsList.pagination.page);
    const [currentBatchSize, setCurrentBatchSize] = useState(roomsList.pagination.pageSize);

    const handleFilterClick = () => {
        setIsFilterOpened(!isFilterOpened);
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
            filter: filters,
        });
    }, [currentPage, currentBatchSize, filters]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={onCreateClick}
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
            <AudienceRegistryTable roomsList={roomsList.data} />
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