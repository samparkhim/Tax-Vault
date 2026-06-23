"use client";

type DocumentTileProps = {
    icon: string;
    title: string;
    fileName?: string;
    fileUrl?: string;

    onUpload: () => void;
    onReplace: () => void;
    onDelete: () => void;
};

export default function DocumentTile({
    icon,
    title,
    fileName,
    fileUrl,
    onUpload,
    onReplace,
    onDelete,
}: DocumentTileProps) {

    const uploaded = !!fileUrl;

    return (
        <div className="border-r border-slate-200 px-6 py-4">

            <div className="flex items-center gap-3">

                <span className="text-2xl">
                    {icon}
                </span>

                <div>

                    <h3 className="font-semibold text-slate-900">
                        {title}
                    </h3>

                    <p className="text-sm text-slate-500">
                        {fileName || "Not Uploaded"}
                    </p>

                </div>

            </div>

            <div className="flex flex-wrap gap-2 mt-5">

                {!uploaded ? (

                    <button
                        onClick={onUpload}
                        className="border border-emerald-500 text-emerald-700 px-3 py-2 rounded-lg text-sm"
                    >
                        Upload
                    </button>

                ) : (
                    <>
                        <a
                            href={fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-emerald-500 text-emerald-700 px-3 py-2 rounded-lg text-sm"
                        >
                            View
                        </a>

                        <a
                            href={fileUrl}
                            download
                            className="border border-emerald-500 text-emerald-700 px-3 py-2 rounded-lg text-sm"
                        >
                            Download
                        </a>

                        <button
                            onClick={onReplace}
                            className="border border-emerald-500 text-emerald-700 px-3 py-2 rounded-lg text-sm"
                        >
                            Replace
                        </button>

                        <button
                            onClick={onDelete}
                            className="border border-red-400 text-red-600 px-3 py-2 rounded-lg text-sm"
                        >
                            Delete
                        </button>
                    </>
                )}

            </div>

        </div>
    );
}