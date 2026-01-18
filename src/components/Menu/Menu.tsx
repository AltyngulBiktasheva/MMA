import {FC, useState} from "react";
import './Menu.css';
import {
    AdministrationIcon,
    DescriptionIcon,
    ScheduleIcon,
    EquipmentRegistryIcon,
    ModerationIcon,
    ApplicationsIcon,
    RoomRegistryIcon,
    PublishedRoomsIcon
} from './icons.tsx'
import {PageType} from "../../pages/pageType.ts";
import {Nullable} from "../../types/types.ts";

interface MenuProps {
    activePage: Nullable<PageType>;
    setActivePage: (activePage: Nullable<PageType>) => void;
}

type MenuItems = {
    page: Nullable<PageType>;
    title: string;
}

export const Menu: FC<MenuProps> = ({activePage, setActivePage}) => {
    const [isMenuOpened, setIsMenuOpened] = useState(true);
    const [hoveredItem, setHoveredItem] = useState<Nullable<PageType | 'PublishedRooms' | 'Administration'>>(null);

    // Определяем цвет в зависимости от активной страницы или ховера
    const getIconColor = (page: Nullable<PageType | 'PublishedRooms' | 'Administration'>) => {
        if (page === activePage) return '#1E4391';
        if (page === hoveredItem) return '#1E4391'; // Цвет при ховере
        return '#545454'; // Обычный цвет
    };

    // Определяем цвет текста
    const getTextColor = (page: Nullable<PageType>) => {
        if (page === activePage) return '#1E4391';
        if (page === hoveredItem) return '#1E4391';
        return '#545454';
    };

    // Функция для получения иконки с актуальным цветом
    const getIconForPage = (page: Nullable<PageType>) => {
        switch (page) {
            case 'AudienceRegistry':
                return <RoomRegistryIcon color={getIconColor(page)} />;
            case 'ApplicationsModeration':
                return <ModerationIcon color={getIconColor(page)} />;
            case 'BookingRequests':
                return <ApplicationsIcon color={getIconColor(page)} />;
            case 'EquipmentRegistry':
                return <EquipmentRegistryIcon color={getIconColor(page)} />;
            case 'Schedule':
                return <ScheduleIcon color={getIconColor(page)} />;
            case 'Information':
                return <DescriptionIcon color={getIconColor(page)} />;
            default:
                return null;
        }
    };

    const menuItems: MenuItems[] = [
        {
            page: 'AudienceRegistry',
            title: 'Реестр аудиторий',
        },
        {
            page: 'ApplicationsModeration',
            title: 'Модерация заявок',
        },
        {
            page: 'BookingRequests',
            title: 'Заявки',
        },
        {
            page: 'EquipmentRegistry',
            title: 'Реестр оборудования',
        },
        {
            page: 'Schedule',
            title: 'Расписание',
        },
    ];

    const menuSubitems: MenuItems[] = [
        {
            page: 'AdministrationOperatorDepartment',
            title: 'Операторские',
        },
        {
            page: 'EquipmentType',
            title: 'Типы оборудования',
        },
        {
            page: 'EquipmentModel',
            title: 'Модели оборудования',
        },
        {
            page: 'InstituteCoordinators',
            title: 'Ответственный от институтов',
        },
    ];

    const handleMenuOpenClick = () => {
        setIsMenuOpened((prevState) => !prevState);
    }

    const handleSectionClick = (page: Nullable<PageType>) => {
        setActivePage(page);
    };

    // Обработчики для ховера
    const handleMouseEnter = (page: Nullable<PageType | 'PublishedRooms' | 'Administration'>) => {
        setHoveredItem(page);
    };

    const handleMouseLeave = () => {
        setHoveredItem(null);
    };

    return (
        <div className="u-collapsible-menu">
            <input className="u-collapsible-menu-input" type="checkbox" name="" id="u-collapsible-menu-2"
                   checked={!isMenuOpened}/>
            <label className="u-collapsible-menu-toggle" htmlFor="u-collapsible-menu-2"
                   onClick={handleMenuOpenClick}></label>
            {isMenuOpened && (
                <div className="u-collapsible-menu-body menuWrap">
                    <ul className="u-collapsible-menu-list" style={{padding: '0'}}>
                        <li
                            className="u-collapsible-menu-list-item u-menu-title menuItemWrap"
                            onMouseEnter={() => handleMouseEnter('PublishedRooms')}
                            onMouseLeave={handleMouseLeave}
                            style={{ cursor: 'pointer' }}
                        >
                            <PublishedRoomsIcon color={getIconColor('PublishedRooms')} />
                            Опубликованные аудитории
                        </li>
                        {menuItems.map((item, index) => {
                            const isActive = item.page === activePage;
                            const textColor = getTextColor(item.page);

                            return (
                                <li
                                    key={`menu-item-${index}`}
                                    className={`u-collapsible-menu-list-item u-menu-title menuItemWrap ${isActive && 'u-menu-active'}`}
                                    onClick={() => handleSectionClick(item.page)}
                                    onMouseEnter={() => handleMouseEnter(item.page)}
                                    onMouseLeave={handleMouseLeave}
                                    style={{ color: textColor, cursor: 'pointer' }}
                                >
                                    {getIconForPage(item.page)}
                                    {item.title}
                                </li>
                            )
                        })}
                        <li
                            className="u-collapsible-menu-list-item u-menu-title menuItemWrap"
                            onMouseEnter={() => handleMouseEnter("Administration")}
                            onMouseLeave={handleMouseLeave}
                            style={{ cursor: 'pointer' }}
                        >
                            <AdministrationIcon color={getIconColor('Administration')} />
                            Администрирование
                        </li>
                        {menuSubitems.map((item, index) => {
                            const isActive = item.page === activePage;
                            const textColor = getTextColor(item.page);

                            return (
                                <li
                                    key={`subitem-${index}`}
                                    className={`u-collapsible-menu-list-item u-menu-subtitle ${isActive && 'u-menu-active'}`}
                                    style={{
                                        display: 'inherit',
                                        color: textColor,
                                        cursor: 'pointer'
                                    }}
                                    onClick={() => handleSectionClick(item.page)}
                                    onMouseEnter={() => handleMouseEnter(item.page)}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    {item.title}
                                </li>
                            )
                        })}
                        <li
                            key="information-item"
                            className={`u-collapsible-menu-list-item u-menu-title menuItemWrap ${activePage === 'Information' && 'u-menu-active'}`}
                            onClick={() => handleSectionClick('Information')}
                            onMouseEnter={() => handleMouseEnter('Information')}
                            onMouseLeave={handleMouseLeave}
                            style={{
                                color: getTextColor('Information'),
                                cursor: 'pointer'
                            }}
                        >
                            {getIconForPage('Information')}
                            Описание
                        </li>
                    </ul>
                </div>
            )}
        </div>
    )
};