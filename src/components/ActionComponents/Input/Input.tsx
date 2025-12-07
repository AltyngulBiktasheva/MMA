import {ChangeEvent, FC} from "react";

interface InputProps {
    placeholder?: string;
    onValueChange?: (value: string) => void;
    onMouseLeave?: () => void;
}

export const Input: FC<InputProps> = ({placeholder, onValueChange, onMouseLeave}) => {
    const handleOnChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (!onValueChange) return;

        onValueChange(e.target.value);
    }

    return (<input type="text" className="u-input" placeholder={placeholder} onChange={handleOnChange} onMouseLeave={onMouseLeave}/>);
};