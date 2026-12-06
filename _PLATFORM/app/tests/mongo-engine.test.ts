import { describe, expect, it } from "vitest";
import { createInitialMongoCollections } from "@/lib/playground/dummy-databases";
import { executeMongoOperation } from "@/lib/playground/mongo-engine";

describe("In-Browser MongoDB (mingo) Playground Engine", () => {
  it("runs MongoDB find queries with comparison operators", () => {
    const cols = createInitialMongoCollections();
    const res = executeMongoOperation(cols, "users", "find", JSON.stringify({ score: { $gte: 96 } }));
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.count).toBe(3);
    }
  });

  it("runs MongoDB aggregation pipelines ($match + $group + $sort)", () => {
    const cols = createInitialMongoCollections();
    const pipeline = [
      { $match: { status: "paid" } },
      { $group: { _id: "$userId", totalCents: { $sum: "$totalCents" }, orders: { $sum: 1 } } },
      { $sort: { totalCents: -1 } },
    ];
    const res = executeMongoOperation(cols, "orders", "aggregate", JSON.stringify(pipeline));
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.docs).toEqual([
        { _id: "u2", totalCents: 45500, orders: 1 },
        { _id: "u1", totalCents: 24900, orders: 2 },
      ]);
    }
  });

  it("inserts and deletes documents immutably and rejects malformed JSON cleanly", () => {
    const cols = createInitialMongoCollections();
    const ins = executeMongoOperation(cols, "products", "insertOne", JSON.stringify({ sku: "NEW-1", priceCents: 1200 }));
    expect(ins.ok).toBe(true);
    if (ins.ok) {
      expect(ins.nextCollections.products.length).toBe(cols.products.length + 1);
      const del = executeMongoOperation(ins.nextCollections, "products", "deleteMany", JSON.stringify({ sku: "NEW-1" }));
      expect(del.ok).toBe(true);
      if (del.ok) expect(del.nextCollections.products.length).toBe(cols.products.length);
    }

    const bad = executeMongoOperation(cols, "users", "find", "{ bad json");
    expect(bad.ok).toBe(false);
  });
});
