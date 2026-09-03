import type { Table as TanstackTable } from "@tanstack/react-table";
import type React from "react";

export type HeadlessTableSize = "sm" | "md" | "lg";

export interface HeadlessTableProps<TRow> {
  /** Instância pronta de `useReactTable()` — todo estado (sort/filter/paginação/seleção/
   *  visibilidade) mora nela, controlado pelo consumidor. Este componente é 100% apresentacional. */
  table: TanstackTable<TRow>;
  emptyMessage?: string;
  /** Renderiza uma barra de ação acima da tabela quando há linhas selecionadas. */
  actionBar?: (selectedRowIds: string[]) => React.ReactNode;
  onRowClick?: (row: TRow) => void;
  stickyHeader?: boolean;
  striped?: boolean;
  size?: HeadlessTableSize;
  /** Esconde o dropdown de visibilidade de coluna mesmo se houver colunas escondíveis. */
  hideViewOptions?: boolean;
  pageSizeOptions?: number[];
  className?: string;
  style?: React.CSSProperties;
}
