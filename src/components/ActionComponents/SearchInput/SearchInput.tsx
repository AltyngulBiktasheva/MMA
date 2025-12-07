import {FC} from "react";
import cn from "classnames";
import './SearchInput.css'

interface SearchInputProps {
    placeholder?: string;
    className?: string;
    id: string;
    width?: string;
}

export const SearchInput: FC<SearchInputProps> = ({id, className, placeholder, width}) => {
    return (
        <div className={cn('u-search', className || '', 'searchInputWrap')}
             style={{width: width}}
             onClick={(e) => {e.stopPropagation()}}>
            <input placeholder={placeholder || 'Введите название'} className="u-input" type="search" name="" id={id}/>
            <button className="u-search-loupe" type="button"></button>
        </div>
    )
}