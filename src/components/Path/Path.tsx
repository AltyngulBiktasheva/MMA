import {FC} from "react";

interface PathProps {
    path: string[];
    onClick: () => void;
    currentPage: string;
}

export const Path: FC<PathProps> = ({path, currentPage, onClick}) => {
    const pathComponents = path.map((pathPart) => {
        return <a className="u-bc-link" onClick={onClick} key={pathPart}>{pathPart}</a>
    })
    return (
        <div className="u-bc">
            {pathComponents}
            <a className="u-bc-last">{currentPage}</a>
        </div>
    );
};