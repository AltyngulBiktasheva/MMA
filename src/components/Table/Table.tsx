import {FC, ReactNode} from "react";
import './Table.css';

interface TableProps {
    headers: ReactNode[];
    children: ReactNode;
}

export const Table: FC<TableProps> = ({headers, children}) => {
    return (
        <div className="u-table">
            <table className="table">
                <thead>
                    <tr>{headers}</tr>
                </thead>

                <tbody>{children}</tbody>
            </table>
        </div>

    )
};