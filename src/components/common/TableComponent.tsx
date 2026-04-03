import React from 'react';

export const TableComponent = ({ headers, data }: { headers: string[], data: any[][] }) => (
  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr className="bg-gray-100">
          {headers.map(h => <th key={h} className="border p-2 text-left">{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} className="border-b">
            {row.map((cell, j) => <td key={j} className="border p-2">{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
