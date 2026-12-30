import React from "react";
import rawMatrixData from "@/static_data/matixData.json"
import styles from "./matrixdata.module.css";

type MatrixColumnKey = "x1" | "x2" | "x3" | "x4" | "x5";

interface MatrixHeader {
  key: MatrixColumnKey;
  label: string;
}

interface MatrixRow {
  id: string;
  description: string;
  values: Record<MatrixColumnKey, string | number | null>;
}

interface MatrixData {
  cornerLabel: string;
  headers: MatrixHeader[];
  rows: MatrixRow[];
}

const matrixData = rawMatrixData as MatrixData;

export default function MatrixTable() {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.matrixTable}>
        <thead>
          <tr>
            <th className={styles.descriptionCol}>
              {matrixData.cornerLabel}
            </th>
            {matrixData.headers.map((header) => (
              <th key={header.key}>{header.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrixData.rows.map((row) => (
            <tr key={row.id}>
              <td className={styles.descriptionCol}>{row.description}</td>
              {matrixData.headers.map((header) => (
                <td key={`${row.id}-${header.key}`}>
                  {row.values[header.key] ?? "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
