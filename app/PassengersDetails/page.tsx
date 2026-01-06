/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useEffect, useState } from "react";
import {
  RotateCcw,
  Search,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  FileText,
  IdCard,
  Trash2,
  Edit3,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

// shadcn
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import PassengersModel from "./PassengersModel";

const PassengerDetails = () => {
  const [passengers, setPassengers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPassenger, setEditingPassenger] = useState<any>(null);

  // delete confirm
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // search
  const [searchName, setSearchName] = useState("");
  const [searchPassport, setSearchPassport] = useState("");
  const [searchNid, setSearchNid] = useState("");

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // fetch
  const fetchPassengers = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("passenger")
      .select("*")
      .order("created_at", { ascending: false });

    setPassengers(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchPassengers();
  }, []);

  // edit
  const handleEdit = (item: any) => {
    setEditingPassenger(item);
    setIsModalOpen(true);
  };

  // delete confirm
  const confirmDelete = async () => {
    if (!deleteId) return;

    await supabase.from("passenger").delete().eq("id", deleteId);
    setDeleteId(null);
    fetchPassengers();
  };

  // filter
  const filteredPassengers = passengers.filter(
    (p) =>
      p.full_name?.toLowerCase().includes(searchName.toLowerCase()) &&
      (p.passport || "").toLowerCase().includes(searchPassport.toLowerCase()) &&
      (p.nid || "").includes(searchNid)
  );

  // pagination calc
  const totalPages = Math.ceil(filteredPassengers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredPassengers.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const resetFilters = () => {
    setSearchName("");
    setSearchPassport("");
    setSearchNid("");
    setCurrentPage(1);
  };

  return (
    <div className="p-4 space-y-4 min-h-screen bg-[#0b0e14] text-white">
      {/* HEADER */}
      <h1 className="text-3xl font-bold text-gray-200">
        All Passengers List ({filteredPassengers.length})
      </h1>

      {/* SEARCH */}
      <div className="flex flex-col md:flex-row items-center gap-2 bg-[#11131a] p-3 rounded-xl border border-gray-800/50">
        <div className="relative flex-1 w-full">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            size={14}
          />
          <Input
            placeholder="Search Name..."
            className="bg-[#1a1d26] border-gray-700 pl-9 text-[13px]"
            value={searchName}
            onChange={(e) => {
              setSearchName(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <Input
          placeholder="Search Passport..."
          className="flex-1 bg-[#1a1d26] border-gray-700 text-[13px]"
          value={searchPassport}
          onChange={(e) => {
            setSearchPassport(e.target.value);
            setCurrentPage(1);
          }}
        />

        <Input
          placeholder="Search NID..."
          className="flex-1 bg-[#1a1d26] border-gray-700 text-[13px]"
          value={searchNid}
          onChange={(e) => {
            setSearchNid(e.target.value);
            setCurrentPage(1);
          }}
        />

        <Button
          onClick={resetFilters}
          variant="outline"
          className="h-9 px-4 bg-red-700 hover:bg-red-800 text-white"
        >
          <RotateCcw size={12} className="mr-2" /> Reset
        </Button>
      </div>

      {/* TABLE */}
      <div className="rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#0f1220] to-[#0b0e14] shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-sm">
            <thead className="bg-[#11131a] uppercase text-[12.5px] text-gray-400 font-bold">
              <tr>
                {[
                  "SL",
                  "Full Name",
                  "Phone",
                  "Passport",
                  "NID",
                  "Ref",
                  "Image",
                  "Pass File",
                  "NID File",
                  "Update",
                  "Delete",
                ].map((h) => (
                  <th key={h} className="px-4 py-4 text-center">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={11}
                    className="py-20 text-center text-purple-400"
                  >
                    Loading...
                  </td>
                </tr>
              ) : currentData.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-20 text-center text-gray-500">
                    No records found
                  </td>
                </tr>
              ) : (
                currentData.map((p, i) => (
                  <tr
                    key={p.id}
                    className="border-b border-white/5 hover:bg-white/[0.03] font-bold"
                  >
                    <td className="px-4 py-4 text-center text-gray-400">
                      {startIndex + i + 1}
                    </td>
                    <td className="px-4 py-4 text-center text-white">
                      {p.full_name}
                    </td>
                    <td className="px-4 py-4 text-center text-gray-300">
                      {p.phone}
                    </td>
                    <td className="px-4 py-4 text-center text-gray-300">
                      {p.passport || "—"}
                    </td>
                    <td className="px-4 py-4 text-center text-gray-300">
                      {p.nid}
                    </td>
                    <td className="px-4 py-4 text-center text-green-500">
                      {p.reference || "—"}
                    </td>

                    <td className="px-4 py-4 text-center">
                      {p.image_url ? (
                        <a href={p.image_url} target="_blank">
                          <ImageIcon
                            size={16}
                            className="inline text-blue-400"
                          />
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>

                    <td className="px-4 py-4 text-center">
                      {p.passport_url ? (
                        <a href={p.passport_url} target="_blank">
                          <FileText
                            size={16}
                            className="inline text-green-400"
                          />
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>

                    <td className="px-4 py-4 text-center">
                      {p.nid_url ? (
                        <a href={p.nid_url} target="_blank">
                          <IdCard
                            size={16}
                            className="inline text-orange-400"
                          />
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>

                    <td className="px-4 py-4 text-center">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleEdit(p)}
                      >
                        <Edit3 size={16} className="text-purple-400" />
                      </Button>
                    </td>

                    <td className="px-4 py-4 text-center">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setDeleteId(p.id)}
                      >
                        <Trash2 size={16} className="text-red-500" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 bg-[#11131a] border-t border-gray-800">
            <p className="text-xs text-gray-500">
              Showing{" "}
              <span className="text-white font-semibold">{startIndex + 1}</span>{" "}
              –{" "}
              <span className="text-white font-semibold">
                {Math.min(startIndex + itemsPerPage, filteredPassengers.length)}
              </span>{" "}
              of{" "}
              <span className="text-white font-semibold">
                {filteredPassengers.length}
              </span>
            </p>

            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                <ChevronLeft size={16} />
              </Button>

              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`h-8 w-8 rounded-md text-xs font-bold ${
                    currentPage === i + 1
                      ? "bg-purple-600 text-white"
                      : "text-gray-400 hover:bg-white/10"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <Button
                size="icon"
                variant="ghost"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* UPDATE MODAL */}
      <PassengersModel
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingPassenger(null);
        }}
        onSuccess={fetchPassengers}
        editData={editingPassenger}
      />

      {/* DELETE CONFIRM MODAL */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="bg-[#1c202b] border-gray-800 text-white rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Passenger?</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-gray-800">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600">
              Yes, Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default PassengerDetails;
