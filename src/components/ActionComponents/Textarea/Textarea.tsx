import {FC} from "react";

interface TextareaProps {
    placeholder?: string;
}

export const Textarea: FC<TextareaProps> = ({placeholder}) => {
    return (<textarea className="u-textarea" placeholder={placeholder}/>);
};