import {FC, ReactNode} from "react";
import {Button} from "urfu-ui-kit-react"
import {Path} from "../ActionComponents/Path/Path";
import './Form.css'
import {Nullable} from '../../types/types.ts';

interface FormProps {
    formHeader: string;
    children: ReactNode;
    path?: string[];
    onSave: Nullable<Function>;
}

export const Form: FC<FormProps> = ({formHeader, children, path, onSave }) => {
    return (
        <div className={'formWrap'}>
            {path && <Path path={path} currentPage={formHeader}/>}
            <h3 className={'clr-blue-main'}>{formHeader}</h3>
            <div className={'formContainer'}>
                <div className={'formBody'}>
                    {children}
                </div>
                <div className={'formButtons'}>
                    <Button size={'small'} onClick={onSave}>Сохранить</Button>
                    <Button size={'small'} variant={'danger-outline'}>Сбросить</Button>
                </div>
            </div>
        </div>
    );
};