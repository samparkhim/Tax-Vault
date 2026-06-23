"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import YearAccordion from "@/components/YearAccordion";
import AuthGuard from "@/components/AuthGuard";
import toast from "react-hot-toast";
import ConfirmModal from "@/components/ConfirmModal";

import {
    getClientById,
    updateClient,
    panExistsForAnotherClient,
} from "@/lib/clientService";

import {
    addAssessmentYear,
    getAssessmentYears,
} from "@/lib/yearService";

export default function ClientPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const [client, setClient] =
        useState<any>(null);

    const [years, setYears] =
        useState<any[]>([]);

    const [selectedYear, setSelectedYear] =
        useState("");

    const [isEditing, setIsEditing] =
        useState(false);

    const [editName, setEditName] =
        useState("");

    const [editPan, setEditPan] =
        useState("");

    const [editMobile, setEditMobile] =
        useState("");

    const [yearSearch, setYearSearch] =
        useState("");

    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const yearOptions: string[] = [];

    for (
        let year = 2035;
        year >= 2000;
        year--
    ) {
        yearOptions.push(
            `${year}-${String(
                year + 1
            ).slice(-2)}`
        );
    }

    const loadData = async () => {
        const { id } =
            await params;

        const yearsData =
            await getAssessmentYears(id);

        const sortedYears =
            yearsData.sort(
                (
                    a: any,
                    b: any
                ) =>
                    b.year.localeCompare(
                        a.year
                    )
            );

        setYears(sortedYears);

        const clientData =
            await getClientById(id);

        if (!clientData) {
            return;
        }

        setClient(clientData);

        setEditName(
            clientData.name
        );

        setEditPan(
            clientData.pan
        );

        setEditMobile(
            clientData.mobile
        );
    };

        useEffect(() => {
            loadData();
        }, []);

        const handleAddYear = async () => {
            if (!selectedYear) return;

            const alreadyExists = years.some(
                (yearItem) =>
                    yearItem.year === selectedYear
            );

            if (alreadyExists) {
                toast.success(
                    "Assessment year already exists"
                );
                return;
            }

            const { id } = await params;

            await addAssessmentYear(
                id,
                selectedYear
            );

            setSelectedYear("");

            await loadData();
        };



        const handleLogout = async () => {

            try {

                await logoutUser();

                router.push("/login");

            } catch (error) {

                console.error(error);
            }
        };



        const handleSaveClient = async () => {

            if (
                !editName.trim() ||
                !editPan.trim() ||
                !editMobile.trim()
            ) {
                toast.error(
                    "All fields are required"
                );
                return;
            }

            const panRegex =
                /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

            if (
                !panRegex.test(
                    editPan.toUpperCase()
                )
            ) {
                toast.error(
                    "Invalid PAN format"
                );
                return;
            }

            if (
                !/^[0-9]{10}$/.test(
                    editMobile
                )
            ) {
                toast.error(
                    "Mobile number must be 10 digits"
                );
                return;
            }


            const exists =
                await panExistsForAnotherClient(
                    client.id,
                    editPan
                );

            if (exists) {
                toast.success(
                    "Another client already uses this PAN"
                );
                return;
            }

            try {

                await updateClient(
                    client.id,
                    editName.trim(),
                    editPan.toUpperCase(),
                    editMobile
                );

                await loadData();

                setIsEditing(false);

                toast.success(
                    "Client updated successfully"
                );

            } catch (error) {

                console.error(error);

                toast.error(
                    "Failed to update client"
                );
            }
        };







        if (!client) {
            return (
                <div className="min-h-screen flex items-center justify-center">
                    Loading...
                </div>
            );
        }
        const filteredYears =
            years.filter(
                (yearItem: any) =>
                    yearItem.year
                        .toLowerCase()
                        .includes(
                            yearSearch.toLowerCase()
                        )
            );

        return (
            <AuthGuard>

                <div className="min-h-screen bg-slate-100 text-slate-900">

                    <TopNavbar />

                    <div className="flex flex-1 overflow-hidden">

                        <Sidebar />

                        <main className="flex-1 overflow-y-auto p-3 md:p-4">

                            {/* CLIENT CARD */}

                            <div className="bg-white border rounded-xl p-4 mb-4">

                                <div className="flex justify-between items-start">

                                    <div className="flex items-center gap-3">

                                        <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-white font-semibold">
                                            {client.name?.charAt(
                                                0
                                            )}
                                        </div>

                                        <div>

                                            {isEditing ? (

                                                <div className="space-y-2">

                                                    <input
                                                        value={
                                                            editName
                                                        }
                                                        onChange={(
                                                            e
                                                        ) =>
                                                            setEditName(
                                                                e
                                                                    .target
                                                                    .value
                                                            )
                                                        }
                                                        className="border rounded px-3 py-2 text-sm w-full"
                                                    />

                                                    <input
                                                        value={
                                                            editPan
                                                        }
                                                        onChange={(
                                                            e
                                                        ) =>
                                                            setEditPan(
                                                                e.target.value.toUpperCase()
                                                            )
                                                        }
                                                        className="border rounded px-3 py-2 text-sm w-full"
                                                    />

                                                    <input
                                                        value={
                                                            editMobile
                                                        }
                                                        onChange={(
                                                            e
                                                        ) =>
                                                            setEditMobile(
                                                                e
                                                                    .target
                                                                    .value
                                                            )
                                                        }
                                                        className="border rounded px-3 py-2 text-sm w-full"
                                                    />

                                                </div>

                                            ) : (

                                                <>
                                                    <h1 className="text-xl font-bold">
                                                        {
                                                            client.name
                                                        }
                                                    </h1>

                                                    <p className="text-sm text-slate-600">
                                                        {
                                                            client.pan
                                                        }
                                                    </p>

                                                    <p className="text-sm text-slate-600">
                                                        {
                                                            client.mobile
                                                        }
                                                    </p>
                                                </>

                                            )}

                                        </div>

                                    </div>

                                    <div className="flex gap-2">

                                        {isEditing ? (

                                            <>
                                                <button
                                                    onClick={
                                                        handleSaveClient
                                                    }
                                                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm"
                                                >
                                                    Save
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setEditName(
                                                            client.name
                                                        );

                                                        setEditPan(
                                                            client.pan
                                                        );

                                                        setEditMobile(
                                                            client.mobile
                                                        );

                                                        setIsEditing(
                                                            false
                                                        );
                                                    }}
                                                    className="border border-slate-300 px-4 py-2 rounded-lg text-sm"
                                                >
                                                    Cancel
                                                </button>
                                            </>

                                        ) : (

                                            <button
                                                onClick={() =>
                                                    setIsEditing(
                                                        true
                                                    )
                                                }
                                                className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95">
                                                Edit
                                            </button>

                                        )}

                                    </div>

                                </div>

                            </div>

                            {/* YEARS */}

                            <div className="bg-white border rounded-xl p-4">

                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">

                                    <h2 className="text-xl font-bold">
                                        Assessment Years
                                    </h2>

                                    <div className="flex gap-2">

                                        <input
                                            type="text"
                                            placeholder="Search Year"
                                            value={yearSearch}
                                            onChange={(e) =>
                                                setYearSearch(
                                                    e.target.value
                                                )
                                            }
                                            className="border rounded-lg px-3 py-2 text-sm w-40"
                                        />

                                        <select
                                            value={
                                                selectedYear
                                            }
                                            onChange={(
                                                e
                                            ) =>
                                                setSelectedYear(
                                                    e.target
                                                        .value
                                                )
                                            }
                                            className="border rounded-lg px-3 py-2 text-sm"
                                        >
                                            <option value="">
                                                Select
                                                Year
                                            </option>


                                            {yearOptions.map(
                                                (
                                                    year
                                                ) => (
                                                    <option
                                                        key={
                                                            year
                                                        }
                                                        value={
                                                            year
                                                        }
                                                    >
                                                        {
                                                            year
                                                        }
                                                    </option>

                                                )
                                            )}

                                        </select>

                                        <button
                                            onClick={
                                                handleAddYear
                                            }
                                            className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95">
                                            + Add Year
                                        </button>

                                    </div>

                                </div>

                                <div className="space-y-2">

                                    {years.length ===
                                        0 ? (
                                        <div className="text-sm text-slate-500">
                                            No
                                            assessment
                                            years
                                            added
                                            yet.
                                        </div>
                                    ) : (
                                        filteredYears.map(
                                            (
                                                yearItem: any
                                            ) => (
                                                <YearAccordion
                                                    key={
                                                        yearItem.id
                                                    }
                                                    clientId={
                                                        client.id
                                                    }
                                                    yearId={
                                                        yearItem.id
                                                    }
                                                    year={
                                                        yearItem.year
                                                    }
                                                    onDeleted={
                                                        loadData
                                                    }
                                                />
                                            )
                                        )
                                    )}

                                </div>

                            </div>

                        </main>

                    </div>
                    <ConfirmModal
                        open={showLogoutModal}
                        title="Logout"
                        message="Are you sure you want to logout from Tax Vault?"
                        confirmText="Logout"
                        onConfirm={async () => {

                            await handleLogout();

                            setShowLogoutModal(false);
                        }}
                        onCancel={() =>
                            setShowLogoutModal(false)
                        }
                    />

                </div>

            </AuthGuard>
        );
    }