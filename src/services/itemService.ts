// services/itemService.ts
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  Unsubscribe,
  updateDoc,
} from "firebase/firestore";
import { db } from "../config/firebaseConfig";

export type ItemStatus = "Lost" | "Found";

export interface ItemInput {
  title: string;
  location: string;
  contact: string;
  status: ItemStatus;
}

export interface LostFoundItem extends ItemInput {
  id: string;
  createdAt?: Timestamp | null;
}

const COLLECTION_NAME = "lost_items";
const itemsCollectionRef = collection(db, COLLECTION_NAME);

/**
 * CREATE: Add a new lost/found item to Firestore
 */
export const addItem = async ({
  title,
  location,
  contact,
  status,
}: ItemInput): Promise<string> => {
  const docRef = await addDoc(itemsCollectionRef, {
    title: title.trim(),
    location: location.trim(),
    contact: contact.trim(),
    status: status || "Lost",
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

/**
 * READ (Real-Time): Listen for live updates from Firestore
 */
export const subscribeToItems = (
  onData: (items: LostFoundItem[]) => void,
  onError?: (error: Error) => void
): Unsubscribe => {
  const q = query(itemsCollectionRef, orderBy("createdAt", "desc"));

  return onSnapshot(
    q,
    (snapshot) => {
      const itemsList: LostFoundItem[] = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...(docSnap.data() as Omit<LostFoundItem, "id">),
      }));
      onData(itemsList);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
};

/**
 * UPDATE (Full Edit): Update an existing item's details
 */
export const updateItem = async (
  id: string,
  { title, location, contact, status }: ItemInput
): Promise<void> => {
  const itemDocRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(itemDocRef, {
    title: title.trim(),
    location: location.trim(),
    contact: contact.trim(),
    status,
  });
};

/**
 * UPDATE (Quick Toggle): Switch status between "Lost" and "Found"
 */
export const toggleItemStatus = async (
  id: string,
  currentStatus: ItemStatus
): Promise<void> => {
  const itemDocRef = doc(db, COLLECTION_NAME, id);
  const nextStatus: ItemStatus = currentStatus === "Lost" ? "Found" : "Lost";
  await updateDoc(itemDocRef, {
    status: nextStatus,
  });
};

/**
 * DELETE: Permanently remove an item document from Firestore
 */
export const deleteItem = async (id: string): Promise<void> => {
  const itemDocRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(itemDocRef);
};