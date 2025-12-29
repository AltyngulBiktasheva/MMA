import {FC, useState, useEffect} from 'react'
import {Menu} from 'urfu-ui-kit-react'
import {PageContainer} from "../pages/PageContainer/PageContainer";
import {AudienceRegistry} from "../pages/AudienceRegistry/AudienceRegistry";
import {PageType} from "../pages/pageType";
import {EquipmentRegistry} from "../pages/EquipmentRegistry/EquipmentRegistry";
import {
    AdministrationOperatorDepartment
} from "../pages/AdministrationOperatorDepartment/AdministrationOperatorDepartment";
import {EquipmentType} from "../pages/EquipmentType/EquipmentType";
import {EquipmentModel} from "../pages/EquipmentModel/EquipmentModel";
import {menuData} from "./utils";
import {Schedule} from "../pages/Schedule/Schedule.tsx";

const ACTIVE_SECTION_KEY = 'main_container_active_section';

interface MenuData {
    id: PageType;
    title: string;
    url: string;
}

export const MainContainer: FC = () => {
    const [showMenu, setShowMenu] = useState(false);
    const [activeSection, setActiveSection] = useState<PageType>(() => {
        const saved = localStorage.getItem(ACTIVE_SECTION_KEY);
        return (saved ? saved : 'AudienceRegistry') as PageType;
    });

    useEffect(() => {
        localStorage.setItem(ACTIVE_SECTION_KEY, activeSection);
    }, [activeSection]);

    const getCurrentPage = () => {
        switch (activeSection) {
            case "AudienceRegistry":
                return <AudienceRegistry/>;
            case "EquipmentRegistry":
                return <EquipmentRegistry/>;
            case "AdministrationOperatorDepartment":
                return <AdministrationOperatorDepartment/>;
            case "EquipmentType":
                return <EquipmentType/>
            case "EquipmentModel":
                return <EquipmentModel/>
            case "Schedule":
                return <Schedule/>
            default:
                return null;
        }
    };

    const handleSectionClick = (data: MenuData) => {
        setActiveSection(data.id);
    };

    return (
        <div style={{display: 'flex', gap: '15px'}}>
            <Menu
                activeSection={activeSection}
                className="menu"
                foldedWidth="1px"
                maxWidth="250px"
                menuData={menuData}
                onClickSection={handleSectionClick}
                onClickSwitchMenu={() => setShowMenu(prevState => !prevState)}
                paddingUl="32px 16px 40px 32px"
                type="collapsible"
                showMenu={showMenu}
            />

            <PageContainer pageType={activeSection}>
                {getCurrentPage()}
            </PageContainer>
        </div>
    );
};