"use client";

import { useMemo, useState } from "react";

type TimestampUnit = "seconds" | "milliseconds";

function formatDateParts(date: Date) {
  return {
    utc: date.toUTCString(),
    iso: date.toISOString(),
    local: date.toLocaleString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "short",
    }),
  };
}

function normalizeDateInput(input: string) {
  if (!input) return null;
  const parsed = new Date(input);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed;
  }
  return null;
}

export function EpochConverter() {
  const [timestampInput, setTimestampInput] = useState("1713521760");
  const [timestampUnit, setTimestampUnit] = useState<TimestampUnit>("seconds");
  const [dateInput, setDateInput] = useState("2026-04-19T19:16");
  const [copyMessage, setCopyMessage] = useState("");

  const timestampResult = useMemo(() => {
    const trimmed = timestampInput.trim();
    if (!trimmed) {
      return { error: "Enter a Unix timestamp in seconds or milliseconds." };
    }

    const numeric = Number(trimmed);
    if (!Number.isFinite(numeric)) {
      return { error: "That value is not a valid number." };
    }

    const epochMs = timestampUnit === "seconds" ? numeric * 1000 : numeric;
    const date = new Date(epochMs);

    if (Number.isNaN(date.getTime())) {
      return { error: "That timestamp is outside the supported date range." };
    }

    return {
      ...formatDateParts(date),
      seconds: Math.floor(epochMs / 1000).toString(),
      milliseconds: Math.trunc(epochMs).toString(),
    };
  }, [timestampInput, timestampUnit]);

  const dateResult = useMemo(() => {
    const parsed = normalizeDateInput(dateInput);
    if (!parsed) {
      return { error: "Choose a valid date and time to generate epoch values." };
    }

    return {
      ...formatDateParts(parsed),
      seconds: Math.floor(parsed.getTime() / 1000).toString(),
      milliseconds: parsed.getTime().toString(),
    };
  }, [dateInput]);

  async function copyText(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyMessage("Copied to clipboard.");
      window.setTimeout(() => setCopyMessage(""), 1800);
    } catch {
      setCopyMessage("Copy failed. You can still select the value manually.");
    }
  }

  return (
    <section className="hero-panel" aria-label="Epoch converter tool">
      <div className="converter-grid">
        <div className="field-grid">
          <div className="field">
            <label htmlFor="timestamp">Unix timestamp</label>
            <input
              id="timestamp"
              inputMode="numeric"
              value={timestampInput}
              onChange={(event) => setTimestampInput(event.target.value)}
              placeholder="1713521760"
            />
            <p className="field-help">Paste a timestamp like 1713521760 or 1713521760000.</p>
          </div>
          <div className="field">
            <label htmlFor="unit">Timestamp unit</label>
            <select
              id="unit"
              value={timestampUnit}
              onChange={(event) => setTimestampUnit(event.target.value as TimestampUnit)}
            >
              <option value="seconds">Seconds</option>
              <option value="milliseconds">Milliseconds</option>
            </select>
            <p className="field-help">Switch units when the date looks far in the future or past.</p>
          </div>
        </div>

        <div className="result-card" aria-live="polite">
          <p className="result-label">Timestamp to date</p>
          {"error" in timestampResult ? (
            <p className="error">{timestampResult.error}</p>
          ) : (
            <>
              <div>
                <p className="result-label">Local time</p>
                <p className="result-value">{timestampResult.local}</p>
              </div>
              <div>
                <p className="result-label">UTC</p>
                <p className="result-value">{timestampResult.utc}</p>
              </div>
              <div>
                <p className="result-label">ISO 8601</p>
                <p className="result-value mono">{timestampResult.iso}</p>
              </div>
            </>
          )}
        </div>

        <div className="field">
          <label htmlFor="date-input">Date to epoch</label>
          <input
            id="date-input"
            type="datetime-local"
            value={dateInput}
            onChange={(event) => setDateInput(event.target.value)}
          />
          <p className="field-help">Use your local timezone. The tool instantly outputs Unix time.</p>
        </div>

        <div className="field-grid">
          <div className="result-card">
            <p className="result-label">Epoch seconds</p>
            <p className="result-value mono">
              {"error" in dateResult ? "-" : dateResult.seconds}
            </p>
            <button
              type="button"
              className="button secondary"
              onClick={() => {
                if (!("error" in dateResult)) {
                  void copyText(dateResult.seconds);
                }
              }}
            >
              Copy seconds
            </button>
          </div>
          <div className="result-card">
            <p className="result-label">Epoch milliseconds</p>
            <p className="result-value mono">
              {"error" in dateResult ? "-" : dateResult.milliseconds}
            </p>
            <button
              type="button"
              className="button secondary"
              onClick={() => {
                if (!("error" in dateResult)) {
                  void copyText(dateResult.milliseconds);
                }
              }}
            >
              Copy milliseconds
            </button>
          </div>
        </div>

        <p className={copyMessage.includes("failed") ? "error" : "success"}>{copyMessage}</p>
      </div>
    </section>
  );
}
