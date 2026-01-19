import {FC, ReactNode} from "react";

interface TableRowProps {
    children: ReactNode;
    onClick?: () => void;
    className?: string;
}

export const TableRow: FC<TableRowProps> = ({children, className, onClick}) =>
    <tr className={className} onClick={onClick}>{children}</tr>