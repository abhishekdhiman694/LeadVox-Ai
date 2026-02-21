"use client";

interface Column<T> {
  key: keyof T;
  label: string;
}

export default function DataTable<T extends { id: string }>({
  data,
  columns,
  loading,
}: {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
}) {
  if (loading) {
    return (
      <div className="border border-gray-800 rounded-xl p-6 text-gray-500">
        Loading data...
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-gray-800 rounded-xl">
      <table className="w-full text-sm">
        <thead className="bg-gray-900">
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className="px-4 py-3 text-left text-gray-400"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id} className="border-t border-gray-800">
              {columns.map((col) => (
                <td key={String(col.key)} className="px-4 py-3">
                  {String(row[col.key] ?? "-")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
