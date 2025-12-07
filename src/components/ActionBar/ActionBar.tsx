import {FC, ReactNode} from "react";
import './ActionBar.css'
import {Button} from "../ActionComponents/Button/Button";
import {SearchInput} from "../ActionComponents/SearchInput/SearchInput";

interface ActionBarProps {
    children?: ReactNode;
}

export const ActionBar: FC<ActionBarProps> = ({children}) => {
    return <div className={'actionBarWrap'}>
        {children}
    </div>;
};