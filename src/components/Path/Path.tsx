import {FC} from "react";

interface PathProps {
    path: string[];
    currentPage: string;
}

export const Path: FC<PathProps> = ({path, currentPage}) => {
    const pathComponents = path.map((pathPart) => {
        return <a className="u-bc-link">{pathPart}</a>
    })
    return (
        <div className="u-bc">
            {pathComponents}
            <a className="u-bc-last">{currentPage}</a>
        </div>
    )
}