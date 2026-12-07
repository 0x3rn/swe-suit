"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Database, Play, RotateCcw } from "lucide-react";
import { SQL_DATASETS } from "@/lib/playground/dummy-databases";

interface SchemaTable {
  name: string;
  columns: string[];
}

interface QueryOutput {
  columns: string[];
  rows: Record<string, unknown>[];
  affectedRows?: number;
  durationMs: number;
}

export function PostgresPlayground() {
  const [datasetId, setDatasetId] = useState(SQL_DATASETS[0].id);
  const dataset = SQL_DATASETS.find((d) => d.id === datasetId) || SQL_DATASETS[0];
  const [sql, setSql] = useState(dataset.samples[0].pg);
  const [booting, setBooting] = useState(true);
  const [running, setRunning] = useState(false);
  const [schema, setSchema] = useState<SchemaTable[]>([]);
  const [result, setResult] = useState<QueryOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const pgRef = useRef<{
    exec: (q: string) => Promise<Array<{ fields: Array<{ name: string }>; rows: Record<string, unknown>[]; affectedRows?: number }>>;
    query: (q: string) => Promise<{ rows: Record<string, unknown>[] }>;
    close: () => Promise<void>;
  } | null>(null);

  const loadSchema = useCallback(async () => {
    if (!pgRef.current) return;
    const res = await pgRef.current.query(
      "SELECT table_name, column_name, data_type FROM information_schema.columns WHERE table_schema = 'public' ORDER BY table_name, ordinal_position;"
    );
    const map = new Map<string, string[]>();
    for (const row of res.rows) {
      const t = String(row.table_name);
      const col = `${row.column_name} (${row.data_type})`;
      map.set(t, [...(map.get(t) || []), col]);
    }
    setSchema(Array.from(map.entries()).map(([name, columns]) => ({ name, columns })));
  }, []);

  const initDatabase = useCallback(
    async (targetDatasetId: string) => {
      setBooting(true);
      setError(null);
      setResult(null);
      const ds = SQL_DATASETS.find((d) => d.id === targetDatasetId) || SQL_DATASETS[0];
      try {
        if (pgRef.current) {
          await pgRef.current.close().catch(() => {});
          pgRef.current = null;
        }
        const { PGlite } = await import("@electric-sql/pglite");
        const db = new PGlite();
        await db.exec(ds.pgSql);
        pgRef.current = db as unknown as typeof pgRef.current;
        await loadSchema();
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setBooting(false);
      }
    },
    [loadSchema]
  );

  useEffect(() => {
    void initDatabase(datasetId);
    return () => {
      void pgRef.current?.close().catch(() => {});
    };
  }, [datasetId, initDatabase]);

  async function runQuery(customSql?: string) {
    if (!pgRef.current) return;
    const statement = (customSql ?? sql).trim();
    if (!statement) return;
    setRunning(true);
    setError(null);
    const t0 = performance.now();
    try {
      const results = await pgRef.current.exec(statement);
      const last = results[results.length - 1];
      const columns = last ? last.fields.map((f) => f.name) : [];
      setResult({
        columns,
        rows: last ? last.rows : [],
        affectedRows: last?.affectedRows,
        durationMs: Number((performance.now() - t0).toFixed(2)),
      });
      await loadSchema();
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 min-h-[640px]">
      {/* Schema Sidebar */}
      <aside className="xl:col-span-3 border-b xl:border-b-0 xl:border-r border-[var(--neutral-200)] bg-white p-4 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)] block">
            Sample Dataset
          </label>
          <select
            value={datasetId}
            onChange={(e) => {
              const nextId = e.target.value;
              const nextDs = SQL_DATASETS.find((d) => d.id === nextId) || SQL_DATASETS[0];
              setDatasetId(nextId);
              setSql(nextDs.samples[0].pg);
            }}
            className="w-full min-h-[38px] px-2.5 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] text-sm bg-white"
          >
            {SQL_DATASETS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)]">
              Live PostgreSQL Tables
            </span>
            <span className="text-[11px] font-mono text-[var(--success-text)]">
              {booting ? "Starting..." : "Runs in your browser"}
            </span>
          </div>
          <div className="space-y-2">
            {schema.map((tbl) => (
              <div
                key={tbl.name}
                className="rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-[var(--neutral-50)] p-2.5 space-y-1"
              >
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent-600)]">
                  <Database className="w-3.5 h-3.5" />
                  <span>{tbl.name}</span>
                </div>
                <ul className="list-none p-0 m-0 space-y-0.5 text-[11px] font-mono text-[var(--neutral-600)]">
                  {tbl.columns.map((c) => (
                    <li key={c} className="truncate">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Query Editor & Results */}
      <div className="xl:col-span-9 flex flex-col bg-[var(--neutral-50)]">
        <div className="border-b border-[var(--neutral-200)] bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {dataset.samples.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setSql(s.pg)}
                className="px-2.5 py-1 text-xs font-medium rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-[var(--neutral-50)] hover:border-[var(--accent-600)] text-[var(--neutral-700)] cursor-pointer"
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void initDatabase(datasetId)}
              disabled={booting}
              className="min-h-[34px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--neutral-700)] border border-[var(--neutral-300)] bg-white hover:bg-[var(--neutral-100)] rounded-[var(--radius-sm)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset DB</span>
            </button>
            <button
              type="button"
              disabled={booting || running}
              onClick={() => void runQuery()}
              className="min-h-[34px] px-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] disabled:opacity-60 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{booting ? "Starting PostgreSQL..." : running ? "Running..." : "Run PostgreSQL"}</span>
            </button>
          </div>
        </div>

        <textarea
          aria-label="PostgreSQL query editor"
          spellCheck={false}
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
              e.preventDefault();
              void runQuery();
            }
          }}
          className="w-full min-h-[210px] p-4 bg-[#171614] text-[#f3f1ec] font-mono text-sm leading-relaxed outline-none border-b border-[var(--neutral-200)]"
        />

        <div className="flex-1 p-4 bg-white overflow-x-auto space-y-3">
          {error && (
            <div role="alert" className="rounded-[var(--radius-sm)] border border-[var(--error-border)] bg-[var(--error-bg)] p-3.5 text-xs font-mono text-[var(--error-text)]">
              PostgreSQL Error: {error}
            </div>
          )}

          {result ? (
            <div className="space-y-2.5">
              <p className="text-xs text-[var(--neutral-600)] tabular-nums">
                Returned <strong>{result.rows.length}</strong> row(s) in <strong>{result.durationMs} ms</strong>
                {typeof result.affectedRows === "number" ? ` · affected: ${result.affectedRows}` : ""}
              </p>
              {result.columns.length > 0 ? (
                <table className="w-full text-xs border border-[var(--neutral-200)] rounded-[var(--radius-sm)] overflow-hidden">
                  <thead className="bg-[var(--neutral-100)] text-left">
                    <tr>
                      {result.columns.map((c) => (
                        <th key={c} className="px-3 py-2 font-mono font-semibold text-[var(--neutral-800)]">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--neutral-200)]">
                    {result.rows.map((r, i) => (
                      <tr key={i}>
                        {result.columns.map((c) => {
                          const val = r[c];
                          const display =
                            val === null || val === undefined
                              ? "NULL"
                              : typeof val === "object"
                                ? JSON.stringify(val)
                                : String(val);
                          return (
                            <td key={c} className="px-3 py-2 font-mono text-[var(--neutral-900)]">
                              {display}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-xs font-mono text-[var(--success-text)]">Statement executed cleanly.</p>
              )}
            </div>
          ) : (
            !error && (
              <p className="text-sm text-[var(--neutral-600)]">
                Write any real PostgreSQL query (including <code>JSONB</code>, <code>CTE</code>, <code>CREATE TABLE</code>,{" "}
                <code>INSERT ... RETURNING</code>, or <code>EXPLAIN ANALYZE</code>) and click <strong>Run PostgreSQL</strong> (or press{" "}
                <code>Ctrl+Enter</code>).
              </p>
            )
          )}
        </div>
      </div>
    </div>
  );
}
