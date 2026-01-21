import {ReactNode} from "react";
import {PageType} from "../../pages/pageType.ts";

export interface CollapsibleMenuProps {
    /** Текущая активная секция */
    activeSection?: PageType;
    /** Callback при клике на секцию */
    onSectionChange?: (section: PageType) => void;
    /** Начальное состояние (свернуто/развернуто) */
    defaultCollapsed?: boolean;
    /** Показывать ли кнопку сворачивания */
    showToggle?: boolean;
}

export interface MenuItem {
    id: string;
    pageType?: PageType;
    title: string;
    icon?: ReactNode;
    isSubsection?: boolean;
    parentId?: string;
    /** Дополнительные данные */
    data?: Record<string, any>;
}

export interface IconProps {
    color?: string;
    size?: number;
    active?: boolean;
}

// Типы для работы с меню извне
export interface MenuRef {
    toggle: () => void;
    expand: () => void;
    collapse: () => void;
    isCollapsed: boolean;
}