import {FC, ReactNode, useEffect, useState} from "react";
import './Table.css';
import {useAttachments} from "../../hooks/hooks.ts";

interface TableProps {
    headers: ReactNode[];
    children: ReactNode;
}

export const Table: FC<TableProps> = ({headers, children}) => {
    // const {
    //     getAttachment,
    // } = useAttachments();
    //
    // const [attachmentUrl, setAttachmentUrl] = useState<string | null>(null);
    // const [attachmentName, setAttachmentName] = useState<string>('');
    //
    // const attachmentId = '8C1D07A2-DD1C-4B6E-8789-7DD73C1ACA5D';
    // const bucket = 'attachments';
    //
    // useEffect(() => {
    //     const fetchAttachment = async () => {
    //         try {
    //             const blob = await getAttachment(attachmentId, bucket);
    //
    //             const url = URL.createObjectURL(blob);
    //             setAttachmentUrl(url);
    //
    //             const fileName = `attachment-${attachmentId}.bin`;
    //             setAttachmentName(fileName);
    //
    //         } catch (err) {
    //             console.error('Ошибка при загрузке вложения:', err);
    //         }
    //     };
    //
    //     fetchAttachment();
    //
    //     return () => {
    //         if (attachmentUrl) {
    //             URL.revokeObjectURL(attachmentUrl);
    //         }
    //     };
    // }, [attachmentId, bucket, getAttachment]);
    //
    // useEffect(() => {
    //     console.log(attachmentUrl);
    //     console.log(attachmentName);
    // }, [attachmentUrl, attachmentName]);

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