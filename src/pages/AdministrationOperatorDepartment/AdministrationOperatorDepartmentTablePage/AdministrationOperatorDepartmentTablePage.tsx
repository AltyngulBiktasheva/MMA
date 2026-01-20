import {FC, useEffect, useState} from "react";
import {CurrentPage} from "../../../types/types";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {AdministrationOperatorDepartmentTable} from "./AdministrationOperatorDepartmentTable";
import '../styles.css';
import {
    OperatorDepartmentTablePageFilterForm
} from "../../../pageComponents/OperatorDepartmentTablePageFilterForm/OperatorDepartmentTablePageFilterForm.tsx";
import {useOperatorDepartments} from '../../../store/hooks.ts';

interface AdministrationOperatorDepartmentTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AdministrationOperatorDepartmentTablePage: FC<AdministrationOperatorDepartmentTablePageProps> = ({setCurrentPage}) => {
    const {
        operatorsList,
        fetchOperatorsList,
        operatorDepartmentsList,
        fetchOperatorDepartments,
        filters,
        setOperatorDepartmentsFilters
    } = useOperatorDepartments();

    const [isFilterShown, setIsFilterShown] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(operatorDepartmentsList.pagination.pageSize);

    useEffect(() => {
        fetchOperatorDepartments({
            page: currentPage,
            pageSize: currentBatchSize,
            filter: filters
        });
    }, [filters, currentPage, currentBatchSize]);

    useEffect(() => {
        fetchOperatorsList();
    }, []);

    const handleOnFilterClick = () => {
        setIsFilterShown((prevState) => !prevState);
    };

    const handleAddOperatorDepartment = () => {
        setCurrentPage('createFormPage');
    };

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddOperatorDepartment}
                onExportClick={() => {}}
                onFilterClick={handleOnFilterClick}
                isShowFilterForm={isFilterShown}
                filterForm={<OperatorDepartmentTablePageFilterForm setFilters={setOperatorDepartmentsFilters}/>}
            />
            <AdministrationOperatorDepartmentTable operatorDepartments={operatorDepartmentsList.data} operators={operatorsList.data} setCurrentPage={setCurrentPage}/>
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={operatorDepartmentsList.pagination.totalCount}
            />
        </div>
    )
}