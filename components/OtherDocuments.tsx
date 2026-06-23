"use client";

import { useEffect, useState } from "react";

import {
    uploadDocumentFile,
    addOtherDocument,
    getOtherDocuments,
    deleteOtherDocument,
} from "@/lib/documentService";
import ConfirmModal from "@/components/ConfirmModal";
import toast from "react-hot-toast";

export default function OtherDocuments({
    clientId,
    yearId,
}: {
    clientId: string;
    yearId: string;
}) {
    const [documents, setDocuments] =
        useState<any[]>([]);

    const [selectedFile, setSelectedFile] =
        useState<File | null>(null);

    const [showDeleteModal, setShowDeleteModal] =
        useState(false);

    const [documentToDelete, setDocumentToDelete] =
        useState("");
    const [uploading, setUploading] =
        useState(false);

    const loadDocuments = async () => {
        if (!clientId || !yearId) {
            return;
        }

        const docs =
            await getOtherDocuments(
                clientId,
                yearId
            );

        setDocuments(docs);
    };

    useEffect(() => {
        loadDocuments();
    }, [clientId, yearId]);

    const handleUpload = async () => {

        if (!selectedFile || uploading) {
            return;
        }

        try {

            setUploading(true);

            const fileUrl =
                await uploadDocumentFile(
                    clientId,
                    yearId,
                    "other",
                    selectedFile
                );

            await addOtherDocument(
                clientId,
                yearId,
                selectedFile.name,
                fileUrl
            );

            setSelectedFile(null);

            await loadDocuments();

            toast.success(
                "Document Uploaded"
            );

        } catch (error) {

            console.error(error);

            toast.error(
                "Upload Failed"
            );

        } finally {

            setUploading(false);
        }
    };

    const handleDelete = async (
        docId: string
    ) => {

        try {

            await deleteOtherDocument(
                clientId,
                yearId,
                docId
            );

            await loadDocuments();

            toast.success(
                "Document Deleted"
            );

        } catch (error) {

            console.error(error);

            toast.error(
                "Delete Failed"
            );
        }
    };

    return (
        <div className="border border-slate-200 rounded-xl p-4 mt-4">

            <div className="flex items-center justify-between">

                <h3 className="font-semibold text-lg text-slate-900">
                    Other Documents
                </h3>

                <button
                    type="button"
                    onClick={() =>
                        document
                            .getElementById(
                                "otherFileInput"
                            )
                            ?.click()
                    }
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm"
                >
                    Upload
                </button>

            </div>

            <input
                id="otherFileInput"
                type="file"
                className="hidden"
                onChange={(e) =>
                    setSelectedFile(
                        e.target.files?.[0] || null
                    )
                }
            />

            {selectedFile && (
                <div className="mt-4 p-3 bg-slate-100 rounded-lg">

                    <p className="text-sm text-slate-700">
                        Selected:
                    </p>

                    <p className="font-medium break-all text-slate-900">
                        {selectedFile.name}
                    </p>

                    <button
                        onClick={handleUpload}
                        disabled={uploading}
                        className="mt-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm"
                    >
                        {
                            uploading
                                ? "Uploading..."
                                : "Confirm Upload"
                        }
                    </button>

                </div>
            )}

            <div className="mt-4 space-y-3">

                {documents.length === 0 ? (
                    <p className="text-slate-500">
                        No documents uploaded
                    </p>
                ) : (
                    documents.map(
                        (document: any) => (
                            <div
                                key={document.id}
                                className="border border-slate-200 rounded-lg p-3"
                            >
                                <div className="font-medium break-all text-slate-700">
                                    📄 {document.fileName}
                                </div>

                                <div className="flex flex-wrap gap-2 mt-3">

                                    <a
                                        href={
                                            document.fileUrl
                                        }
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-blue-600 hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-200 text-white px-3 py-2 rounded-lg text-sm"
                                    >
                                        View
                                    </a>

                                    <a
                                        href={
                                            document.fileUrl
                                        }
                                        download
                                        className="bg-slate-700 hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all duration-200 text-white px-3 py-2 rounded-lg text-sm"
                                    >
                                        Download
                                    </a>

                                    <button
                                        onClick={() => {

                                            setDocumentToDelete(
                                                document.id
                                            );

                                            setShowDeleteModal(true);

                                        }}
                                        className="bg-red-600 hover:bg-red-700 hover:scale-105 active:scale-95 transition-all duration-200 text-white px-3 py-2 rounded-lg text-sm"
                                    >
                                        Delete
                                    </button>

                                </div>
                            </div>
                        )
                    )
                )}

            </div>

            <ConfirmModal
                open={showDeleteModal}
                title="Delete Document"
                message="Are you sure you want to delete this document?"
                onConfirm={async () => {

                    await handleDelete(
                        documentToDelete
                    );

                    setShowDeleteModal(false);

                    setDocumentToDelete("");

                }}
                onCancel={() => {

                    setShowDeleteModal(false);

                    setDocumentToDelete("");

                }}
            />

        </div>
    );
}