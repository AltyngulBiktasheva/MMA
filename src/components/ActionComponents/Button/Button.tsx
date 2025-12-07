import {FC} from "react";
import cn from "classnames";

interface ButtonProps {
    content: string | number;
    type?: 'default' | 'filter' | 'danger';
    size?: 'default' | 'small';
    onClick?: () => void;
    minWidth?: string;
}

export const Button: FC<ButtonProps> = ({content, type = 'default', size = 'big',  onClick, minWidth}) => {
    return (
        <button
            className={cn(
                type !== 'filter' ? 'u-button' : 'u-button-text',
                type === 'danger' && 'u-button-danger',
                type === 'filter' && 'clr-orange',
                size === 'small' && 'u-button-small',
            )} onClick={onClick}
            style={{minWidth: minWidth}}
        >
            {content}
        </button>
    );
};