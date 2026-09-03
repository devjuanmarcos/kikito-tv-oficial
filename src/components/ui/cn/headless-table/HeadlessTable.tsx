"use client";
/**
 * HeadlessTable — casca visual da `Table` CN pra uma instância JÁ PRONTA de
 * `useReactTable()` (`@tanstack/react-table`). Equivalente ao `Data Table`
 * do shadcn/ui (gap real achado na varredura de 2026-09-03) — a origem
 * shadcn É esse padrão: componente 100% apresentacional, todo estado
 * (sort/filtro/paginação/seleção/visibilidade de coluna) mora na instância
 * `table`, controlada pelo consumidor via `columns`/`state` do próprio
 * `useReactTable()`.
 *
 * Decisão novo-vs-variant vs. `cn/table`'s `DataTable` (já existente, variant
 * "table" por padrão): aquele é CONFIG-DRIVEN — recebe `columns: ColumnDef[]`
 * + `data: TRow[]` como dado puro, e todo sort/filtro/paginação/seleção é
 * gerenciado internamente (useState). Funcionalmente cobre o mesmo objetivo
 * (tabela com sort/filtro/paginação/seleção), mas é uma ferramenta
 * genuinamente diferente: não dá pra virar variant porque a ORIGEM DA
 * VERDADE do estado é oposta (interna vs. instância externa) — um consumidor
 * que já usa `@tanstack/react-table` no resto do app (column pinning/
 * resizing, grouping, faceted unique values, virtualização via
 * `@tanstack/react-virtual`, já dependência do projeto) não consegue plugar
 * nada disso num componente que gerencia o próprio estado. Por isso NÃO
 * chama-se `DataTable` (nome já ocupado pelo componente de `cn/table`) —
 * `HeadlessTable` nomeia exatamente o que é: a versão headless.
 *
 * Reaproveita 100% os primitivos JÁ EXPORTADOS de `cn/table` (nenhuma linha
 * de `<table>`/`<th>`/`<td>` reimplementada aqui): `Table`, `TableHead`,
 * `TableBody`, `TableRow`, `TableCell`, `TableHeadCell` (sort automático,
 * mesmo ícone/aria-sort da `DataTable` declarativa) e `TableViewOptions`
 * (dropdown de visibilidade de coluna, exportado de `cn/table` justamente
 * pra este reuso). `@tanstack/react-table` fica isolado NESTE componente
 * (dependência própria, registrada só no manifesto de `headless-table`) —
 * colocar isso dentro de `cn/table/Table.tsx` obrigaria QUALQUER consumidor
 * da `DataTable` declarativa (`npx kikitocn add table`) a instalar
 * `@tanstack/react-table` mesmo sem usar o modo headless.
 *
 * Sem `motion`: puramente uma casca de renderização em cima de dado externo,
 * nenhuma entrada/saída de conteúdo pra animar.
 */
import { flexRender } from "@tanstack/react-table";

import { Pagination } from "@/components/ui/cn/pagination/Pagination";
import { Select } from "@/components/ui/cn/select/Select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
  TableViewOptions,
} from "@/components/ui/cn/table";
import { cn } from "@/lib/utils";

import type { HeadlessTableProps, HeadlessTableSize } from "./headless-table.types";

const EmptyIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-8 h-8"
    aria-hidden="true"
  >
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

const TD_SIZE: Record<HeadlessTableSize, string> = {
  sm: "px-3 py-2",
  md: "px-[14px] py-3",
  lg: "px-4 py-[14px]",
};

export function HeadlessTable<TRow>({
  table,
  emptyMessage = "No results found.",
  actionBar,
  onRowClick,
  stickyHeader = false,
  striped = false,
  size = "md",
  hideViewOptions = false,
  pageSizeOptions = [10, 20, 30, 50],
  className,
  style,
}: HeadlessTableProps<TRow>) {
  const hideableColumns = table.getAllLeafColumns().filter((c) => c.getCanHide());
  const hiddenSet = new Set(hideableColumns.filter((c) => !c.getIsVisible()).map((c) => c.id));

  const rows = table.getRowModel().rows;
  const selectedRows = table.getFilteredSelectedRowModel().rows;
  const { pageIndex, pageSize } = table.getState().pagination;
  const totalRows = table.getFilteredRowModel().rows.length;

  return (
    // gap-[10px]: sem match exato na escala de spacing -- mesmo valor da DataTable declarativa
    <div className={cn("flex flex-col gap-[10px] w-full", className)} style={style}>
      {!hideViewOptions && hideableColumns.length > 0 && (
        <div className="flex items-center justify-end">
          <TableViewOptions
            columns={hideableColumns.map((c) => ({
              key: c.id,
              header: String(c.columnDef.meta?.label ?? c.id),
            }))}
            hidden={hiddenSet}
            onToggle={(key) => table.getColumn(key)?.toggleVisibility()}
          />
        </div>
      )}

      {selectedRows.length > 0 && actionBar && (
        <div
          // px-[14px]/py-[10px]: sem match exato na escala de spacing -- mesmo valor da DataTable declarativa
          className="flex items-center gap-(--spacing-md) px-[14px] py-[10px] rounded-(--radius-md) text-body-callout border"
          style={{
            background: "color-mix(in oklch, var(--ks-primary) 10%, var(--ks-lacquer-raised))",
            borderColor: "color-mix(in oklch, var(--ks-primary) 30%, transparent)",
          }}
        >
          <span className="font-semibold text-patina flex-1">{selectedRows.length} selected</span>
          {actionBar(selectedRows.map((r) => r.id))}
        </div>
      )}

      <Table striped={striped} size={size}>
        <TableHead sticky={stickyHeader}>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHeadCell
                  key={header.id}
                  colSpan={header.colSpan}
                  sortable={header.column.getCanSort()}
                  sorted={(header.column.getIsSorted() || null) as "asc" | "desc" | null}
                  onSort={header.column.getToggleSortingHandler() as () => void}
                >
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHeadCell>
              ))}
            </tr>
          ))}
        </TableHead>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={table.getAllLeafColumns().length}>
                <div className="flex flex-col items-center justify-center gap-(--spacing-sm) py-(--spacing-3xl) px-(--spacing-lg) text-faint text-body-callout text-center">
                  <span className="opacity-35">
                    <EmptyIcon />
                  </span>
                  {emptyMessage}
                </div>
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow
                key={row.id}
                selected={row.getIsSelected()}
                onClick={onRowClick ? () => onRowClick(row.original) : undefined}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className={TD_SIZE[size]}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <div className="flex items-center gap-(--spacing-md) flex-wrap">
        <Pagination
          page={pageIndex}
          totalPages={Math.max(1, table.getPageCount())}
          onChange={(p) => table.setPageIndex(p)}
          totalItems={totalRows}
          pageSize={pageSize}
          size="sm"
          className="flex-1"
        />
        <div className="flex items-center gap-(--spacing-sm) text-body-callout text-faint shrink-0">
          <span>Rows per page</span>
          <Select
            size="sm"
            value={String(pageSize)}
            options={pageSizeOptions.map((s) => ({ value: String(s), label: String(s) }))}
            onChange={(v) => {
              table.setPageSize(Number(v));
              table.setPageIndex(0);
            }}
            className="w-20"
          />
        </div>
      </div>
    </div>
  );
}
