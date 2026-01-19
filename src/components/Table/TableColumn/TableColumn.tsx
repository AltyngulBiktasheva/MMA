import React, {FC, useState} from "react";
import cn from "classnames";

interface TableColumnProps {
    content?: string | number | string[] | null;
    sticky?: boolean;
    className?: string;
    onClick?: () => void;
    children?: React.ReactNode;
}

export const TableColumn: FC<TableColumnProps> = ({content, sticky, className, onClick, children}) => {
    const maxSymbols = 150;
    const [revealed, setRevealed] = useState(false);
    const handleOpenMore = () => {
        setRevealed(!revealed)
    }

    const prepareContent = () => {
        if (!content) return null;

        let resultContent: string;
        if (Array.isArray(content)) {
            resultContent = content.join(',\n');
        } else {
            resultContent = `${content}`
        }

        if (resultContent.length >= maxSymbols) {
            return (
                <>
                    {revealed ? resultContent : `${resultContent.slice(0, maxSymbols)}...`}
                    <span className={'clr-blue-main pointer'} onClick={handleOpenMore}>{revealed ? ' Cкрыть' : ' Раскрыть'}</span>
                </>
            )
        }

        return resultContent;
    }

    return (
        <td className={cn(sticky ? 'sticky' : '', className || '')} onClick={onClick}>
            {content && <div>{prepareContent()}</div>}
            {children}
        </td>
    );
};