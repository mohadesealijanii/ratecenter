import React, { useEffect, useRef, useState } from "react";
import { DotLoader } from "react-spinners";
import toast, { Toaster } from "react-hot-toast";
import { Pagination, Stack } from "@mui/material";
import { RowDropdown } from "./RowDropdown";
import { useNavigate } from "react-router-dom";
import { LuArrowLeftFromLine } from "react-icons/lu";

interface Paginator {
  pageNumber: string;
  pageSize: string;
  molde: {};
}

interface Column {
  label: string;
}

interface TableProps<T> {
  data: T[];
  columns: Column[];
  title: string;
  paginator: Paginator;
  setPaginator: React.Dispatch<React.SetStateAction<Paginator>>;
  totalData: number;
  loading?: boolean;
  renderRow: (item: T) => React.ReactNode;
  addButton?: React.ReactNode;
  searchField?: React.ReactNode;
  helpButton?: React.ReactNode;
  advancedSearchMode?: boolean;
  advancedSearchComponent?: React.ReactNode;
  customHeaderContent?: React.ReactNode; // 👈 اضافه شد
}

function Table<
  T extends {
    createdDate: IntrinsicAttributes &
      ClassAttributes<HTMLTableRowElement> &
      HTMLAttributes<HTMLTableRowElement>;
    id: string | number;
  }
>({
  data,
  columns,
  title,
  paginator,
  setPaginator,
  totalData,
  loading = false,
  renderRow,
  addButton,
  searchField,
  // helpButton,
  // advancedSearchMode = false,
  // advancedSearchComponent,
  customHeaderContent, // 👈 پراپ جدید
}: TableProps<T>) {
  const totPages = Math.ceil(totalData / paginator.pageSize);
  const thisPage = paginator.pageNumber;

  const [dropdown, setDropdown] = useState(false);
  const [jumpInput, setJumpInput] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handlePageChange = (
    _event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPaginator({ ...paginator, pageNumber: value });
    setJumpInput("");
  };

  const jumpHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    setJumpInput(input);

    if (!input) return;

    let targetPage = Number(input);
    if (targetPage < 1 || targetPage > totPages) {
      toast.error(`Page must be between 1 to ${totPages}`);
      targetPage = 1;
    }

    setPaginator({ ...paginator, pageNumber: targetPage });
  };

  const handleRowsChange = (newRows: number) => {
    setPaginator({ ...paginator, pageSize: newRows, pageNumber: 1 });
    setDropdown(false);
    setJumpInput("");
  };

  const dropdownHandler = () => setDropdown((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navigate = useNavigate();
  const handleBack = () => navigate(-1);

  return (
    <div className="min-h-[calc(100vh-100px)] flex justify-center py-10 px-4 ">
      <div className="relative w-full -mt-10 max-w-6xl bg-white shadow-lg rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-5 bg-gradient-to-r from-blue-200 rounded-t-2xl">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="flex  items-center justify-center w-10 h-10 rounded-full bg-light  hover:bg-blue-500 text-white transition"
            >
              <LuArrowLeftFromLine size={18} />
            </button>
            <h1 className="hidden md:block text-2xl text-rose">{title}</h1>
          </div>

          {customHeaderContent && <div>{customHeaderContent}</div>}
          <div className="flex items-center gap-4">
            {searchField}
            {addButton}
          </div>
        </div>

        {/* Table Content */}
        <div className="p-0 w-full max-h-[calc(100vh-200px)] overflow-y-auto">
          {loading ? (
            <div className="flex justify-center items-center h-120">
              <DotLoader size={40} color="#3772ff" />
            </div>
          ) : (
            <table className="w-full mt-6 table-auto border-collapse">
              <thead>
                <tr className=" bg-white top-0 sticky h-11 z-10">
                  {columns.map((col, idx) => (
                    <th
                      key={idx}
                      className="p-3 font-normal text-start text-sm bg-white text-light sticky top-0 z-10"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.length > 0 ? (
                  data.map((item, idx) => (
                    <tr
                      key={`${item.id}-${idx}`}
                      className={`${
                        idx % 2 === 0 ? "bg-white" : "bg-blue-50"
                      } hover:bg-blue-100 text-sm text-slate-800 font-light transition-colors duration-200`}
                    >
                      {renderRow(item)}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length}>
                      <div className="flex flex-col justify-center items-center h-64">
                        <img
                          src="https://cdn-icons-png.flaticon.com/512/7486/7486809.png"
                          width="156"
                          height="156"
                          alt="Nothing Found"
                        />
                        <p className="text-lg text-gray-500">Nothing Found!</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>

        {/* Paginator */}
        <div className="flex absolute w-full bottom-0 items-center justify-between p-5 border-t border-gray-200 bg-blue-100">
          {/* <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Jump to page:</span>
            <input
              type="number"
              value={jumpInput}
              onChange={jumpHandler}
              className="w-16 px-2 py-1 rounded border border-gray-300 text-sm focus:ring-2 focus:ring-blue-200 outline-none"
            />
          </div>
          <Stack spacing={2}>
            <Pagination
              count={totPages}
              page={thisPage}
              siblingCount={1}
              onChange={handlePageChange}
              shape="rounded"
            />
          </Stack>
          <div ref={dropdownRef} className="relative">
            <button
              onClick={dropdownHandler}
              className="px-3 py-1 border bottom-0 border-gray-300 rounded text-sm bg-white hover:bg-blue-100 transition"
            >
              Rows: {paginator.pageSize}
            </button>
            {dropdown && (
              <div className="absolute botton-0 left-0 bottom-10 z-10">
                <RowDropdown onSelect={handleRowsChange} />
              </div>
            )}
          </div> */}
        </div>
      </div>

      <Toaster />
    </div>
  );
}

export default Table;
