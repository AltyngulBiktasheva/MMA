import {FC, useEffect, useState} from "react";
import {ActionBar} from "../../components/ActionBar/ActionBar.tsx";
import {PaginationBar} from "../../components/PaginationBar/PaginationBar.tsx";
import {ApplicationsModerationTable} from "./ApplicationsModerationTable.tsx";
import {BookingRequestsFilterModel, BookingRequestsResponseModel} from "../../types/apiTypes.ts";
import {useBookingRequests} from "../../hooks/hooks.ts";
import {
    BookingRequestsFilterForm
} from "../../pageComponents/BookingRequests/BookingRequestsFilterForm/BookingRequestsFilterForm.tsx";
import {Nullable} from "../../types/types.ts";

export const ApplicationsModeration: FC = () => {
    const [isFilterShown, setIsFilterShown] = useState(false);
    const [filters, setFilters] = useState<Nullable<BookingRequestsFilterModel>>(null);

    const [currentPage, setCurrentPageNumber] = useState(1);
    const [currentBatchSize, setCurrentBatchSize] = useState(20);
    const [pageCount, setPageCount] = useState(1);

    const [bookingRequests, setBookingRequests] = useState<BookingRequestsResponseModel | null>(null);
    const [afterBookingRequestId, setAfterBookingRequestId] = useState<number | string>(0);

    const {
        getBookingRequests,
    } = useBookingRequests();

    useEffect(() => {
        const fetchBookingRequests = async () => {
            const bookingRequests = await getBookingRequests({
                page: currentPage,
                pageSize: currentBatchSize,
                afterBookingRequestId: afterBookingRequestId,
                filter: filters,
            });

            if (+bookingRequests.count > 0) {
                setPageCount(Math.ceil(+bookingRequests.count / currentBatchSize));

                setBookingRequests(bookingRequests);
                setAfterBookingRequestId(bookingRequests.bookingRequests.reduce((prev, current) => {
                    return (prev && prev.id > current.id) ? prev : current
                }).id)
            }
        };

        fetchBookingRequests();

        return () => {};
    }, [currentPage, currentBatchSize, afterBookingRequestId, getBookingRequests, filters]);

    const handleFilterClick = () => setIsFilterShown((prevState) => !prevState);

    return (
        <div className={'audienceRegistryWrap'}>
            <ActionBar
                onExportClick={() => {}}
                onFilterClick={handleFilterClick}
                moderatorInstructionEnabled
                isShowFilterForm={isFilterShown}
                filterForm={<BookingRequestsFilterForm setFilters={setFilters}/>}
            />
            <ApplicationsModerationTable bookingRequests={bookingRequests}/>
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