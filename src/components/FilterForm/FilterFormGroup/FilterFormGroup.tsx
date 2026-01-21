import {FC, ReactNode} from "react";
import './FilterFormGroup.css'

interface FilterFormGroupProps {
    children?: ReactNode;
    gap?: string;
    ignoreJustifyContent?: boolean;
}

export const FilterFormGroup: FC<FilterFormGroupProps> = ({children, gap, ignoreJustifyContent}) => {
    const styles = {
        ...(gap && {gap: gap}),
        ...(ignoreJustifyContent && {justifyContent: "start"})
    };
    return (
        <div className={'filterFormGroupWrap'} style={styles}>
            {children}
        </div>
    )
}