import {FC, useEffect, useState} from "react";
import {BookingRequestsTable} from "./BookingRequestsTable.tsx";
import {CurrentPage, Nullable} from "../../../types/types.ts";
import {ActionBar} from "../../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar.tsx";
import {
    BookingRequestsFilterForm
} from "../../../pageComponents/BookingRequests/BookingRequestsFilterForm/BookingRequestsFilterForm.tsx";
import {BookingRequestsFilterModel, BookingRequestsResponseModel} from '../../../types/apiTypes.ts';
import {useBookingRequests} from '../../../hooks/hooks.ts';

interface BookingRequestsTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const BookingRequestsTablePage: FC<BookingRequestsTablePageProps> = ({setCurrentPage}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);
    const [filters, setFilters] = useState<Nullable<BookingRequestsFilterModel>>(null);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [bookingRequests, setBookingRequests] = useState<BookingRequestsResponseModel | null>(null);

    const [pageCount, setPageCount] = useState(1);

    const handleFilterClick = () => {
        setIsFilterOpened(!isFilterOpened);
    }

    const handleAddAudience = () => {
        setCurrentPage('createFormPage');
    }

    const {
        getBookingRequests,
    } = useBookingRequests();

    useEffect(() => {
        const fetchBookingRequests = async () => {
            const bookingRequests = await getBookingRequests({
                page: currentPage,
                pageSize: currentBatchSize,
                filter: null,
            });

            if (+bookingRequests.bookingRequests.length > 0) {
                setPageCount(Math.ceil(+bookingRequests.totalCount / currentBatchSize));
                setBookingRequests(bookingRequests);
            }
        };

        fetchBookingRequests();

        return () => {};
    }, [currentPage, currentBatchSize, getBookingRequests, filters]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddAudience}
                onFilterClick={handleFilterClick}
                onExportClick={() => {}}
                filterForm={<BookingRequestsFilterForm setFilters={setFilters}/>}
                isShowFilterForm={isFilterOpened}
            />
            <BookingRequestsTable bookingRequest={bookingRequests}/>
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