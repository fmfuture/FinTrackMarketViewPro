import { randomUUID } from "crypto";

export interface IStorage {
  // Storage methods will be implemented when backend is built
}

export class MemStorage implements IStorage {
  constructor() {
    // In-memory storage initialization
  }
}

export const storage = new MemStorage();
