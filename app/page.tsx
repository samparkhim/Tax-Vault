"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AuthGuard from "@/components/AuthGuard";
import { useRouter } from "next/navigation";
import { logoutUser } from "@/lib/authService";
import { auth } from "@/lib/firebase";
import ConfirmModal from "@/components/ConfirmModal";
import toast from "react-hot-toast";

import {
  addClient,
  searchClientByPAN,
  getAllClients,
  deleteClient,
  panExists,
} from "@/lib/clientService";

export default function Home() {
  const [name, setName] = useState("");
  const [pan, setPan] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchPan, setSearchPan] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const router = useRouter();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<any>(null);
  const userEmail = auth.currentUser?.email;




  const handleLogout = async () => {

    try {

      await logoutUser();

      router.push("/login");

    } catch (error) {

      console.error(error);
    }
  };




  const loadClients = async () => {
    const data = await getAllClients();

    const sortedClients =
      data.sort(
        (a: any, b: any) =>
          a.name.localeCompare(
            b.name
          )
      );

    setClients(
      sortedClients
    );
  };
  useEffect(() => {
    loadClients();
  }, []);





  const handleAddClient = async () => {
    try {

      setLoading(true);

      if (
        !name.trim() ||
        !pan.trim() ||
        !mobile.trim()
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
          pan.toUpperCase()
        )
      ) {
        toast.error(
          "Invalid PAN format! (ABCDE1234F)"
        );
        return;
      }

      if (
        !/^[0-9]{10}$/.test(
          mobile
        )
      ) {
        toast.error(
          "Mobile number must be 10 digits"
        );
        return;
      }

      const exists =
        await panExists(pan);

      if (exists) {
        toast.error(
          "Client with this PAN already exists"
        );
        return;
      }

      await addClient(
        name.trim(),
        pan.toUpperCase(),
        mobile
      );

      setName("");
      setPan("");
      setMobile("");

      await loadClients();

      toast.success(
        "Client added successfully"
      );

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to add client"
      );

    } finally {

      setLoading(false);

    }
  };






  const filteredClients =
    clients.filter(
      (client: any) =>
        client.pan
          .toLowerCase()
          .includes(
            searchPan.toLowerCase()
          ) ||
        client.name
          .toLowerCase()
          .includes(
            searchPan.toLowerCase()
          )
    );



  const handleDeleteClient =
    async () => {

      if (!clientToDelete) {
        return;
      }

      try {

        await deleteClient(
          clientToDelete.id
        );

        await loadClients();

        setShowDeleteModal(false);

        setClientToDelete(null);

      } catch (error) {

        console.error(error);

        alert(
          "Failed to delete client"
        );
      }
    };



  return (
    <AuthGuard>


      <main className="min-h-screen bg-slate-100">


        <header className="h-14 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-5">

          <h1 className="text-xl font-bold text-white">
            Tax <span className="text-emerald-500">Vault</span>
          </h1>

          <div className="flex items-center gap-3">

            <span className="text-xs text-slate-300">
              Welcome👋 {userEmail}
            </span>

            <button
              onClick={() =>
                setShowLogoutModal(true)
              }
              className="px-3 py-1 text-sm border border-red-500 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition"
            >
              Logout
            </button>

          </div>

        </header>

        <div className="p-4">

          <div className="grid lg:grid-cols-2 gap-4 mb-4">

            <div className="bg-white border rounded-xl p-4">

              <h2 className="font-semibold mb-3">
                Search Client
              </h2>

              <div className="flex gap-2">

                <input
                  value={searchPan}
                  onChange={(e) =>
                    setSearchPan(
                      e.target.value.toUpperCase()
                    )
                  }
                  placeholder="PAN Number"
                  className="flex-1 border rounded-lg px-3 py-2 text-sm"
                />

              </div>

              {results.length > 0 && (

                <div className="mt-3 space-y-2">

                  {results.map(
                    (client: any) => (

                      <Link
                        key={client.id}
                        href={`/client/${client.id}`}
                        className="block border rounded-lg p-3 hover:bg-slate-50"
                      >
                        <div className="font-medium">
                          {client.name}
                        </div>

                        <div className="text-xs text-slate-500">
                          {client.pan}
                        </div>
                      </Link>

                    )
                  )}

                </div>

              )}

            </div>











            <div className="bg-white border rounded-xl p-4">

              <h2 className="font-semibold mb-3">
                Add Client
              </h2>

              <div className="grid gap-2">

                <input
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  placeholder="Client Name"
                  className="border rounded-lg px-3 py-2 text-sm"
                />

                <input
                  value={pan}
                  onChange={(e) =>
                    setPan(
                      e.target.value.toUpperCase()
                    )
                  }
                  placeholder="PAN Number"
                  className="border rounded-lg px-3 py-2 text-sm"
                />

                <input
                  value={mobile}
                  onChange={(e) =>
                    setMobile(
                      e.target.value
                    )
                  }
                  placeholder="Mobile Number"
                  className="border rounded-lg px-3 py-2 text-sm"
                />

                <button
                  onClick={handleAddClient}
                  disabled={loading}
                  className="bg-emerald-600 text-white py-2 rounded-lg text-sm"
                >
                  {loading
                    ? "Saving..."
                    : "Add Client"}
                </button>

              </div>

            </div>

          </div>









          <div className="bg-white border rounded-xl p-4">

            <div className="flex items-center justify-between mb-4">

              <h2 className="font-semibold text-lg">
                Clients
              </h2>

              <span className="text-sm text-slate-500">
                {filteredClients.length} Clients
              </span>

            </div>

            {filteredClients.length === 0 ? (

              <div className="text-sm text-slate-500">
                No clients found
              </div>

            ) : (

              <div className="grid gap-2">

                {filteredClients.map(
                  (client: any) => (

                    <div
                      key={client.id}
                      className="border border-slate-200 rounded-lg px-4 py-3 hover:border-emerald-400 hover:shadow-sm transition"
                    >

                      <div className="flex items-center justify-between gap-4">

                        <div className="flex items-center gap-3 min-w-0">

                          <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-sm font-semibold text-emerald-700 flex-shrink-0">
                            {client.name?.charAt(0)}
                          </div>

                          <div className="min-w-0">

                            <h3 className="font-medium text-sm text-slate-900 truncate">
                              {client.name}
                            </h3>

                            <p className="text-xs text-slate-500 truncate">
                              {client.pan} • {client.mobile}
                            </p>

                          </div>

                        </div>

                        <div className="flex gap-2 flex-shrink-0">

                          <Link
                            href={`/client/${client.id}`}
                            className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-md transition"
                          >
                            Open
                          </Link>

                          <button
                            onClick={() => {
                              setClientToDelete(client);
                              setShowDeleteModal(true);
                            }}
                            className="text-xs border border-red-300 text-red-600 px-3 py-1.5 rounded-md hover:bg-red-50 transition"
                          >
                            Delete
                          </button>

                        </div>

                      </div>

                    </div>

                  )
                )}

              </div>

            )}

          </div>


          <ConfirmModal
            open={showDeleteModal}
            title="Delete Client"
            message={`Delete ${clientToDelete?.name}? All years and documents will be permanently removed.`}
            requiredPan={clientToDelete?.pan}
            onConfirm={handleDeleteClient}
            onCancel={() => {
              setShowDeleteModal(false);
              setClientToDelete(null);
            }}
          />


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

      </main>

    </AuthGuard>

  );
}
