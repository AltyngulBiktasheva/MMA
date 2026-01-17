import {FC, useEffect, useState} from "react";
import {Search, TreeView} from "urfu-ui-kit-react";
import {ActionBar} from "../../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar.tsx";
import {CurrentPage, Option} from "../../../types/types.ts";
import {ResponsiblePersonsTable} from "./ResponsiblePersonsTable.tsx";
import {
    InstituteDepartmentResponseDto,
    InstituteResponsibleFilterModel,
    InstituteResponsibleResponseModel
} from '../../../types/apiTypes.ts';
import {useInstituteCoordinators} from '../../../hooks/hooks.ts';

interface ResponsiblePersonsTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const ResponsiblePersonsTablePage: FC<ResponsiblePersonsTablePageProps> = ({setCurrentPage}) => {
    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [afterInstituteCoordinatorId, setAfterInstituteCoordinatorId] = useState<number | string>(0);
    const [currentFilter, setCurrentFilter] = useState<InstituteResponsibleFilterModel | null>(null);
    const [departments, setDepartments] = useState<InstituteDepartmentResponseDto[]>([]);
    const [instituteCoordinators, setInstituteCoordinators] = useState<InstituteResponsibleResponseModel | null>(null);

    const [pageCount, setPageCount] = useState(1);

    const handleOptionChange = (value: Option) => {
        setCurrentFilter({
            responsible: currentFilter?.responsible,
            institute: { value: value.title, sortDirection: 'None' },
        });
    };

    const handleOptionClear = () => {
        setCurrentFilter({
            responsible: currentFilter?.responsible,
            institute: null,
        });
    }

    const handleAddResponsiblePerson = () => {
        setCurrentPage('createFormPage');
    }

    const handleSearchValueChange = (item: string) => {
        setCurrentFilter({
            responsible: { value: item, sortDirection: 'None' },
            institute: currentFilter?.institute
        });
    }

    const {
        getInstituteCoordinators,
        getDepartmentsList,
    } = useInstituteCoordinators();

    useEffect(() => {
        const fetchDepartments = async () => {
            const departments = await getDepartmentsList();
            if (departments.length > 0) { setDepartments(departments); }
        };

        fetchDepartments();
    }, [getDepartmentsList]);

    useEffect(() => {
        const fetchInstituteCoordinators = async () => {
            const instituteCoordinators = await getInstituteCoordinators({
                page: currentPage,
                pageSize: currentBatchSize,
                afterInstituteResponsibleId: afterInstituteCoordinatorId,
                filter: currentFilter,
            });

            if (+instituteCoordinators.count > 0) {
                setPageCount(Math.ceil(+instituteCoordinators.count / currentBatchSize));
                setInstituteCoordinators(instituteCoordinators);
                setAfterInstituteCoordinatorId(instituteCoordinators.instituteResponsible.reduce((prev, current) => {
                    return (prev && prev.id > current.id) ? prev : current
                }).id)
            }
        };


        fetchInstituteCoordinators();

        return () => {};
    }, [currentPage, currentBatchSize, afterInstituteCoordinatorId, currentFilter, getInstituteCoordinators]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar onAddClick={handleAddResponsiblePerson} onExportClick={() => {}} display={'left'}>
                <TreeView data={departments.map((department) => {
                    return { id: department.id, title: department.instituteName, parentId: department.parentId }
                })} isClearable onClick={handleOptionChange} onDelete={handleOptionClear} value={currentFilter?.institute?.value} className={'width300'}/>
                <Search onChange={(e: any) => handleSearchValueChange(e.target.value)} placeholder={'Введите имя ответственного'} value={currentFilter?.responsible?.value} className={'width300'}/>
            </ActionBar>
            <ResponsiblePersonsTable instituteResponsible={instituteCoordinators}/>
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