import {FC, useState} from "react";
import {BookingRequestsTable} from "./BookingRequestsTable.tsx";
import {CurrentPage} from "../../../types/types.ts";
import {ActionBar} from "../../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar.tsx";
import {
    BookingRequestsFilterForm
} from "../../../pageComponents/BookingRequestsFilterForm/BookingRequestsFilterForm.tsx";

interface BookingRequestsTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const BookingRequestsTablePage: FC<BookingRequestsTablePageProps> = ({setCurrentPage}) => {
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
                onFilterClick={handleFilterClick}
                onExportClick={() => {}}
                filterForm={<BookingRequestsFilterForm />}
                isShowFilterForm={isFilterOpened}
            />
            <BookingRequestsTable/>
            <PaginationBar/>
        </div>
    )
};