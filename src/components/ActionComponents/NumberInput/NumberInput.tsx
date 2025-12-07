import {FC} from "react";

interface NumberInputProps {
    placeholder?: string;
    className?: string;
    minWidth?: string;
}

export const NumberInput: FC<NumberInputProps> = ({className, placeholder, minWidth}) => {
    return (
        <div className="u-number" style={{minWidth: minWidth}}>
            <button className="u-number-up" type="button"></button>
            <button className="u-number-down" type="button"></button>
            <input type="number" className="u-input" placeholder={placeholder}/>
        </div>
    )
}