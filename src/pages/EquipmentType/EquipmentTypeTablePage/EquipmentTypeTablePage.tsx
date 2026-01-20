import { FC, useEffect, useState } from "react";
import { Search } from "urfu-ui-kit-react";
import { ActionBar } from "../../../components/ActionBar/ActionBar";
import { PaginationBar } from "../../../components/PaginationBar/PaginationBar";
import { CurrentPage } from "../../../types/types";
import { EquipmentTypeTable } from "./EquipmentTypeTable";
import { useEquipmentTypes } from '../../../store/hooks';

interface EquipmentTypeTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const EquipmentTypeTablePage: FC<EquipmentTypeTablePageProps> = ({ setCurrentPage }) => {
    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [searchValue, setSearchValue] = useState('');

    const {
        equipmentTypesList,
        filters,
        fetchEquipmentTypes,
        setEquipmentTypesFilters,
        resetFilters,
    } = useEquipmentTypes();

    const handleAddEquipmentType = () => {
        setCurrentPage('createFormPage');
    };

    const handleSearchValueChange = (value: string) => {
        setSearchValue(value);
        if (value.trim()) {
            setEquipmentTypesFilters({ name: { value: value.trim(), sortDirection: 'None' } });
            console.log('HERE');
        } else {
            resetFilters();
        }
        setCurrentPageNumber(1);
    };

    useEffect(() => {
        console.log(
            `Request to equipment types send
            filters: `, filters, `
            pagination (page, batch): `, currentPage, currentBatchSize
        );
        fetchEquipmentTypes({
            page: currentPage,
            pageSize: currentBatchSize,
            filter: filters,
        });
    }, [currentPage, currentBatchSize, filters]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddEquipmentType}
                onExportClick={() => {}}
                display={'left'}
            >
                <Search
                    onChange={(e: any) => handleSearchValueChange(e.target.value)}
                    placeholder={'Введите название типа'}
                    value={searchValue}
                    className={'width300'}
                />
            </ActionBar>
            <EquipmentTypeTable
                equipmentTypes={equipmentTypesList.data}
                setCurrentPage={setCurrentPage}
            />
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={equipmentTypesList.pagination.totalCount}
            />
        </div>
    );
};