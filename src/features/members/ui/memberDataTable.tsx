import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown, MoreVertical } from "lucide-react";
import { Checkbox } from "@/shared/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdownMenu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import { SearchInput } from "@/shared/ui/searchInput";
import { Separator } from "@/shared/ui/separator";
import { cn } from "@/shared";
import { IMember, IServerDto } from "@/entities/server/types/types";
import { TablePagination } from "@/shared/ui/tablePagination";
import { ICurrentUser } from "@/entities/user/types";
import { useDeleteMember } from "../hooks/useDeleteMember";
import { ServerMemberCard } from "@/features/server/ui/serverMemberCard";
import { formatDateDifference } from "@/shared/libs/utils/formatDate";

export type MemberTable = {
  id: string;
  username: string;
  joinedAt: string;
  userId: string;
};

interface IMemberDataTable {
  members: Array<IMember>;
  server: IServerDto;
  currentUser: ICurrentUser;
}

export const DataTableDemo: React.FC<IMemberDataTable> = ({
  server,
  members,
  currentUser,
}) => {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const { mutate: deleteMember } = useDeleteMember({ serverId: server.id });

  const columns: ColumnDef<MemberTable>[] = [
    {
      id: "select",
      header: ({ table }) => {
        return (
          <Checkbox
            checked={table
              .getRowModel()
              .rows.filter((row) => row.original.userId !== currentUser.id)
              .every((row) => row.getIsSelected())}
            onCheckedChange={(value) => {
              const rows = table.getRowModel().rows;
              const isSelectAll = !!value;

              if (isSelectAll) {
                rows.forEach((row) => {
                  if (row.original.userId !== currentUser.id) {
                    row.toggleSelected(true, { selectChildren: false });
                  }
                });
              } else {
                table.toggleAllRowsSelected(false);
              }
            }}
            aria-label="Select all"
          />
        );
      },
      cell: ({ row }) => {
        const member = row.original;
        return (
          <Checkbox
            disabled={member.userId === currentUser.id}
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        );
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "username",
      header: () => (
        <div className="text-start uppercase font-semibold text-xs">Имя</div>
      ),
      cell: ({ row }) => {
        const member = row.original;
        return <ServerMemberCard member={member as unknown as IMember} />;
      },
    },
    {
      accessorKey: "joinedAt",
      header: ({ column }) => {
        return (
          <button
            className="uppercase font-semibold text-xs"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Дата вступления
          </button>
        );
      },
      cell: ({ row }) => {
        return (
          <div className="lowercase">
            {formatDateDifference(row.getValue("joinedAt"))}
          </div>
        );
      },
    },
    {
      accessorKey: "roles",
      header: () => (
        <div className="text-start uppercase font-semibold text-xs">Роли</div>
      ),
      cell: ({ row }) => {
        const roles: IMember["roles"] = row.getValue("roles");
        return (
          <div className="text-start lowercase">
            {roles.map((role) => (
              <p key={role.id}>{role.name}</p>
            ))}
          </div>
        );
      },
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const member = row.original as unknown as IMember;

        const handleDeleteMember = () => deleteMember({ memberId: member.id });

        return (
          <DropdownMenu>
            <DropdownMenuTrigger
              asChild
              disabled={member.userId === currentUser.id}
            >
              <button>
                <span className="sr-only">Open menu</span>
                <MoreVertical className="h-5 w-5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="text-zinc-300 font-medium w-[200px] rounded-lg p-1"
            >
              <DropdownMenuItem className="p-2 px-3 cursor-pointer text-[13px]">
                Профиль
              </DropdownMenuItem>
              <DropdownMenuItem className="p-2 px-3 cursor-pointer text-[13px]">
                Написать сообщение
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="p-2 px-3 focus:bg-rose-600/20 text-rose-600 transition-colors cursor-pointer text-[13px]">
                Заблокировать
              </DropdownMenuItem>
              <DropdownMenuItem
                className="p-2 px-3 focus:bg-rose-600/20 text-rose-600 transition-colors cursor-pointer text-[13px]"
                onClick={handleDeleteMember}
              >
                Выгнать {member.nick || member.user.username}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const table = useReactTable({
    data: members as unknown as MemberTable[],
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full bg-gray-mode-100 rounded-xl max-w-[1070px]">
      <div className="flex justify-between items-center px-4 py-2">
        <h2 className="w-full text-zinc-300 font-semibold text-sm">
          Недавние участники
        </h2>
        <section className="flex items-center justify-end w-full space-x-2">
          <SearchInput
            placeholder="Поиск по имени..."
            value={
              (table.getColumn("username")?.getFilterValue() as string) ?? ""
            }
            onChange={(event) =>
              table.getColumn("username")?.setFilterValue(event.target.value)
            }
          />
          <div>
            <button className="flex items-center space-x-1 rounded-lg text-zinc-300 text-[13px] p-2 px-4 hover:bg-zinc-800 font-medium bg-gray-mode-200">
              <ArrowUpDown className="w-4 h-4" />
              <span>Сортировать</span>
            </button>
          </div>
        </section>
      </div>
      <Separator className="bg-zinc-700" />
      <div className="rounded-md">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className="border-b border-black shadow-sm"
              >
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} className="text-zinc-300">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={cn(
                        "text-zinc-300 ",
                        cell.column.id === "actions" && "text-end"
                      )}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-zinc-300"
                >
                  Нет результатов
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 p-4">
        <div className="flex-1 text-sm text-zinc-300">
          Выбрано: {table.getFilteredSelectedRowModel().rows.length} из{" "}
          {table.getFilteredRowModel().rows.length} строк
        </div>
        <TablePagination table={table} />
      </div>
    </div>
  );
};
