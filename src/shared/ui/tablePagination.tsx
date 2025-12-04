import { MemberTable } from "@/features/members/ui/memberDataTable";
import { Button } from "@/shared/ui/button";
import { Table } from "@tanstack/react-table";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function TablePagination({ table }: { table: Table<MemberTable> }) {
  const currentPage = table.getState().pagination.pageIndex + 1;
  const pageCount = table.getPageCount();
  const visiblePages = 5;

  let startPage = Math.max(1, currentPage - Math.floor(visiblePages / 2));
  let endPage = Math.min(pageCount, startPage + visiblePages - 1);

  if (endPage - startPage + 1 < visiblePages) {
    startPage = Math.max(1, endPage - visiblePages + 1);
  }

  const handlePreviousPage = () => table.previousPage();
  const handleNextPage = () => () => table.nextPage();

  return (
    <div className="flex items-center justify-center gap-1">
      <button
        onClick={handlePreviousPage}
        disabled={!table.getCanPreviousPage()}
        className="gap-1 px-2 flex text-zinc-300 items-center"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="text-[13px] font-medium">Назад</span>
      </button>

      {startPage > 1 && (
        <>
          <Button
            variant={currentPage === 1 ? "indigo" : "ghost"}
            size="sm"
            onClick={() => table.setPageIndex(0)}
            className="w-8 h-8 p-0"
          >
            1
          </Button>
          {startPage > 2 && <span className="px-2">...</span>}
        </>
      )}

      {Array.from({ length: endPage - startPage + 1 }, (_, i) => (
        <Button
          key={startPage + i}
          variant={currentPage === startPage + i ? "indigo" : "ghost"}
          size="sm"
          onClick={() => table.setPageIndex(startPage + i - 1)}
          className="w-8 h-8 p-0 rounded-full"
        >
          {startPage + i}
        </Button>
      ))}

      {endPage < pageCount && (
        <>
          {endPage < pageCount - 1 && <span className="px-2">...</span>}
          <Button
            variant={currentPage === pageCount ? "indigo" : "ghost"}
            size="sm"
            onClick={() => table.setPageIndex(pageCount - 1)}
            className="w-8 h-8 p-0"
          >
            {pageCount}
          </Button>
        </>
      )}

      <button
        onClick={handleNextPage}
        disabled={!table.getCanNextPage()}
        className="gap-1 px-2 flex text-zinc-300 items-center"
      >
        <span className="text-[13px] font-medium">Далее</span>
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
