import React, { useEffect, useState } from "react";
import { IoAddOutline } from "react-icons/io5";
import { RiArrowUpDownLine } from "react-icons/ri";
import { IoFilter } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { CiCalendar } from "react-icons/ci";
import {
  MdOutlineArrowBackIosNew,
  MdOutlineArrowForwardIos,
} from "react-icons/md";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../store/reducers/order";
import { orderListSelector } from "../store/selectors/order";

function OrderList() {
  const dispatch = useDispatch();

  const orderList = useSelector(orderListSelector);

  console.log(orderList);

  useEffect(() => {
    dispatch(fetchOrders());
  }, []);

  const [searchTerm, setSearchTerm] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState("asc");
  const [showFilter, setShowFilter] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");

  const itemsPerPage = 10;

  let filteredData = orderList.filter(
    (item) =>
      item.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.order.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (statusFilter !== "all") {
    filteredData = filteredData.filter((item) => item.status === statusFilter);
  }

  const sortedData = [...filteredData].sort((a, b) => {
    const numA = parseInt(a.order.replace("#CM", ""), 10);
    const numB = parseInt(b.order.replace("#CM", ""), 10);

    if (sortOrder === "asc") return numA - numB;
    if (sortOrder === "desc") return numB - numA;
    return 0;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const ascending = sortOrder === "asc";
  const statusConfig = {
    in_progress: {
      title: "In Progress",
      color: "text-purple-300",
      bgColor: "bg-purple-300",
    },
    complete: {
      title: "Complete",
      color: "text-green-300",
      bgColor: "bg-green-300",
    },
    pending: {
      title: "Pending",
      color: "text-blue-300",
      bgColor: "bg-blue-300",
    },
    approved: {
      title: "Approved",
      color: "text-yellow-300",
      bgColor: "bg-yellow-300",
    },
    rejected: {
      title: "Rejected",
      color: "text-gray-300",
      bgColor: "bg-gray-300",
    },
  };
  return (
    <div className="flex flex-col h-full gap-4 px-5 text-sm border-gray-200 dark:border-gray-700 dark:text-white dark:bg-gray-900 border-x py-7">
      <div className="font-bold">Order List</div>
      <div className="flex items-center justify-between p-2 bg-gray-100 dark:text-white dark:bg-gray-800 rounded-xl">
        <div className="flex items-center gap-5">
          <IoAddOutline size={20} />
          <IoFilter
            size={20}
            className={`cursor-pointer transition-transform duration-300 ease-in-out ${
              showFilter ? "rotate-180" : "rotate-0"
            }`}
            onClick={() => {
              if (showFilter) {
                setStatusFilter("all");
              }
              setShowFilter((prev) => !prev);
            }}
          />

          {showFilter && (
            <select
              className="px-2 py-1 pr-6 border rounded-lg appearance-none dark:bg-gray-800" // pr-6 adds space for the arrow
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">All Status</option>
              <option value="in_progress">In Progress</option>
              <option value="complete">Complete</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          )}

          <RiArrowUpDownLine
            size={20}
            className={`
          transition-transform duration-300 ease-in-out
          ${ascending === null ? "" : ascending ? "rotate-180" : "rotate-0"}
        `}
            onClick={() =>
              setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
            }
          />
        </div>
        <div className="flex items-center p-1 border border-gray-300 rounded-lg dark:border-gray-700 dark:bg-gray-900 bg-gray-50">
          <CiSearch size={18} className="text-gray-400" />
          <input
            className="px-2 bg-gray-100 outline-none dark:bg-gray-900"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); // reset to page 1 on search
            }}
          />
        </div>
      </div>
      <TableContainer
        component={Paper}
        sx={{ backgroundColor: "transparent", boxShadow: "none" }}
        className="bg-white "
      >
        <Table
          aria-label="simple table"
          sx={{ borderCollapse: "separate", tableLayout: "fixed" }}
        >
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: "GrayText" }}>Order ID</TableCell>
              <TableCell align="left" sx={{ color: "GrayText" }}>
                User
              </TableCell>
              <TableCell align="left" sx={{ color: "GrayText" }}>
                Project
              </TableCell>
              <TableCell align="left" sx={{ color: "GrayText" }}>
                Address
              </TableCell>

              <TableCell align="left" sx={{ color: "GrayText" }}>
                Date
              </TableCell>

              <TableCell align="left" sx={{ color: "GrayText" }}>
                Status
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {currentItems.map((row) => {
              const status = statusConfig[row.status];
              return (
                <TableRow key={row.name} sx={{ borderBottom: "none" }}>
                  <TableCell
                    component="th"
                    scope="row"
                    sx={{ borderBottom: "none" }}
                  >
                    <div className="dark:text-white"> {row.order}</div>
                  </TableCell>
                  <TableCell align="left" sx={{ borderBottom: "none" }}>
                    <div className="flex items-center gap-2 dark:text-white">
                      <img
                        src={row.imgUrl}
                        alt=""
                        className="w-6 h-6 rounded-full"
                      />
                      {row.user}
                    </div>
                  </TableCell>
                  <TableCell align="left" sx={{ borderBottom: "none" }}>
                    <div className="dark:text-white"> {row.project}</div>
                  </TableCell>
                  <TableCell align="left" sx={{ borderBottom: "none" }}>
                    <div className="dark:text-white"> {row.address}</div>
                  </TableCell>
                  <TableCell align="left" sx={{ borderBottom: "none" }}>
                    <div className="flex items-center gap-1 dark:text-white">
                      <CiCalendar size={18} /> {row.date}
                    </div>
                  </TableCell>
                  <TableCell align="left" sx={{ borderBottom: "none" }}>
                    <div className={`${status.color}  flex items-center gap-2`}>
                      <div
                        className={`w-1.5 h-1.5 ${status.bgColor} rounded-full`}
                      />
                      {status.title}
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
            {currentItems.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No results found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {currentItems.length === 0 ? null : (
        <div className="flex justify-end mt-4 space-x-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <MdOutlineArrowBackIosNew />
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === i + 1 ? " dark:bg-gray-700 bg-gray-200" : ""
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <MdOutlineArrowForwardIos />
          </button>
        </div>
      )}
    </div>
  );
}

export default OrderList;
