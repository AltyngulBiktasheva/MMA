import {FC, ReactNode} from "react";
import './FilterFormGroup.css'

interface FilterFormGroupProps {
    children?: ReactNode;
    gap?: string;
}

export const FilterFormGroup: FC<FilterFormGroupProps> = ({children, gap}) => {
    return (
        <div className={'filterFormGroupWrap'} style={{gap: gap}}>
            {children}
        </div>
    )
}