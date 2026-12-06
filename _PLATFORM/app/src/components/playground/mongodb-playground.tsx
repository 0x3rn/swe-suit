"use client";

import { useState } from "react";
import { Database, Play, RotateCcw } from "lucide-react";
import { createInitialMongoCollections, type MongoCollections } from "@/lib/playground/dummy-databases";
import { executeMongoOperation, type MongoOperation } from "@/lib/playground/mongo-engine";

const MONGO_PRESETS: Array<{ label: string; collection: string; op: MongoOperation; query: string }> = [
  {
    label: "Find Pro/Enterprise Users ($in + $gte)",
    collection: "users",
    op: "find",
    query: JSON.stringify({ plan: { $in: ["pro", "enterprise"] }, score: { $gte: 95 } }, null, 2),
  },
  {
    label: "Aggregate Revenue by User ($match + $group)",
    collection: "orders",
    op: "aggregate",
    query: JSON.stringify(
      [
        { $match: { status: "paid" } },
        { $group: { _id: "$userId", totalCents: { $sum: "$totalCents" }, orderCount: { $sum: 1 } } },
        { $sort: { totalCents: -1 } },
      ],
      null,
      2
    ),
  },
  {
    label: "Insert New Product (insertOne)",
    collection: "products",
    op: "insertOne",
    query: JSON.stringify({ sku: "SSD-NVME", title: "2TB NVMe Drive", category: "Hardware", priceCents: 12900, stock: 25 }, null, 2),
  },
];

export function MongoPlayground() {
  const [collections, setCollections] = useState<MongoCollections>(() => createInitialMongoCollections());
  const [collectionName, setCollectionName] = useState("orders");
  const [operation, setOperation] = useState<MongoOperation>("aggregate");
  const [queryText, setQueryText] = useState(MONGO_PRESETS[1].query);
  const [output, setOutput] = useState<string>("");
  const [meta, setMeta] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  function runMongo() {
    setError(null);
    const res = executeMongoOperation(collections, collectionName, operation, queryText);
    if (!res.ok) {
      setError(res.error);
      setOutput("");
      setMeta("");
      return;
    }
    setCollections(res.nextCollections);
    setOutput(JSON.stringify(res.docs, null, 2));
    setMeta(`db.${res.collection}.${res.operation}(...) · ${res.count} document(s) · ${res.durationMs} ms`);
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 min-h-[600px]">
      <aside className="xl:col-span-3 border-b xl:border-b-0 xl:border-r border-[var(--neutral-200)] bg-white p-4 space-y-4">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)] block">
            Document Collections (mingo)
          </span>
          <div className="space-y-1.5">
            {Object.entries(collections).map(([name, docs]) => (
              <button
                key={name}
                type="button"
                onClick={() => setCollectionName(name)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-[var(--radius-sm)] border text-xs font-mono cursor-pointer ${
                  collectionName === name
                    ? "bg-[var(--accent-100)] border-[var(--accent-600)] text-[var(--accent-600)] font-semibold"
                    : "bg-[var(--neutral-50)] border-[var(--neutral-200)] text-[var(--neutral-700)]"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5" />
                  {name}
                </span>
                <span className="tabular-nums">{docs.length} docs</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)] block">
            Operation
          </label>
          <select
            value={operation}
            onChange={(e) => setOperation(e.target.value as MongoOperation)}
            className="w-full min-h-[38px] px-2.5 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] text-sm font-mono bg-white"
          >
            <option value="find">find(filter)</option>
            <option value="aggregate">aggregate(pipeline)</option>
            <option value="insertOne">insertOne(doc)</option>
            <option value="deleteMany">deleteMany(filter)</option>
          </select>
        </div>
      </aside>

      <div className="xl:col-span-9 flex flex-col bg-[var(--neutral-50)]">
        <div className="border-b border-[var(--neutral-200)] bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {MONGO_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setCollectionName(p.collection);
                  setOperation(p.op);
                  setQueryText(p.query);
                }}
                className="px-2.5 py-1 text-xs font-medium rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-[var(--neutral-50)] hover:border-[var(--accent-600)] text-[var(--neutral-700)] cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCollections(createInitialMongoCollections());
                setOutput("");
                setError(null);
              }}
              className="min-h-[34px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--neutral-700)] border border-[var(--neutral-300)] bg-white hover:bg-[var(--neutral-100)] rounded-[var(--radius-sm)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Collections</span>
            </button>
            <button
              type="button"
              onClick={runMongo}
              className="min-h-[34px] px-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Run Query</span>
            </button>
          </div>
        </div>

        <textarea
          aria-label="MongoDB JSON query editor"
          spellCheck={false}
          value={queryText}
          onChange={(e) => setQueryText(e.target.value)}
          className="w-full min-h-[210px] p-4 bg-[#171614] text-[#f3f1ec] font-mono text-sm leading-relaxed outline-none border-b border-[var(--neutral-200)]"
        />

        <div className="flex-1 p-4 bg-white space-y-2.5">
          {error && (
            <div role="alert" className="rounded-[var(--radius-sm)] border border-[var(--error-border)] bg-[var(--error-bg)] p-3.5 text-xs font-mono text-[var(--error-text)]">
              {error}
            </div>
          )}
          {meta && <p className="text-xs font-mono text-[var(--neutral-600)]">{meta}</p>}
          <pre className="m-0 rounded-[var(--radius-sm)] bg-[var(--neutral-100)] border border-[var(--neutral-200)] p-4 text-xs font-mono text-[var(--neutral-900)] min-h-[160px] max-h-80 overflow-auto whitespace-pre-wrap">
            {output || 'Pick a collection and click "Run Query" to execute MongoDB filters or aggregation pipelines.'}
          </pre>
        </div>
      </div>
    </div>
  );
}
