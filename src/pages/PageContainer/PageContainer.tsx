import {FC, ReactNode} from "react";
import {type PageType} from "../pageType";
import './PageContainer.css'

const PageTypeToPageHeader: Record<PageType, string> = {
    AudienceRegistry: 'Реестр аудиторий',
    EquipmentRegistry: 'Реестр оборудования',
    AdministrationOperatorDepartment: 'Операторская',
    EquipmentType: 'Тип оборудования',
    EquipmentModel: 'Модель оборудования',
    Schedule: 'Расписание'
};

interface PageContainerProps {
    pageType: PageType;
    children: ReactNode;
}

export const PageContainer: FC<PageContainerProps> = ({pageType, children}) => {
    return (
        <div className={'pageContainerWrap'}>
            <h2 className={'clr-blue-main'}>{PageTypeToPageHeader[pageType]}</h2>
            {children}
        </div>
    );
};