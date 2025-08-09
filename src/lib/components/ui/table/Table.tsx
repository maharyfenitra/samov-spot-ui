"use client"
import React from 'react';
import styles from './Table.module.css';

export interface ColumnDefinition<T> {
  key: string;
  header: string;
  render: (item: T) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: string;
}

interface TableProps<T> {
  columns: ColumnDefinition<T>[];
  data: T[];
  rowVariant?: (item: T) => 'default' | 'trading' | 'crypto' | 'ai';
  rowState?: (item: T) => 'default' | 'positive' | 'negative' | 'highlight';
  className?: string;
  emptyMessage?: string;
  gridEffect?: boolean;
}

export const Table = <T,>({
  columns,
  data,
  rowVariant = () => 'default',
  rowState = () => 'default',
  className = '',
  emptyMessage = 'No data available."',
  gridEffect = false,
}: TableProps<T>) => {
  return (
    <div className={`${styles.tableContainer} ${className}`}>
      <table className={`${styles.table} ${gridEffect ? styles.tableGrid : ''}`}>
        <thead className={styles.tableHeader}>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={styles.tableHeaderCell}
                style={{
                  textAlign: column.align || 'left',
                  width: column.width || 'auto'
                }}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((item, index) => {
              const variant = rowVariant(item);
              const state = rowState(item);

              return (
                <tr
                  key={index}
                  className={`
                    ${styles.tableRow}
                    ${variant !== 'default' ? styles[`row${variant.charAt(0).toUpperCase() + variant.slice(1)}`] : ''}
                    ${state !== 'default' ? styles[`row${state.charAt(0).toUpperCase() + state.slice(1)}`] : ''}
                  `}
                >
                  {columns.map((column) => (<td
                    key={`${index}-${column.key}`}
                    className={styles.tableCell}
                    style={{ textAlign: column.align || 'left' }}
                  >
                    {column.render(item)}
                  </td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={columns.length} className={styles.tableCell} style={{ textAlign: 'center' }}>
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
