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
    const [afterOperatorDepartmentId, setAfterOperatorDepartmentId] = useState<number | string>(0);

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
                afterOperatorDepartmentId: afterOperatorDepartmentId,
                filter: filters
            });

            // Если id string и не число, то не заработает
            if (+operatorDepartments.count > 0) {
                setPageCount(Math.ceil(+operatorDepartments.count / currentBatchSize));
                setOperatorDepartments(operatorDepartments);
                setAfterOperatorDepartmentId(operatorDepartments.operatorDepartments.reduce((prev, current) => {
                    return (prev && prev.id > current.id) ? prev : current
                }).id)
            }
        };

        fetchOperatorDepartments();

        return () => {};
    }, [currentPage, currentBatchSize, afterOperatorDepartmentId, getOperatorDepartments, filters]);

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