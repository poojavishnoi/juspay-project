import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

import React from "react";

function TopSellingTableComponent() {
  const rows = [
    {
      name: "ASOS Ridley High Waist",
      price: "$79.49",
      quantity: 82,
      amount: "$6,518.18",
    },
    {
      name: "Marco Lightweight Shirt",
      price: "$128.50",
      quantity: 37,
      amount: "$4,754.50",
    },
    {
      name: "Half Sleeve  Shirt",
      price: "$39.99",
      quantity: 64,
      amount: "$2,559.36",
    },
    {
      name: "Lightweight Jacket",
      price: "$20.00",
      quantity: 184,
      amount: "$3,680.00",
    },
    { name: "Marco Shoes", price: "$79.49", quantity: 64, amount: "$1,965.81" },
  ];
  return (
    <div className="w-3/4 p-6 rounded-lg dark:bg-gray-900 dark:text-white bg-slate-50 ">
      <div className="font-bold">Total Selling Products</div>
      <div>
        <TableContainer
          component={Paper}
          sx={{ backgroundColor: "transparent", boxShadow: "none" }}
        >
          <Table aria-label="simple table" sx={{ borderCollapse: "separate" }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "GrayText" }}>Name</TableCell>
                <TableCell align="right" sx={{ color: "GrayText" }}>
                  Price
                </TableCell>
                <TableCell align="right" sx={{ color: "GrayText" }}>
                  Quantity
                </TableCell>
                <TableCell align="right" sx={{ color: "GrayText" }}>
                  Amount
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.name} sx={{ borderBottom: "none" }}>
                  <TableCell
                    component="th"
                    scope="row"
                    sx={{ borderBottom: "none" }}
                  >
                    <div className="dark:text-white"> {row.name}</div>
                  </TableCell>
                  <TableCell align="right" sx={{ borderBottom: "none" }}>
                    <div className="dark:text-white"> {row.price}</div>
                  </TableCell>
                  <TableCell align="right" sx={{ borderBottom: "none" }}>
                    <div className="dark:text-white"> {row.quantity}</div>
                  </TableCell>
                  <TableCell align="right" sx={{ borderBottom: "none" }}>
                    <div className="dark:text-white"> {row.amount}</div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
}

export default TopSellingTableComponent;
