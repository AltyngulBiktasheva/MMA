import {FC, useEffect, useState} from "react";
import {BookingRequestsTable} from "./BookingRequestsTable.tsx";
import {CurrentPage} from "../../../types/types.ts";
import {ActionBar} from "../../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar.tsx";
import {
    BookingRequestsFilterForm
} from "../../../pageComponents/BookingRequests/BookingRequestsFilterForm/BookingRequestsFilterForm.tsx";
import {useBookingRequests} from '../../../store/hooks.ts';

interface BookingRequestsTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const BookingRequestsTablePage: FC<BookingRequestsTablePageProps> = ({setCurrentPage}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [pageCount, setPageCount] = useState(1);

    const handleFilterClick = () => {
        setIsFilterOpened(!isFilterOpened);
    }

    const handleAddAudience = () => {
        setCurrentPage('createFormPage');
    }

    const {
        bookingRequestsList,
        fetchBookingRequests,
        filters,
        setBookingFilters
    } = useBookingRequests();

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
                onAddClick={handleAddAudience}
                onFilterClick={handleFilterClick}
                onExportClick={() => {}}
                filterForm={<BookingRequestsFilterForm setFilters={setBookingFilters}/>}
                isShowFilterForm={isFilterOpened}
            />
            <BookingRequestsTable bookingRequest={bookingRequestsList.data} setCurrentPage={setCurrentPage}/>
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={pageCount}
            />
        </div>
    )
};