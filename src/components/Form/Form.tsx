import {FC, ReactNode} from "react";
import {Button} from "urfu-ui-kit-react"
import {Path} from "../ActionComponents/Path/Path";
import './Form.css'

interface FormProps {
    formHeader: string;
    children: ReactNode;
    path?: string[];
    step?: number;
    setStep?: (step: number) => void;
    lastStep?: number;
    ignoreContainerPadding?: boolean;
}

export const Form: FC<FormProps> = ({formHeader, children, path, step, setStep, lastStep, ignoreContainerPadding = false }) => {
    const handleBackClick = () => {
        if (!setStep || !step) return;

        setStep(step - 1);
    }

    const handleNextClick = () => {
        if (!setStep || !step) return;

        setStep (step + 1);
    };

    const getButtons = () => {
        if (!step || !lastStep || !setStep) {
            return (
                <div className={'formButtons'}>
                    <Button size={'small'}>Сохранить</Button>
                    <Button size={'small'} variant={'danger-outline'}>Сбросить</Button>
                </div>
            );
        }


        if (lastStep === step) {
            return (
                <div className={'formButtons'}>
                    <Button size={'small'} variant={'simple'} onClick={handleBackClick}>Назад</Button>
                    <Button size={'small'}>Сохранить</Button>
                </div>
            )
        }

        if (step === 1) {
            return (
                <div className={'formButtons'}>
                    <Button size={'small'} variant={'outline'} onClick={handleNextClick}>Далее</Button>
                </div>
            )
        }

        if (step < lastStep) {
            return (
                <div className={'formButtons'}>
                    <Button size={'small'} variant={'simple'} onClick={handleBackClick}>Назад</Button>
                    <Button size={'small'} variant={'outline'} onClick={handleNextClick}>Далее</Button>
                </div>
            )
        }
    };

    return (
        <div className={'formWrap'}>
            {path && <Path path={path} currentPage={formHeader}/>}
            <h3 className={'clr-blue-main'}>{formHeader}</h3>
            <div className={'formContainer'} style={ignoreContainerPadding ? {padding: '0'} : {}}>
                <div className={'formBody'}>
                    {children}
                </div>

                {getButtons()}
            </div>
        </div>
    );
};