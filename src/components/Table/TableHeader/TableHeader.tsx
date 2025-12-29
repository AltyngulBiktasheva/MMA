import {FC, ReactNode} from "react";
import cn from 'classnames'
import './TableHeader.css'

interface TableHeaderProps {
    headerName: string;
    sticky?: boolean;
    className?: string;
    children?: ReactNode;
}

export type TableHeaderType = {
    headerName: string;
    field?: string;
    sticky?: boolean;
    className?: string;
    children?: ReactNode;
}

export const TableHeader: FC<TableHeaderProps> = ({headerName, sticky, className, children}) => {
    return (
        <th className={cn(sticky ? 'sticky' : '', className || '', 'onClick')} onClick={(e) => {
            e.stopPropagation();
        }}>
            <div className={'tableHeaderWrap'}>
                <p>{headerName}</p>
                {children}
            </div>
        </th>
    );
};