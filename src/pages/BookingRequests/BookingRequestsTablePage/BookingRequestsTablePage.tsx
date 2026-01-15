import {FC, useEffect, useState} from "react";
import {BookingRequestsTable} from "./BookingRequestsTable.tsx";
import {CurrentPage} from "../../../types/types.ts";
import {ActionBar} from "../../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../../components/PaginationBar/PaginationBar.tsx";
import {
    BookingRequestsFilterForm
} from "../../../pageComponents/BookingRequests/BookingRequestsFilterForm/BookingRequestsFilterForm.tsx";
import {BookingRequestsResponseModel} from '../../../types/apiTypes.ts';
import {useBookingRequests} from '../../../hooks/hooks.ts';

interface BookingRequestsTablePageProps {
    setCurrentPage: (page: CurrentPage) => void;
}

export const BookingRequestsTablePage: FC<BookingRequestsTablePageProps> = ({setCurrentPage}) => {
    const [isFilterOpened, setIsFilterOpened] = useState(false);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [bookingRequests, setBookingRequests] = useState<BookingRequestsResponseModel | null>(null);
    const [afterBookingRequestId, setAfterBookingRequestId] = useState<number | string>(0);

    const totalCount = 59;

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
                afterBookingRequestId: afterBookingRequestId,
                filter: null
            });

            setBookingRequests(bookingRequests);
            setAfterBookingRequestId(bookingRequests.bookingRequests.reduce((prev, current) => {
                return (prev && prev.id > current.id) ? prev : current
            }).id)
        };

        fetchBookingRequests();

        return () => {};
    }, [currentPage, currentBatchSize, afterBookingRequestId, getBookingRequests]);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onAddClick={handleAddAudience}
                onFilterClick={handleFilterClick}
                onExportClick={() => {}}
                filterForm={<BookingRequestsFilterForm />}
                isShowFilterForm={isFilterOpened}
            />
            <BookingRequestsTable bookingRequest={bookingRequests}/>
            <PaginationBar
                currentPage={currentPage}
                setCurrentPage={setCurrentPageNumber}
                currentBatchSize={currentBatchSize}
                setCurrentBatchSize={setCurrentBatchSize}
                totalCount={totalCount}
            />
        </div>
    )
};