import {useState} from "react";
import cn from "classnames";

type ItemType = {
    label: string | number;
    value: string;
};

interface SelectProps<T = ItemType> {
    placeholder?: string;
    items: T[];
    minWidth?: string;
    value?: T;
    onValueChange?: (item: T) => void;
    getValue?: (item: T) => string;
}

export const Select = <T,>({placeholder, items, minWidth, value, onValueChange, getValue}: SelectProps<T>) => {
    const [isOpened, setIsOpened] = useState(false);
    const [selectedItem, setSelectedItem] = useState<T | null>(null);

    const getItemValue = (item: T): string => {
        if (getValue) return getValue(item);

        if (typeof item === 'object' && item !== null && 'value' in item) {
            const typedItem = item as any;
            return String(typedItem.value ?? typedItem.label ?? '');
        }

        return String(item);
    };

    const getPlaceholder = () => {
        const currentItem = value || selectedItem;

        if (!currentItem) return placeholder || 'Выбрать';

        return getItemValue(currentItem) || (placeholder || 'Выбрать');
    };

    const options = items.map((item, index) => {
        return (
            <div
                key={getItemValue(item) || index}
                className="u-selectbox-option"
                onClick={() => onItemClick(item)}
            >
                {getItemValue(item)}
            </div>
        )
    });

    const onItemClick = (newItem: T) => {
        setSelectedItem(newItem);
        setIsOpened(false);
        if (onValueChange) {
            onValueChange(newItem);
        }
    }

    const onClick = () => {
        setIsOpened(!isOpened);
    };

    return (
        <div className="u-selectbox" style={{minWidth: minWidth}}>
            <div className={cn(isOpened && 'u-selectbox-select-open', 'u-selectbox-select')} onClick={onClick}>
                <span className="u-selectbox-select-title">{getPlaceholder()}</span>
                <i className="u-selectbox-select-icon-arrow"></i>
            </div>
            {isOpened && (
                <div className="u-selectbox-options">
                    {options}
                </div>
            )}
        </div>
    );
};