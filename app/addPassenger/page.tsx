/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useEffect, useState } from "react";
import {
  Plus,
  RotateCcw,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

// shadcn
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import AddJobModal from "./AddJobModal";

const PassengerDetails = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [passengers, setPassengers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPassenger, setEditingPassenger] = useState<any>(null);

  // 🔎 SEARCH STATES (ALL KEPT)
  const [searchName, setSearchName] = useState("");
  const [searchPassport, setSearchPassport] = useState("");
  const [searchNid, setSearchNid] = useState("");

  // 📄 PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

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

  // 🔍 FILTERING (UNCHANGED)
  const filteredPassengers = passengers.filter(
    (p) =>
      p.full_name?.toLowerCase().includes(searchName.toLowerCase()) &&
      (p.passport || "").toLowerCase().includes(searchPassport.toLowerCase()) &&
      (p.nid || "").includes(searchNid)
  );

  // 📄 PAGINATION LOGIC (UNCHANGED)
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
    fetchPassengers();
  };

  return (
    <div className="p-4 space-y-4 min-h-screen bg-[#0b0e14] text-white">
      {/* ================= HEADER (UNCHANGED) ================= */}
      <div className="flex justify-between items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-200">
         New Passengers List ({filteredPassengers.length})
        </h1>
        <Button
          onClick={() => {
            setEditingPassenger(null);
            setIsModalOpen(true);
          }}
          className="bg-purple-600 hover:bg-purple-700 h-9 font-bold cursor-pointer"
        >
          Add New Passenger <Plus size={14} />
        </Button>
      </div>

      {/* ================= SEARCH SECTION (FULLY KEPT) ================= */}
      <div className="flex flex-col md:flex-row items-center gap-2 bg-[#11131a] p-3 rounded-xl border border-gray-800/50 shadow-lg">
        {/* NAME SEARCH (NOT REMOVED) */}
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

        {/* PASSPORT SEARCH */}
        <Input
          placeholder="Search Passport..."
          className="flex-1 bg-[#1a1d26] border-gray-700 text-[13px]"
          value={searchPassport}
          onChange={(e) => {
            setSearchPassport(e.target.value);
            setCurrentPage(1);
          }}
        />

        {/* NID SEARCH */}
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
          className="h-9 px-4  text-white border-gray-700 bg-red-700 hover:bg-red-800 hover:text-white cursor-pointer"
        >
          <RotateCcw size={12} className="mr-2" /> Reset
        </Button>
      </div>

      {/* ================= NEW TABLE DESIGN (ONLY UI CHANGED) ================= */}
      <div className="rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#0f1220] to-[#0b0e14] shadow-[0_0_40px_rgba(139,92,246,0.15)]">
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-sm">
            <thead className="sticky top-0 bg-[#11131a]/90 backdrop-blur z-10">
              <tr className="text-[13px] uppercase tracking-wider text-gray-400 font-bold">
                <th className="px-4 py-4 text-center">SL</th>
                <th className="px-4 py-4 text-center">Full Name</th>
                <th className="px-4 py-4 text-center">Phone Number</th>
                <th className="px-4 py-4 text-center">Passport Number</th>
                <th className="px-4 py-4 text-center">NID Number</th>
                <th className="px-4 py-4 text-center">Reference</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-20 text-center text-purple-400">
                    Loading...
                  </td>
                </tr>
              ) : currentData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-20 text-center text-gray-500">
                    No records found
                  </td>
                </tr>
              ) : (
                currentData.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b border-white/5 hover:bg-white/[0.03] transition font-bold"
                  >
                    {/* SL */}
                    <td className="px-4 py-4 text-center text-gray-400 font-semibold">
                      {startIndex + index + 1}
                    </td>

                    <td className="px-4 py-4 text-center font-semibold text-white truncate">
                      {item.full_name}
                    </td>

                    <td className="px-4 py-4 text-center text-gray-300">
                      {item.phone}
                    </td>

                    <td className="px-4 py-4 text-center text-gray-300">
                      {item.passport || "—"}
                    </td>

                    <td className="px-4 py-4 text-center text-gray-300">
                      {item.nid}
                    </td>

                    <td className="px-4 py-4 text-center text-green-500">
                      {item.reference || "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ================= PAGINATION ================= */}
        {totalPages > 1 && (
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 px-6 py-4 border-t border-white/10 bg-[#11131a]">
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

            <div className="flex items-center gap-1">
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
                  className={`h-8 w-8 rounded-md text-xs font-bold transition
              ${
                currentPage === i + 1
                  ? "bg-purple-600 text-white shadow-lg"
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

      {/* ================= MODAL (UNCHANGED) ================= */}
      <AddJobModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingPassenger(null);
        }}
        onSuccess={fetchPassengers}
        editData={editingPassenger}
      />
    </div>
  );
};

export default PassengerDetails;
