import {FC, ReactNode} from "react";
import './FormFieldsGroup.css'

interface FormFieldsGroupProps {
    children: ReactNode;
}

export const FormFieldsGroup: FC<FormFieldsGroupProps> = ({children}) => {
    return (
        <div className={'formFieldsGroupWrap'}>
            {children}
        </div>
    )
}