import {FC, ReactNode} from "react";
import {type PageType} from "../pageType";
import './PageContainer.css'
import {Nullable} from "../../types/types.ts";

const PageTypeToPageHeader: Record<PageType, string> = {
    AudienceRegistry: 'Реестр аудиторий',
    EquipmentRegistry: 'Реестр оборудования',
    AdministrationOperatorDepartment: 'Операторская',
    EquipmentType: 'Типы оборудования',
    EquipmentModel: 'Модель оборудования',
    Schedule: 'Расписание',
    InstituteCoordinators: 'Ответственные от институтов',
    ApplicationsModeration: 'Модерация заявок на бронирование',
    BookingRequests: 'Заявки на бронирование',
    Information: 'Описание'
};

interface PageContainerProps {
    pageType: Nullable<PageType>;
    children: ReactNode;
}

export const PageContainer: FC<PageContainerProps> = ({pageType, children}) => {
    return (
        <div className={'pageContainerWrap'}>
            <h2 className={'clr-blue-main'}>{PageTypeToPageHeader[pageType || 'AudienceRegistry']}</h2>
            {children}
        </div>
    );
};