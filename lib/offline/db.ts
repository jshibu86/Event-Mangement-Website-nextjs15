import Dexie, { type Table } from "dexie";

export interface OutboxItem {
  id?: number;
  clientId: string;
  payload: { name: string; email: string; phone?: string; message: string };
  status: "pending" | "failed";
  attempts: number;
  createdAt: number;
}

class OfflineDB extends Dexie {
  outbox!: Table<OutboxItem, number>;
  constructor() {
    super("festiva-offline");
    this.version(1).stores({
      outbox: "++id, &clientId, status, createdAt",
    });
  }
}

export const db = new OfflineDB();
