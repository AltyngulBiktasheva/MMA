import { FC, useState } from "react";
import { Link, useLocation } from 'react-router-dom';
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
} from './icons.tsx';
import { PageType } from "../../pages/pageType.ts";
import { Nullable } from "../../types/types.ts";
import {AppRoutes} from "../../constants/routes/enums.ts";

interface MenuProps {
    activePage: Nullable<PageType>;
}

type MenuItems = {
    page: Nullable<PageType>;
    title: string;
    path: string;
}

export const Menu: FC<MenuProps> = ({ activePage }) => {
    const [isMenuOpened, setIsMenuOpened] = useState(true);
    const [hoveredItem, setHoveredItem] = useState<Nullable<PageType | 'PublishedRooms' | 'Administration'>>(null);
    const location = useLocation();

    // Определяем цвет в зависимости от активной страницы или ховера
    const getIconColor = (page: Nullable<PageType | 'PublishedRooms' | 'Administration'>) => {
        if (page === activePage) return '#1E4391';
        if (page === hoveredItem) return '#1E4391';
        return '#545454';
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
            path: AppRoutes.AUDIENCE_REGISTRY,
        },
        {
            page: 'ApplicationsModeration',
            title: 'Модерация заявок',
            path: AppRoutes.APPLICATIONS_MODERATION,
        },
        {
            page: 'BookingRequests',
            title: 'Заявки',
            path: AppRoutes.BOOKING_REQUESTS,
        },
        {
            page: 'EquipmentRegistry',
            title: 'Реестр оборудования',
            path: AppRoutes.EQUIPMENT_REGISTRY,
        },
        {
            page: 'Schedule',
            title: 'Расписание',
            path: AppRoutes.SCHEDULE,
        },
    ];

    const menuSubitems: MenuItems[] = [
        {
            page: 'AdministrationOperatorDepartment',
            title: 'Операторские',
            path: AppRoutes.OPERATOR_DEPARTMENTS,
        },
        {
            page: 'EquipmentType',
            title: 'Типы оборудования',
            path: AppRoutes.EQUIPMENT_TYPES,
        },
        {
            page: 'EquipmentModel',
            title: 'Модели оборудования',
            path: AppRoutes.EQUIPMENT_MODELS,
        },
        {
            page: 'InstituteCoordinators',
            title: 'Ответственный от институтов',
            path: AppRoutes.INSTITUTE_COORDINATORS,
        },
    ];

    const handleMenuOpenClick = () => {
        setIsMenuOpened((prevState) => !prevState);
    }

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
                            const isActive = location.pathname === item.path;
                            const textColor = getTextColor(item.page);

                            return (
                                <li
                                    key={`menu-item-${index}`}
                                    className={`u-collapsible-menu-list-item u-menu-title menuItemWrap ${isActive && 'u-menu-active'}`}
                                    onMouseEnter={() => handleMouseEnter(item.page)}
                                    onMouseLeave={handleMouseLeave}
                                    style={{ color: textColor, cursor: 'pointer' }}
                                >
                                    <Link
                                        to={item.path}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            color: 'inherit',
                                            textDecoration: 'none'
                                        }}
                                    >
                                        {getIconForPage(item.page)}
                                        {item.title}
                                    </Link>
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
                            const isActive = location.pathname === item.path;
                            const textColor = getTextColor(item.page);

                            return (
                                <li
                                    key={`subitem-${index}`}
                                    className={`u-collapsible-menu-list-item u-menu-subtitle ${isActive && 'u-menu-active'}`}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        color: textColor,
                                        cursor: 'pointer'
                                    }}
                                    onMouseEnter={() => handleMouseEnter(item.page)}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <Link
                                        to={item.path}
                                        style={{
                                            color: 'inherit',
                                            textDecoration: 'none',
                                            width: '100%',
                                            display: 'block'
                                        }}
                                    >
                                        {item.title}
                                    </Link>
                                </li>
                            )
                        })}
                        <li
                            key="information-item"
                            className={`u-collapsible-menu-list-item u-menu-title menuItemWrap ${location.pathname === AppRoutes.INFORMATION && 'u-menu-active'}`}
                            onMouseEnter={() => handleMouseEnter('Information')}
                            onMouseLeave={handleMouseLeave}
                            style={{
                                color: getTextColor('Information'),
                                cursor: 'pointer'
                            }}
                        >
                            <Link
                                to={AppRoutes.INFORMATION}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    color: 'inherit',
                                    textDecoration: 'none'
                                }}
                            >
                                {getIconForPage('Information')}
                                Описание
                            </Link>
                        </li>
                    </ul>
                </div>
            )}
        </div>
    )
};