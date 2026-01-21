import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../components/PaginationBar/PaginationBar.tsx";
import {ApplicationsModerationTable} from "./ApplicationsModerationTable.tsx";
import {
    BookingRequestsFilterForm
} from "../../pageComponents/BookingRequests/BookingRequestsFilterForm/BookingRequestsFilterForm.tsx";
import {useAppContext} from "../../contexts/AppContext.tsx";

export const ApplicationsModeration: FC = () => {
    const [isFilterShown, setIsFilterShown] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);

    const {bookingRequests} = useAppContext();
    const {
        filters,
        setBookingFilters,
        bookingRequestsList,
        fetchBookingRequests,
        resetFilters,
    } = bookingRequests;

    useEffect(() => {
        return () => {
            resetFilters();
        }
    }, []);

    useEffect(() => {
        fetchBookingRequests({
            page: currentPage,
            pageSize: currentBatchSize,
            filter: filters
        })
    }, [filters, currentPage, currentBatchSize]);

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