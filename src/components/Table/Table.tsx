import {FC, ReactNode} from "react";
import './Table.css';

interface TableProps {
    headers: ReactNode[];
    className?: string;
    children: ReactNode;
}

export const Table: FC<TableProps> = ({headers, children, className}) => {
    return (
        <div className={`u-table ${className}`}>
            <table className="table">
                <thead>
                    <tr>{headers}</tr>
                </thead>

                <tbody>{children}</tbody>
            </table>
        </div>

    )
};