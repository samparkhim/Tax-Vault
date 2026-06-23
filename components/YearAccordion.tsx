"use client";

import { useEffect, useRef, useState } from "react";

import DocumentTile from "./DocumentTile";
import OtherDocuments from "./OtherDocuments";
import {
    getDocument,
    uploadDocumentFile,
    saveDocument,
    deleteDocument,
} from "@/lib/documentService";

import {
    deleteAssessmentYear,
} from "@/lib/yearService";

import ConfirmModal from "@/components/ConfirmModal";
import toast from "react-hot-toast";

export default function YearAccordion({
    clientId,
    yearId,
    year,
    onDeleted,
}: {
    clientId: string;
    yearId: string;
    year: string;
    onDeleted: () => Promise<void>;
}) {
    const [open, setOpen] = useState(false);

    const [itr, setItr] = useState<any>(null);

    const [balanceSheet, setBalanceSheet] = useState<any>(null);

    const [pl, setPl] = useState<any>(null);

    const uploadTypeRef = useRef<string>("");

    const fileInputRef = useRef<HTMLInputElement>(null);

    const [showDeleteYearModal, setShowDeleteYearModal] = useState(false);

    const [showDeleteDocumentModal, setShowDeleteDocumentModal] = useState(false);

    const [documentTypeToDelete, setDocumentTypeToDelete] = useState("");

    useEffect(() => {
        loadDocuments();
    }, []);

    const loadDocuments = async () => {

        const itrDoc =
            await getDocument(
                clientId,
                yearId,
                "itr"
            );

        const balanceDoc =
            await getDocument(
                clientId,
                yearId,
                "balanceSheet"
            );

        const plDoc =
            await getDocument(
                clientId,
                yearId,
                "pl"
            );

        setItr(itrDoc);
        setBalanceSheet(balanceDoc);
        setPl(plDoc);
    };

    const startUpload = (
        type: string
    ) => {
        uploadTypeRef.current =
            type;

        fileInputRef.current?.click();
    };

    const handleFileChange =
        async (
            e: React.ChangeEvent<HTMLInputElement>
        ) => {
            const file =
                e.target.files?.[0];

            if (!file) return;

            const type =
                uploadTypeRef.current;

            try {
                const fileUrl =
                    await uploadDocumentFile(
                        clientId,
                        yearId,
                        type,
                        file
                    );

                await saveDocument(
                    clientId,
                    yearId,
                    type,
                    file.name,
                    fileUrl
                );

                await loadDocuments();

                toast.success(
                    "Document uploaded successfully"
                );
            } catch (error) {
                console.error(error);

                toast.error(
                    "Upload failed"
                );
            }
        };

    const handleDelete =
        async (
            type: string
        ) => {

            try {
                await deleteDocument(
                    clientId,
                    yearId,
                    type
                );

                await loadDocuments();
            } catch (error) {
                console.error(error);

                toast.error(
                    "Delete failed"
                );
            }
        };



    const handleDeleteYear =
        async () => {

            try {

                await deleteAssessmentYear(
                    clientId,
                    yearId
                );

                await onDeleted();

            } catch (error) {

                console.error(error);

                toast.error(
                    "Failed to delete year"
                );
            }
        };

    return (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">

            <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={
                    handleFileChange
                }
            />

            <div className="w-full h-14 flex items-center justify-between px-4">

                <button
                    onClick={() => setOpen(!open)}
                    className="flex items-center gap-3"
                >

                    <span className="text-emerald-700 text-lg font-bold">
                        {open ? "⌄" : "›"}
                    </span>

                    <span className="text-xl font-semibold text-slate-900">
                        {year}
                    </span>

                </button>

                <button
                    onClick={() => setShowDeleteYearModal(true)
                    }
                    className="text-red-600 text-sm font-medium hover:underline"
                >
                    Delete Year
                </button>

            </div>

            {open && (

                <div className="border-t border-slate-200">

                    <div className="grid grid-cols-1 md:grid-cols-4">

                        <DocumentTile
                            icon="📄"
                            title="ITR"
                            fileName={itr?.fileName}
                            fileUrl={itr?.fileUrl}
                            onUpload={() =>
                                startUpload(
                                    "itr"
                                )
                            }
                            onReplace={() =>
                                startUpload(
                                    "itr"
                                )
                            }
                            onDelete={() => {
                                setDocumentTypeToDelete("itr");
                                setShowDeleteDocumentModal(true);
                            }}
                        />

                        <DocumentTile
                            icon="📊"
                            title="Balance Sheet"
                            fileName={
                                balanceSheet?.fileName
                            }
                            fileUrl={
                                balanceSheet?.fileUrl
                            }
                            onUpload={() =>
                                startUpload(
                                    "balanceSheet"
                                )
                            }
                            onReplace={() =>
                                startUpload(
                                    "balanceSheet"
                                )
                            }
                            onDelete={() => {
                                setDocumentTypeToDelete("balanceSheet");
                                setShowDeleteDocumentModal(true);
                            }}
                        />

                        <DocumentTile
                            icon="📈"
                            title="P&L"
                            fileName={pl?.fileName}
                            fileUrl={pl?.fileUrl}
                            onUpload={() =>
                                startUpload(
                                    "pl"
                                )
                            }
                            onReplace={() =>
                                startUpload(
                                    "pl"
                                )
                            }
                            onDelete={() => {
                                setDocumentTypeToDelete("pl");
                                setShowDeleteDocumentModal(true);
                            }}
                        />

                        <div className="p-4 border-l border-slate-200">

                            <OtherDocuments
                                clientId={clientId}
                                yearId={yearId}
                            />

                        </div>


                    </div>

                </div>

            )}

            <ConfirmModal
                open={showDeleteYearModal}
                title="Delete Assessment Year"
                message={`Delete ${year}? All documents inside this year will be removed.`}
                onConfirm={handleDeleteYear}
                onCancel={() =>
                    setShowDeleteYearModal(false)
                }
            />


            <ConfirmModal
                open={showDeleteDocumentModal}
                title="Delete Document"
                message="Are you sure you want to delete this document?"
                onConfirm={async () => {

                    await handleDelete(
                        documentTypeToDelete
                    );

                    setShowDeleteDocumentModal(false);

                    setDocumentTypeToDelete("");
                }}
                onCancel={() => {

                    setShowDeleteDocumentModal(false);

                    setDocumentTypeToDelete("");
                }}
            />




        </div>
    );
}