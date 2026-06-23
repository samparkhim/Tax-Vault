import {
  addDoc,
  collection,
  serverTimestamp,
  query,
  where,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import {
  ref,
  listAll,
  deleteObject,
} from "firebase/storage";


import { db, storage, } from "./firebase";

export const getClientById = async (
  id: string
) => {
const clientRef = doc(
  db,
  "clients",
  id
);

  const snapshot =
    await getDoc(clientRef);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
};

export const addClient = async (
  name: string,
  pan: string,
  mobile: string
) => {
  await addDoc(
    collection(db, "clients"),
    {
      name,
      pan,
      mobile,
      createdAt:
        serverTimestamp(),
    }
  );
};

export const updateClient = async (
  clientId: string,
  name: string,
  pan: string,
  mobile: string
) => {
  await updateDoc(
    doc(
      db,
      "clients",
      clientId
    ),
    {
      name,
      pan,
      mobile,
    }
  );
};

export const searchClientByPAN =
  async (pan: string) => {
    const q = query(
      collection(db, "clients"),
      where(
        "pan",
        "==",
        pan.toUpperCase()
      )
    );

    const snapshot =
      await getDocs(q);

    return snapshot.docs.map(
      (document) => ({
        id: document.id,
        ...document.data(),
      })
    );
  };

export const getAllClients =
  async () => {
    const snapshot =
      await getDocs(
        collection(
          db,
          "clients"
        )
      );

    return snapshot.docs.map(
      (document) => ({
        id: document.id,
        ...document.data(),
      })
    );
  };



  const deleteStorageFolder =
  async (
    folderPath: string
  ) => {

    const folderRef =
      ref(
        storage,
        folderPath
      );

    const result =
      await listAll(
        folderRef
      );

    for (const fileRef of result.items) {

      await deleteObject(
        fileRef
      );
    }

    for (const subFolder of result.prefixes) {

      await deleteStorageFolder(
        subFolder.fullPath
      );
    }
  };





export const deleteClient = async (
  clientId: string
) => {

    try {

  await deleteStorageFolder(
    `clients/${clientId}`
  );

} catch (error) {

  console.error(
    "Storage cleanup failed",
    error
  );
}

  const yearsSnapshot =
    await getDocs(
      collection(
        db,
        "clients",
        clientId,
        "years"
      )
    );

  for (const yearDoc of yearsSnapshot.docs) {

    const yearId =
      yearDoc.id;

    const documentsSnapshot =
      await getDocs(
        collection(
          db,
          "clients",
          clientId,
          "years",
          yearId,
          "documents"
        )
      );

    for (const documentDoc of documentsSnapshot.docs) {

      await deleteDoc(
        doc(
          db,
          "clients",
          clientId,
          "years",
          yearId,
          "documents",
          documentDoc.id
        )
      );
    }

    const otherDocumentsSnapshot =
      await getDocs(
        collection(
          db,
          "clients",
          clientId,
          "years",
          yearId,
          "otherDocuments"
        )
      );

    for (const otherDoc of otherDocumentsSnapshot.docs) {

      await deleteDoc(
        doc(
          db,
          "clients",
          clientId,
          "years",
          yearId,
          "otherDocuments",
          otherDoc.id
        )
      );
    }

    await deleteDoc(
      doc(
        db,
        "clients",
        clientId,
        "years",
        yearId
      )
    );
  }

  await deleteDoc(
    doc(
      db,
      "clients",
      clientId
    )
  );
};





export const panExists = async (
  pan: string
) => {

  const q = query(
    collection(
      db,
      "clients"
    ),
    where(
      "pan",
      "==",
      pan.toUpperCase()
    )
  );

  const snapshot =
    await getDocs(q);

  return !snapshot.empty;
};




export const panExistsForAnotherClient =
  async (
    clientId: string,
    pan: string
  ) => {

    const q = query(
      collection(
        db,
        "clients"
      ),
      where(
        "pan",
        "==",
        pan.toUpperCase()
      )
    );

    const snapshot =
      await getDocs(q);

    return snapshot.docs.some(
      (document) =>
        document.id !== clientId
    );
  };