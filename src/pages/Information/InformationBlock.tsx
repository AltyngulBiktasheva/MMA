import {FC, ReactNode} from "react";
import './information.css';

interface InformationBlockProps {
    header: string;
    children: ReactNode;
    className?: string;
}

export const InformationBlock: FC<InformationBlockProps> = ({header, children, className}) => {
    return (
        <div className={'informationBlockWrap clr-blue-main'}>
            <h3>{header}</h3>
            <span className={className + ' ' + 'clr-black-main'}>{children}</span>
        </div>
    )
}