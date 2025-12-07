import {FC, ReactNode} from "react";
import {Button} from "../ActionComponents/Button/Button";
import {Path} from "../ActionComponents/Path/Path";
import './Form.css'

interface FormProps {
    formHeader: string;
    children: ReactNode;
    path?: string[];
}

export const Form: FC<FormProps> = ({formHeader, children, path }) => {
    return (
        <div className={'formWrap'}>
            {path && <Path path={path} currentPage={formHeader}/>}
            <h3 className={'clr-blue-main'}>{formHeader}</h3>
            <div className={'formContainer'}>
                <div className={'formBody'}>
                    {children}
                </div>
                <div className={'formButtons'}>
                    <Button content={'Сохранить'} />
                    <Button content={'Сбросить'} type={'danger'}/>
                </div>
            </div>
        </div>
    );
};