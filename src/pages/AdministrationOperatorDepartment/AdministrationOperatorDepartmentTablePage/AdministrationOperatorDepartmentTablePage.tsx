import {FC, useEffect, useState} from "react";
import {CurrentPage, Nullable} from "../../../types/types";
import {ActionBar} from "../../../components/ActionBar/ActionBar";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar";
import {AdministrationOperatorDepartmentTable} from "./AdministrationOperatorDepartmentTable";
import '../styles.css';
import {
    OperatorDepartmentTablePageFilterForm
} from "../../../pageComponents/OperatorDepartmentTablePageFilterForm/OperatorDepartmentTablePageFilterForm.tsx";
import {useOperatorDepartments} from '../../../hooks/hooks.ts';
import {OperatorDepartmentsFilterModel, OperatorDepartmentsResponseModel} from '../../../types/apiTypes.ts';

interface AdministrationOperatorDepartmentTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const AdministrationOperatorDepartmentTablePage: FC<AdministrationOperatorDepartmentTablePageProps> = ({setCurrentPage}) => {
    const [isFilterShown, setIsFilterShown] = useState(false);
    const [filters, setFilters] = useState<Nullable<OperatorDepartmentsFilterModel>>(null);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [operatorDepartments, setOperatorDepartments] = useState<OperatorDepartmentsResponseModel | null>(null);

    const [pageCount, setPageCount] = useState(1);

    const handleOnFilterClick = () => {
        setIsFilterShown((prevState) => !prevState);
    };

    const handleAddOperatorDepartment = () => {
        setCurrentPage('createFormPage');
    };

    const {
        getOperatorDepartments,
    } = useOperatorDepartments();

    useEffect(() => {
        const fetchOperatorDepartments = async () => {
            const operatorDepartments = await getOperatorDepartments({
                page: currentPage,
                pageSize: currentBatchSize,
                filter: filters
            });

            // Если id string и не число, то не заработает
            if (+operatorDepartments.operatorDepartments.length > 0) {
                setPageCount(Math.ceil(+operatorDepartments.totalCount / currentBatchSize));
                setOperatorDepartments(operatorDepartments);
            }
        };

        fetchOperatorDepartments();

        return () => {};
    }, [currentPage, currentBatchSize, getOperatorDepartments]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddOperatorDepartment}
                onExportClick={() => {}}
                onFilterClick={handleOnFilterClick}
                isShowFilterForm={isFilterShown}
                filterForm={<OperatorDepartmentTablePageFilterForm setFilters={setFilters}/>}
            />
            <AdministrationOperatorDepartmentTable operatorDepartments={operatorDepartments}/>
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={pageCount}
            />
        </div>
    )
}