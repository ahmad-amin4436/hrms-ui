"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Pencil, Trash2, Eye, Plus } from "lucide-react";
import Link from "next/link";
type Employee = {
  id: number;
  name: string;
  email: string;
  department: string;
};

export default function EmployeeTable() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // fetch employees (simulate server-side pagination)
  useEffect(() => {
    fetch(`/api/employees?page=${page}&search=${search}`)
      .then((res) => res.json())
      .then((data) => {
        setEmployees(data.employees);
        setTotalPages(data.totalPages);
      });
  }, [page, search]);

  const handleDelete = (id: number) => {
    if (confirm("Are you sure to delete?")) {
      fetch(`/api/employees/${id}`, { method: "DELETE" }).then(() => {
        setEmployees((prev) => prev.filter((e) => e.id !== id));
      });
    }
  };

  return (
    <div className="p-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl shadow-lg">
      {/* Header Row */}
      <div className="flex justify-between items-center mb-4">
        <Input
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-1/3"
        />
          <Link href="/employees/add">
      <button className="bg-white text-orange-600 font-bold flex items-center gap-2 px-4 py-2 rounded-lg shadow hover:bg-orange-50 transition">
        <Plus size={18} /> Add Employee
      </button>
    </Link>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Department</TableHead>
              <TableHead className="text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.length > 0 ? (
              employees.map((emp) => (
                <TableRow key={emp.id}>
                  <TableCell>{emp.id}</TableCell>
                  <TableCell>{emp.name}</TableCell>
                  <TableCell>{emp.email}</TableCell>
                  <TableCell>{emp.department}</TableCell>
                  <TableCell className="flex justify-center gap-3">
                    <Button size="sm" variant="ghost">
                      <Eye className="text-blue-500" size={18} />
                    </Button>
                    <Button size="sm" variant="ghost">
                      <Pencil className="text-green-500" size={18} />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => handleDelete(emp.id)}>
                      <Trash2 className="text-red-500" size={18} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-4">
                  No employees found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-4">
        <Button
          variant="outline"
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Prev
        </Button>
        <span className="px-3 py-1 bg-white rounded shadow">
          Page {page} of {totalPages}
        </span>
        <Button
          variant="outline"
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

