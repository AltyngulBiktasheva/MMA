import {FC} from "react";

interface PaginationBarProps {
    currentPage: number;
    setCurrentPage: (page: number) => void;
    currentBatchSize: number;
    setCurrentBatchSize: (size: number) => void;
    totalCount: number;
}

// Функция для генерации отображаемых страниц
function generatePageView(currentPage: number, totalPageNumber: number): (number | "...")[] {
    const pages: (number | "...")[] = [];

    if (totalPageNumber <= 8) {
        for (let i = 1; i <= totalPageNumber; i++) {
            pages.push(i);
        }
        return pages;
    }

    // currentPage ближе к началу
    if (currentPage <= 6) {
        for (let i = 1; i <= 7; i++) {
            pages.push(i);
        }
        pages.push("...");
        pages.push(totalPageNumber);
        return pages;
    }

    // currentPage ближе к концу
    if (currentPage >= totalPageNumber - 5) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPageNumber - 6; i <= totalPageNumber; i++) {
            pages.push(i);
        }
        return pages;
    }

    // currentPage в середине
    pages.push(1);
    pages.push("...");

    for (let i = currentPage - 2; i <= currentPage + 2; i++) {
        pages.push(i);
    }

    pages.push("...");
    pages.push(totalPageNumber);

    return pages;
}

export const PaginationBar: FC<PaginationBarProps> = ({
                                                          currentPage,
                                                          setCurrentPage,
                                                          currentBatchSize,
                                                          setCurrentBatchSize,
                                                          totalCount,
                                                      }) => {
    // Вычисляем общее количество страниц
    const pagesCount = Math.ceil(totalCount / currentBatchSize);

    // Генерируем отображаемые страницы
    const viewPages = generatePageView(currentPage, pagesCount);

    // Вычисляем диапазон записей
    const startRecord = (currentPage - 1) * currentBatchSize + 1;
    const endRecord = Math.min(currentPage * currentBatchSize, totalCount);

    // Обработчики для кнопок навигации
    const handlePrevClick = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const handleNextClick = () => {
        if (currentPage < pagesCount) {
            setCurrentPage(currentPage + 1);
        }
    };

    const handlePageClick = (page: number) => {
        setCurrentPage(page);
    };

    const handleBatchSizeClick = (size: number) => {
        setCurrentBatchSize(size);
        setCurrentPage(1); // Сбрасываем на первую страницу при изменении размера пачки
    };

    return (
        <div className="u-pagination">
            <p className="u-pagination__result">
                Записи с {startRecord} по {endRecord} из {totalCount}
            </p>
            <div className="u-pagination__limits">
                Выводить по
                <div className="u-pagination__limit-wrapper">
                    {[20, 40, 60].map((num) => (
                        <span
                            key={num}
                            onClick={() => handleBatchSizeClick(num)}
                            className={`u-pagination__limit${currentBatchSize === num ? "_active" : ""}`}
                        >
                            {num}
                        </span>
                    ))}
                </div>
            </div>
            <div className="u-paginator">
                <button
                    onClick={handlePrevClick}
                    className={`u-paginator__arrow-btn`}
                    disabled={currentPage === 1}
                />
                <div className="u-paginator__pages">
                    {viewPages.map((page, index) => {
                        if (page === "...") {
                            return (
                                <button
                                    key={`ellipsis-${index}`}
                                    className="u-paginator__ellipsis"
                                    disabled
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="3" viewBox="0 0 9 3" fill="none">
                                        <path d="M1.61584 2.07C1.4105 2.07 1.23317 1.99533 1.08384 1.846C0.943836 1.69667 0.873836 1.51467 0.873836 1.3C0.873836 1.076 0.943836 0.894 1.08384 0.754C1.23317 0.614 1.4105 0.544 1.61584 0.544C1.82117 0.544 1.99384 0.614 2.13384 0.754C2.28317 0.894 2.35784 1.076 2.35784 1.3C2.35784 1.51467 2.28317 1.69667 2.13384 1.846C1.99384 1.99533 1.82117 2.07 1.61584 2.07ZM4.58263 2.07C4.3773 2.07 4.19997 1.99533 4.05063 1.846C3.91063 1.69667 3.84063 1.51467 3.84063 1.3C3.84063 1.076 3.91063 0.894 4.05063 0.754C4.19997 0.614 4.3773 0.544 4.58263 0.544C4.78797 0.544 4.96063 0.614 5.10063 0.754C5.24997 0.894 5.32463 1.076 5.32463 1.3C5.32463 1.51467 5.24997 1.69667 5.10063 1.846C4.96063 1.99533 4.78797 2.07 4.58263 2.07ZM7.54943 2.07C7.3441 2.07 7.16676 1.99533 7.01743 1.846C6.87743 1.69667 6.80743 1.51467 6.80743 1.3C6.80743 1.076 6.87743 0.894 7.01743 0.754C7.16676 0.614 7.3441 0.544 7.54943 0.544C7.75476 0.544 7.92743 0.614 8.06743 0.754C8.21676 0.894 8.29143 1.076 8.29143 1.3C8.29143 1.51467 8.21676 1.69667 8.06743 1.846C7.92743 1.99533 7.75476 2.07 7.54943 2.07Z" fill="#545454"/>
                                    </svg>
                                </button>
                            );
                        }

                        const isActive = page === currentPage;

                        return (
                            <button
                                key={`page-${page}`}
                                onClick={() => handlePageClick(page as number)}
                                className={`u-paginator__pages-num ${isActive ? "u-paginator__pages-num_active" : ""}`}
                            >
                                {page}
                            </button>
                        );
                    })}
                </div>
                <button
                    onClick={handleNextClick}
                    className={`u-paginator__arrow-btn u-paginator__arrow-btn-right`}
                    disabled={currentPage === pagesCount}
                />
            </div>
        </div>
    );
};