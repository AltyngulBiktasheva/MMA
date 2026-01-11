import {FC, ReactNode} from "react";
import './ActionBar.css'
import {Button} from "urfu-ui-kit-react";

type DisplayType = 'left' | 'space-between';

interface ActionBarProps {
    children?: ReactNode;
    onAddClick?: () => void;
    onExportClick?: () => void;
    onFilterClick?: () => void;
    isShowFilterForm?: boolean;
    display?: DisplayType;
    filterForm?: ReactNode;
}

export const ActionBar: FC<ActionBarProps> = ({
    onAddClick,
    onExportClick,
    onFilterClick,
    filterForm,
    isShowFilterForm = false,
    display,
    children
}) => {
    const style = {
        ...(display === 'left' && {justifyContent: display})
    };

    return (
        <div className={'actionBarWrap'} style={style}>
            {(onAddClick || onExportClick) && (
                <div style={{display: "flex", gap: "16px"}}>
                    {onAddClick && <Button onClick={onAddClick}>Добавить</Button>}
                    {onExportClick && <Button variant={'outline'} onClick={onExportClick}>Экспортировать</Button>}
                </div>
            )}
            {onFilterClick && <Button onClick={onFilterClick} variant="text-danger" className={'clr-orange'} icon={"filter"}>Показать фильтры</Button>}
            {isShowFilterForm && filterForm}
            {children}
        </div>
    )
};