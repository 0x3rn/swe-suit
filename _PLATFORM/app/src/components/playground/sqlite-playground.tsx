"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Database, Play, RotateCcw } from "lucide-react";
import { SQL_DATASETS } from "@/lib/playground/dummy-databases";

interface SqliteDb {
  run: (sql: string) => void;
  exec: (sql: string) => Array<{ columns: string[]; values: unknown[][] }>;
  close: () => void;
}

function loadSqlJsScript(): Promise<void> {
  const src = "https://cdn.jsdelivr.net/npm/sql.js@1.12.0/dist/sql-wasm.js";
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load SQLite engine"));
    document.head.appendChild(script);
  });
}

export function SqlitePlayground() {
  const [datasetId, setDatasetId] = useState(SQL_DATASETS[0].id);
  const dataset = SQL_DATASETS.find((d) => d.id === datasetId) || SQL_DATASETS[0];
  const [sql, setSql] = useState(dataset.samples[0].sqlite);
  const [booting, setBooting] = useState(true);
  const [tables, setTables] = useState<string[]>([]);
  const [result, setResult] = useState<{ columns: string[]; values: unknown[][]; durationMs: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const dbRef = useRef<SqliteDb | null>(null);

  const refreshTables = useCallback(() => {
    if (!dbRef.current) return;
    const res = dbRef.current.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name;");
    const names = res[0]?.values.map((r) => String(r[0])) || [];
    setTables(names);
  }, []);

  const initDb = useCallback(
    async (targetId: string) => {
      setBooting(true);
      setError(null);
      setResult(null);
      const ds = SQL_DATASETS.find((d) => d.id === targetId) || SQL_DATASETS[0];
      try {
        await loadSqlJsScript();
        if (!window.initSqlJs) throw new Error("sql.js unavailable");
        const SQL = await window.initSqlJs({
          locateFile: (file) => `https://cdn.jsdelivr.net/npm/sql.js@1.12.0/dist/${file}`,
        });
        dbRef.current?.close();
        const db = new SQL.Database();
        db.run(ds.sqliteSql);
        dbRef.current = db;
        refreshTables();
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setBooting(false);
      }
    },
    [refreshTables]
  );

  useEffect(() => {
    void initDb(datasetId);
    return () => {
      dbRef.current?.close();
    };
  }, [datasetId, initDb]);

  function runQuery() {
    if (!dbRef.current) return;
    setError(null);
    const t0 = performance.now();
    try {
      const sets = dbRef.current.exec(sql);
      const last = sets[sets.length - 1] || { columns: [], values: [] };
      setResult({ ...last, durationMs: Number((performance.now() - t0).toFixed(2)) });
      refreshTables();
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : String(err));
    }
  }

  return (
    <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 min-h-[600px]">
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
              setSql(nextDs.samples[0].sqlite);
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
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)] block">
            SQLite Tables ({tables.length})
          </span>
          <ul className="list-none p-0 m-0 space-y-1.5">
            {tables.map((t) => (
              <li
                key={t}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-[var(--neutral-50)] text-xs font-mono text-[var(--accent-600)]"
              >
                <Database className="w-3.5 h-3.5" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div className="xl:col-span-9 flex flex-col bg-[var(--neutral-50)]">
        <div className="border-b border-[var(--neutral-200)] bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {dataset.samples.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setSql(s.sqlite)}
                className="px-2.5 py-1 text-xs font-medium rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-[var(--neutral-50)] hover:border-[var(--accent-600)] text-[var(--neutral-700)] cursor-pointer"
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void initDb(datasetId)}
              className="min-h-[34px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--neutral-700)] border border-[var(--neutral-300)] bg-white hover:bg-[var(--neutral-100)] rounded-[var(--radius-sm)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset DB</span>
            </button>
            <button
              type="button"
              disabled={booting}
              onClick={runQuery}
              className="min-h-[34px] px-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{booting ? "Loading SQLite..." : "Run SQLite"}</span>
            </button>
          </div>
        </div>

        <textarea
          aria-label="SQLite query editor"
          spellCheck={false}
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          className="w-full min-h-[210px] p-4 bg-[#171614] text-[#f3f1ec] font-mono text-sm leading-relaxed outline-none border-b border-[var(--neutral-200)]"
        />

        <div className="flex-1 p-4 bg-white overflow-x-auto space-y-3">
          {error && (
            <div role="alert" className="rounded-[var(--radius-sm)] border border-[var(--error-border)] bg-[var(--error-bg)] p-3.5 text-xs font-mono text-[var(--error-text)]">
              SQLite Error: {error}
            </div>
          )}
          {result && result.columns.length > 0 ? (
            <div className="space-y-2">
              <p className="text-xs text-[var(--neutral-600)] tabular-nums">
                Returned <strong>{result.values.length}</strong> row(s) in <strong>{result.durationMs} ms</strong>
              </p>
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
                  {result.values.map((row, idx) => (
                    <tr key={idx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2 font-mono text-[var(--neutral-900)]">
                          {cell === null ? "NULL" : String(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            !error && (
              <p className="text-sm text-[var(--neutral-600)]">
                Run any SQLite query or DDL statement directly in WebAssembly. Click <strong>Run SQLite</strong> to execute.
              </p>
            )
          )}
        </div>
      </div>
    </div>
  );
}
