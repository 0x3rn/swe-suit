import { Aggregator, find } from "mingo";
import type { AnyObject } from "mingo/types";
import type { MongoCollections } from "./dummy-databases";

export type MongoOperation = "find" | "aggregate" | "insertOne" | "deleteMany";

export interface MongoQueryResult {
  ok: true;
  operation: MongoOperation;
  collection: string;
  count: number;
  docs: unknown[];
  nextCollections: MongoCollections;
  durationMs: number;
}

export interface MongoQueryError {
  ok: false;
  error: string;
}

export function executeMongoOperation(
  collections: MongoCollections,
  collectionName: string,
  operation: MongoOperation,
  rawJson: string
): MongoQueryResult | MongoQueryError {
  const start = performance.now();
  const col = collectionName.trim();
  if (!col) return { ok: false, error: "Select or enter a collection name." };

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson.trim() || (operation === "aggregate" ? "[]" : "{}"));
  } catch (err) {
    return {
      ok: false,
      error: `Invalid JSON: ${err instanceof Error ? err.message : String(err)}`,
    };
  }

  const nextCollections: MongoCollections = {};
  for (const [k, v] of Object.entries(collections)) {
    nextCollections[k] = v.map((doc) => ({ ...doc }));
  }
  const sourceDocs = nextCollections[col] ?? [];

  try {
    if (operation === "find") {
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { ok: false, error: "`find` expects a JSON filter object, e.g. { \"plan\": \"pro\" }." };
      }
      const docs = find(sourceDocs as AnyObject[], parsed as AnyObject).all();
      return {
        ok: true,
        operation,
        collection: col,
        count: docs.length,
        docs,
        nextCollections,
        durationMs: Number((performance.now() - start).toFixed(2)),
      };
    }

    if (operation === "aggregate") {
      if (!Array.isArray(parsed)) {
        return {
          ok: false,
          error: "`aggregate` expects a JSON pipeline array, e.g. [ { \"$match\": { \"status\": \"paid\" } } ].",
        };
      }
      const agg = new Aggregator(parsed as AnyObject[]);
      const docs = agg.run(sourceDocs as AnyObject[]);
      return {
        ok: true,
        operation,
        collection: col,
        count: docs.length,
        docs,
        nextCollections,
        durationMs: Number((performance.now() - start).toFixed(2)),
      };
    }

    if (operation === "insertOne") {
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { ok: false, error: "`insertOne` expects a single JSON document object." };
      }
      const newDoc = {
        _id: `doc_${Date.now()}`,
        ...(parsed as Record<string, unknown>),
      };
      nextCollections[col] = [...sourceDocs, newDoc];
      return {
        ok: true,
        operation,
        collection: col,
        count: 1,
        docs: [{ acknowledged: true, insertedId: newDoc._id, document: newDoc }],
        nextCollections,
        durationMs: Number((performance.now() - start).toFixed(2)),
      };
    }

    // deleteMany
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, error: "`deleteMany` expects a JSON filter object." };
    }
    const matched = new Set(find(sourceDocs as AnyObject[], parsed as AnyObject).all());
    const remaining = sourceDocs.filter((doc) => !matched.has(doc as AnyObject));
    const deletedCount = sourceDocs.length - remaining.length;
    nextCollections[col] = remaining;
    return {
      ok: true,
      operation,
      collection: col,
      count: deletedCount,
      docs: [{ acknowledged: true, deletedCount }],
      nextCollections,
      durationMs: Number((performance.now() - start).toFixed(2)),
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
