import {FC, useState} from "react";

interface CheckboxProps {
    checked?: boolean;
    onValueChange?: (isChecked: boolean) => void;
}

export const Checkbox: FC<CheckboxProps> = ({checked = false, onValueChange}) => {
    const [isChecked, setIsChecked] = useState(checked || false);
    const handleChange = () => {
        const newValue = !isChecked;
        setIsChecked(newValue);

        if (onValueChange) {
            onValueChange(newValue);
        }
    }

    return (
        <label className="u-checkbox">
            <input
                type="checkbox"
                checked={isChecked}
                onChange={handleChange}
            />
            <div className="u-checkbox-input"></div>
        </label>
    );
};