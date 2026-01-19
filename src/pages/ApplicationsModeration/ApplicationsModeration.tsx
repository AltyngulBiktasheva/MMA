import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../components/PaginationBar/PaginationBar.tsx";
import {ApplicationsModerationTable} from "./ApplicationsModerationTable.tsx";
import {useBookingRequests} from "../../store/hooks.ts";
import {
    BookingRequestsFilterForm
} from "../../pageComponents/BookingRequests/BookingRequestsFilterForm/BookingRequestsFilterForm.tsx";

export const ApplicationsModeration: FC = () => {
    const [isFilterShown, setIsFilterShown] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);

    const {
        filters,
        setBookingFilters,
        bookingRequestsList,
        fetchBookingRequests,
    } = useBookingRequests();

    useEffect(() => {
        fetchBookingRequests({
            page: bookingRequestsList.pagination.page,
            pageSize: bookingRequestsList.pagination.pageSize,
            filter: filters
        })
    }, [filters]);

    const handleFilterClick = () => setIsFilterShown((prevState) => !prevState);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onExportClick={() => {}}
                onFilterClick={handleFilterClick}
                moderatorInstructionEnabled
                isShowFilterForm={isFilterShown}
                filterForm={<BookingRequestsFilterForm setFilters={setBookingFilters}/>}
            />
            <ApplicationsModerationTable bookingRequests={bookingRequestsList.data}/>
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={bookingRequestsList.pagination.totalPages}
            />
        </div>
    )
}