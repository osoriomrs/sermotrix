"use client";

export default function SortHeader({ label, field, sort, onSort }) {
  const active = sort?.field === field;
  const icon = active ? (sort.direction === "asc" ? "▲" : "▼") : "↕";

  return (
    <button type="button" className={`sort-link ${active ? "active" : ""}`} onClick={() => onSort(field)}>
      <span>{label}</span>
      <span aria-hidden="true">{icon}</span>
    </button>
  );
}

export function nextSort(current, field) {
  if (current.field !== field) return { field, direction: "asc" };
  return { field, direction: current.direction === "asc" ? "desc" : "asc" };
}

export function sortRows(rows, sort, accessors = {}) {
  if (!sort?.field) return rows;
  const getValue = accessors[sort.field] || ((row) => row[sort.field]);
  const direction = sort.direction === "asc" ? 1 : -1;

  return [...rows].sort((a, b) => {
    const left = getValue(a);
    const right = getValue(b);
    const leftNumber = Number(left);
    const rightNumber = Number(right);

    if (!Number.isNaN(leftNumber) && !Number.isNaN(rightNumber)) {
      return (leftNumber - rightNumber) * direction;
    }

    return String(left ?? "").localeCompare(String(right ?? ""), "es", { sensitivity: "base" }) * direction;
  });
}
