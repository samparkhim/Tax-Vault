import {
  addDoc,
  collection,
  serverTimestamp,
  getDocs,
  getDoc,
  doc,
  deleteDoc,
  setDoc,
} from "firebase/firestore";

import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

import { db, storage } from "./firebase";

export const uploadDocumentFile =
  async (
    clientId: string,
    yearId: string,
    type: string,
    file: File
  ) => {
    const fileRef = ref(
      storage,
      `clients/${clientId}/${yearId}/${type}/${file.name}`
    );

    await uploadBytes(
      fileRef,
      file
    );

    return await getDownloadURL(
      fileRef
    );
  };

export const saveDocument =
  async (
    clientId: string,
    yearId: string,
    type: string,
    fileName: string,
    fileUrl: string
  ) => {
    await setDoc(
      doc(
        db,
        "clients",
        clientId,
        "years",
        yearId,
        "documents",
        type
      ),
      {
        type,
        fileName,
        fileUrl,
        updatedAt:
          serverTimestamp(),
      }
    );
  };

export const getDocument =
  async (
    clientId: string,
    yearId: string,
    type: string
  ) => {
    const snapshot =
      await getDoc(
        doc(
          db,
          "clients",
          clientId,
          "years",
          yearId,
          "documents",
          type
        )
      );

    if (!snapshot.exists()) {
      return null;
    }

    return {
      id: snapshot.id,
      ...snapshot.data(),
    };
  };

export const deleteDocument =
  async (
    clientId: string,
    yearId: string,
    documentType: string
  ) => {
    await deleteDoc(
      doc(
        db,
        "clients",
        clientId,
        "years",
        yearId,
        "documents",
        documentType
      )
    );
  };

export const addOtherDocument =
  async (
    clientId: string,
    yearId: string,
    fileName: string,
    fileUrl: string
  ) => {
    await addDoc(
      collection(
        db,
        "clients",
        clientId,
        "years",
        yearId,
        "otherDocuments"
      ),
      {
        fileName,
        fileUrl,
        createdAt:
          serverTimestamp(),
      }
    );
  };

export const getOtherDocuments =
  async (
    clientId: string,
    yearId: string
  ) => {
    const snapshot =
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

    return snapshot.docs.map(
      (document) => ({
        id: document.id,
        ...document.data(),
      })
    );
  };

export const deleteOtherDocument =
  async (
    clientId: string,
    yearId: string,
    docId: string
  ) => {
    await deleteDoc(
      doc(
        db,
        "clients",
        clientId,
        "years",
        yearId,
        "otherDocuments",
        docId
      )
    );
  };