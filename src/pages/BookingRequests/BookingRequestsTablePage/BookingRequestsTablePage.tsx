import {FC, useEffect, useState} from "react";
import {BookingRequestsTable} from "./BookingRequestsTable.tsx";
import {ActionBar} from "../../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar.tsx";
import {
    BookingRequestsFilterForm
} from "../../../pageComponents/BookingRequests/BookingRequestsFilterForm/BookingRequestsFilterForm.tsx";
import {useAppContext} from "../../../contexts/AppContext.tsx";

interface BookingRequestsTablePageProps {
    onCreateClick: () => void;
}

export const BookingRequestsTablePage: FC<BookingRequestsTablePageProps> = ({onCreateClick}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [pageCount, setPageCount] = useState(1);

    const handleFilterClick = () => {
        setIsFilterOpened(!isFilterOpened);
    }

    const {bookingRequests} = useAppContext();
    const {
        bookingRequestsList,
        fetchBookingRequests,
        filters,
        setBookingFilters,
        resetFilters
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
            filter: filters,
        });
    }, [filters, currentPage, currentBatchSize]);

    useEffect(() => {
        if (!bookingRequestsList.data) {
            setPageCount(1);
        } else {
            setPageCount(Math.ceil(bookingRequestsList.data.length / currentBatchSize));
        }
    }, [bookingRequestsList]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={onCreateClick}
                onFilterClick={handleFilterClick}
                onExportClick={() => {}}
                filterForm={<BookingRequestsFilterForm setFilters={setBookingFilters}/>}
                isShowFilterForm={isFilterOpened}
            />
            <BookingRequestsTable bookingRequestList={bookingRequestsList.data} />
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={bookingRequestsList.pagination.totalCount}
            />
        </div>
    )
};