import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

/**
 * Defines the structure for a column in the DataTable.
 * TData is the generic type for the row data (e.g., Customer, User).
 */
export interface ColumnDef<TData> {
  /**
   * A unique key for the column.
   */
  accessorKey: keyof TData | string; // Allow string for nested or custom accessors
  /**
   * The text to display in the header cell.
   */
  header: string;
  /**
   * Optional custom render function for the cell content.
   * If not provided, it defaults to displaying the value directly.
   */
  cell?: (row: TData) => React.ReactNode;
  /**
   * Whether the column is sortable.
   * @default false
   */
  enableSorting?: boolean;
}

// Define sorting state
type SortDirection = 'asc' | 'desc';
interface SortingState {
  key: string;
  direction: SortDirection;
}

interface DataTableProps<TData> {
  /**
   * An array of column definitions.
   */
  columns: ColumnDef<TData>[];
  /**
   * The data array to be displayed.
   */
  data: TData[];
  /**
   * Optional message to show when no data is available.
   */
  noDataMessage?: string;
}

/**
 * A reusable, generic Data Table component.
 * Handles dynamic columns, custom cell rendering, and sorting.
 */
export const DataTable = <TData,>({
  columns,
  data,
  noDataMessage = 'No data available.',
}: DataTableProps<TData>) => {
  const [sorting, setSorting] = useState<SortingState | null>(null);

  /**
   * Handles sorting when a header is clicked.
   */
  const handleSort = (key: string) => {
    setSorting((prev) => {
      // If same key, toggle direction
      if (prev && prev.key === key) {
        return {
          key,
          direction: prev.direction === 'asc' ? 'desc' : 'asc',
        };
      }
      // If new key, default to 'asc'
      return { key, direction: 'asc' };
    });
  };

  /**
   * Sorts the data based on the current sorting state.
   */
  const sortedData = React.useMemo(() => {
    if (!sorting) {
      return data;
    }
    
    // Create a new array to sort
    return [...data].sort((a, b) => {
      // @ts-ignore: Allow dynamic key access
      const valA = a[sorting.key as keyof TData];
      // @ts-ignore: Allow dynamic key access
      const valB = b[sorting.key as keyof TData];

      if (valA < valB) return sorting.direction === 'asc' ? -1 : 1;
      if (valA > valB) return sorting.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sorting]);

  /**
   * Renders the sorting indicator (arrow) in the table header.
   */
  const renderSortArrow = (key: string) => {
    if (!sorting || sorting.key !== key) {
      return null;
    }
    return sorting.direction === 'asc' ? (
      <ArrowUp className="ml-2 h-4 w-4" />
    ) : (
      <ArrowDown className="ml-2 h-4 w-4" />
    );
  };
  
  /**
   * Gets the value for a cell, handling nested accessors (e.g., 'customer.name')
   * This is a simplified accessor logic.
   */
  const getCellValue = (row: TData, accessorKey: string) => {
    // @ts-ignore: Allow dynamic key access
    return row[accessorKey as keyof TData] as string;
  };

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((col) => (
              <TableHead
                key={col.accessorKey as string}
                onClick={() => col.enableSorting && handleSort(col.accessorKey as string)}
                className={cn(col.enableSorting && 'cursor-pointer hover:bg-gray-50')}
              >
                <div className="flex items-center">
                  {col.header}
                  {col.enableSorting && renderSortArrow(col.accessorKey as string)}
                </div>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedData.length > 0 ? (
            sortedData.map((row, rowIndex) => (
              <TableRow key={rowIndex}>
                {columns.map((col) => (
                  <TableCell key={col.accessorKey as string}>
                    {/* Use custom cell render function if provided */}
                    {col.cell
                      ? col.cell(row)
                      : getCellValue(row, col.accessorKey as string)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                {noDataMessage}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

