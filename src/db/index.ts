import PouchDB from "pouchdb-browser";

export interface Counter {
  _id?: string;
  _rev?: string;
  id: number;
  name: string;
  value: number;
  type: "counter";
}
export const db = new PouchDB("app-db");

export class CounterDB {
  static async getAll(): Promise<Counter[]> {
    const result = await db.allDocs<Counter>({
      include_docs: true,
      startkey: "counter_",
      endkey: "counter_\ufff0",
    });
    return result.rows.map((row) => row.doc!);
  }

  static async create(name: string): Promise<Counter> {
    const id = Date.now();
    const counter: Counter = {
      _id: `counter_${id}`,
      id,
      name,
      value: 0,
      type: "counter",
    };

    const result = await db.put(counter);
    return { ...counter, _rev: result.rev };
  }

  static async update(counter: Counter): Promise<Counter> {
    const result = await db.put(counter);
    return { ...counter, _rev: result.rev };
  }

  static async getById(id: number): Promise<Counter | null> {
    try {
      const doc = await db.get<Counter>(`counter_${id}`);
      return doc;
    } catch (error: any) {
      if (error.status === 404) return null;
      throw error;
    }
  }
}
