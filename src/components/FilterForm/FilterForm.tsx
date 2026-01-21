import {FC, ReactNode} from "react";
import './FilterForm.css'

interface FilterFormProps {
    children?: ReactNode;
}

export const FilterForm: FC<FilterFormProps> = ({children}) => {
    return (
        <div className={'filterFormWrap'}>
            {children}
        </div>
    )
}