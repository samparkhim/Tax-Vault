import {
  addDoc,
  collection,
  serverTimestamp,
  getDocs,
  getDoc,
  doc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "./firebase";

export const addAssessmentYear =
  async (
    clientId: string,
    year: string
  ) => {
    await addDoc(
      collection(
        db,
        "clients",
        clientId,
        "years"
      ),
      {
        year,
        createdAt:
          serverTimestamp(),
      }
    );
  };

export const getAssessmentYears =
  async (
    clientId: string
  ) => {
    const snapshot =
      await getDocs(
        collection(
          db,
          "clients",
          clientId,
          "years"
        )
      );

    return snapshot.docs.map(
      (document) => ({
        id: document.id,
        ...document.data(),
      })
    );
  };

export const getYearById =
  async (
    clientId: string,
    yearId: string
  ) => {
    const ref = doc(
      db,
      "clients",
      clientId,
      "years",
      yearId
    );

    const snapshot =
      await getDoc(ref);

    if (!snapshot.exists()) {
      return null;
    }

    return {
      id: snapshot.id,
      ...snapshot.data(),
    };
  };



export const deleteAssessmentYear =
    async (
        clientId: string,
        yearId: string
    ) => {
        await deleteDoc(
            doc(
                db,
                "clients",
                clientId,
                "years",
                yearId
            )
        );
    };