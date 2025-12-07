import {FC, ReactNode} from "react";
import cn from "classnames";
import './FormField.css'

interface FormFieldProps {
    fieldName: string;
    children: ReactNode;
    horizontal?: boolean;
    className?: string;
}

export const FormField: FC<FormFieldProps> = ({fieldName, children, horizontal = false, className}) => {
    return (
        <div className={cn(horizontal ? 'formFieldWrapHorizontal' : 'formFieldWrapVertical', 'formFieldWrap', className)}>
            <p className={`st ${className}`} style={horizontal ? {width: 'fit-content'} : undefined}>{fieldName}</p>
            {children}
        </div>
    )
};