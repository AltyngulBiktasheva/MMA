import {FC, ReactNode} from "react";

interface TableRowProps {
    children: ReactNode;
    className?: string;
}

export const TableRow: FC<TableRowProps> = ({children, className}) => <tr className={className}>{children}</tr>