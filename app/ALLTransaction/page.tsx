/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Wallet, Trash2, Edit3, Download, Search, X } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
// import { useToast } from "@/components/ui/use-toast";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/* ---------------- TYPES ---------------- */

type TrxType = "CASH_IN" | "CASH_OUT";

type Transaction = {
  id: string;
  full_name: string;
  passport: string;
  amount: number;
  via: string;
  source: string;
  date: string;
  type: TrxType;
};

/* ---------------- MONTHS ---------------- */

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/* ---------------- COMPONENT ---------------- */

const AllTransaction = () => {
//   const { toast } = useToast();

  const [loading, setLoading] = useState(true);
  const [initialBalance, setInitialBalance] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  /* filters */
  const [searchName, setSearchName] = useState("");
  const [filterMonth, setFilterMonth] = useState<"all" | string>("all");

  /* modals */
  const [modalType, setModalType] = useState<
    null | "INITIAL" | "CASHIN" | "CASHOUT" | "EDIT"
  >(null);

  const [editing, setEditing] = useState<Transaction | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  /* form */
  const [form, setForm] = useState<any>({
    full_name: "",
    passport: "",
    amount: "",
    via: "Hand Cash",
    source: "",
    date: new Date().toISOString().split("T")[0],
  });

  /* ---------------- FETCH ---------------- */

  const fetchAll = async () => {
    setLoading(true);

    const { data: init } = await supabase
      .from("initial_balance")
      .select("amount");

    const initTotal = init?.reduce((s, r) => s + Number(r.amount), 0) || 0;

    const { data: cin } = await supabase.from("cash_in").select("*");
    const { data: cout } = await supabase.from("cash_out").select("*");

    const merged: Transaction[] = [
      ...(cin || []).map((r) => ({ ...r, type: "CASH_IN" })),
      ...(cout || []).map((r) => ({ ...r, type: "CASH_OUT" })),
    ].sort((a, b) => +new Date(b.date) - +new Date(a.date));

    setInitialBalance(initTotal);
    setTransactions(merged);
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  /* ---------------- CALC ---------------- */

  const totalIn = transactions
    .filter((t) => t.type === "CASH_IN")
    .reduce((s, t) => s + Number(t.amount), 0);

  const totalOut = transactions
    .filter((t) => t.type === "CASH_OUT")
    .reduce((s, t) => s + Number(t.amount), 0);

  const balance = initialBalance + totalIn - totalOut;

  /* ---------------- FILTER ---------------- */

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const matchName = t.full_name
        .toLowerCase()
        .includes(searchName.toLowerCase());

      const matchMonth =
        filterMonth === "all" ||
        new Date(t.date).getMonth() === Number(filterMonth);

      return matchName && matchMonth;
    });
  }, [transactions, searchName, filterMonth]);

  const resetFilters = () => {
    setSearchName("");
    setFilterMonth("all");
  };

  /* ---------------- PDF ---------------- */

  const downloadPDF = () => {
    const data = filtered.length ? filtered : transactions;

    const doc = new jsPDF();
    doc.text("Transaction History", 14, 15);

    autoTable(doc, {
      startY: 25,
      head: [
        ["SL", "Name", "Passport", "Type", "Amount", "Via", "Source", "Date"],
      ],
      body: data.map((t, i) => [
        i + 1,
        t.full_name,
        t.passport,
        t.type,
        `৳ ${t.amount}`,
        t.via,
        t.source || "-",
        t.date,
      ]),
    });

    doc.save("transactions.pdf");
  };

  /* ---------------- SUBMIT ---------------- */

  const submitForm = async () => {
    if (modalType === "INITIAL") {
      await supabase
        .from("initial_balance")
        .insert([{ amount: Number(form.amount) }]);
    }

    if (modalType === "CASHIN") {
      await supabase.from("cash_in").insert([form]);
      
    }

    if (modalType === "CASHOUT") {
      await supabase.from("cash_out").insert([form]);
      
    }

    if (modalType === "EDIT" && editing) {
      const table = editing.type === "CASH_IN" ? "cash_in" : "cash_out";
      await supabase.from(table).update(form).eq("id", editing.id);
    }

    closeModal();
    fetchAll();
  };

  /* ---------------- DELETE ---------------- */

  const confirmDelete = async () => {
    const row = transactions.find((t) => t.id === deleteId);
    if (!row) return;

    const table = row.type === "CASH_IN" ? "cash_in" : "cash_out";
    await supabase.from(table).delete().eq("id", row.id);
    setDeleteId(null);
    fetchAll();
  };

  /* ---------------- HELPERS ---------------- */

  const openModal = (type: any, data?: Transaction) => {
    setModalType(type);
    setEditing(data || null);
    setForm(
      data || {
        full_name: "",
        passport: "",
        amount: "",
        via: "Hand Cash",
        source: "",
        date: new Date().toISOString().split("T")[0],
      }
    );
  };

  const closeModal = () => {
    setModalType(null);
    setEditing(null);
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="p-6 min-h-screen bg-[#0b0e14] text-white space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-black flex items-center gap-2">
          <Wallet className="text-purple-500" /> Transactions
        </h1>
        <div className="flex gap-2">
          <Button onClick={() => openModal("INITIAL")}>My Hand</Button>
          <Button onClick={() => openModal("CASHIN")}>Cash In</Button>
          <Button onClick={() => openModal("CASHOUT")}>Cash Out</Button>
          <Button
            onClick={downloadPDF}
            className="bg-green-700 hover:bg-green-800 font-bold"
          >
            <Download size={16} className="mr-2" /> Download
          </Button>
        </div>
      </div>

      {/* FILTER */}
      <div className="flex gap-3 bg-[#11131a] p-4 rounded-2xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-gray-500" size={16} />
          <Input
            placeholder="Search by name..."
            className="pl-9"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
        </div>

        <Select value={filterMonth} onValueChange={setFilterMonth}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Select Month" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Months</SelectItem>
            {MONTHS.map((m, i) => (
              <SelectItem key={m} value={i.toString()}>
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button onClick={resetFilters} className="bg-red-700 hover:bg-red-800">
          Reset
        </Button>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#11131a] p-4 rounded-xl">Cash In: ৳ {totalIn}</div>
        <div className="bg-[#11131a] p-4 rounded-xl">
          Cash Out: ৳ {totalOut}
        </div>
        <div className="bg-[#11131a] p-4 rounded-xl">Balance: ৳ {balance}</div>
      </div>

      {/* TABLE */}
      <div className="bg-[#11131a] rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#1a1d26]">
            <tr>
              {[
                "SL",
                "Name",
                "Passport",
                "Trx",
                "Amount",
                "Via",
                "Source",
                "Date",
                "Update",
                "Delete",
              ].map((h) => (
                <th key={h} className="p-3 text-center">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={10} className="p-10 text-center">
                  Loading...
                </td>
              </tr>
            ) : (
              filtered.map((t, i) => (
                <tr key={t.id} className="border-t border-white/5">
                  <td className="p-3 text-center">{i + 1}</td>
                  <td className="p-3 text-center">{t.full_name}</td>
                  <td className="p-3 text-center">{t.passport}</td>
                  <td className="p-3 text-center">{t.type}</td>
                  <td className="p-3 text-center">৳ {t.amount}</td>
                  <td className="p-3 text-center">{t.via}</td>
                  <td className="p-3 text-center">{t.source}</td>
                  <td className="p-3 text-center">{t.date}</td>
                  <td className="p-3 text-center">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => openModal("EDIT", t)}
                    >
                      <Edit3 size={16} />
                    </Button>
                  </td>
                  <td className="p-3 text-center">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setDeleteId(t.id)}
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

      {/* MODALS */}
      {(modalType || deleteId) && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-[#161922] rounded-[28px] w-full max-w-xl p-8 relative">
            <button onClick={closeModal} className="absolute right-6 top-6">
              <X />
            </button>

            {deleteId ? (
              <>
                <h3 className="text-xl font-bold mb-6">Confirm Delete?</h3>
                <div className="flex justify-end gap-3">
                  <Button variant="ghost" onClick={() => setDeleteId(null)}>
                    Cancel
                  </Button>
                  <Button variant="destructive" onClick={confirmDelete}>
                    Delete
                  </Button>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-xl font-bold mb-6">
                  {modalType === "INITIAL"
                    ? "Add Initial Balance"
                    : modalType === "CASHIN"
                    ? "Cash In"
                    : modalType === "CASHOUT"
                    ? "Cash Out"
                    : "Update Transaction"}
                </h3>

                {modalType === "INITIAL" ? (
                  <>
                    <label className="text-xs text-gray-400 mb-1 block">
                      Amount
                    </label>
                    <Input
                      type="number"
                      value={form.amount}
                      onChange={(e) =>
                        setForm({ ...form, amount: e.target.value })
                      }
                    />
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-400">Full Name</label>
                      <Input
                        value={form.full_name}
                        onChange={(e) =>
                          setForm({ ...form, full_name: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400">Passport</label>
                      <Input
                        value={form.passport}
                        onChange={(e) =>
                          setForm({ ...form, passport: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400">Amount</label>
                      <Input
                        type="number"
                        value={form.amount}
                        onChange={(e) =>
                          setForm({ ...form, amount: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400">Via</label>
                      <Select
                        value={form.via}
                        onValueChange={(v) => setForm({ ...form, via: v })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Bank">Bank</SelectItem>
                          <SelectItem value="Mobile Bank">
                            Mobile Bank
                          </SelectItem>
                          <SelectItem value="Hand Cash">Hand Cash</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400">Source</label>
                      <Input
                        value={form.source}
                        onChange={(e) =>
                          setForm({ ...form, source: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400">Date</label>
                      <Input
                        type="date"
                        value={form.date}
                        onChange={(e) =>
                          setForm({ ...form, date: e.target.value })
                        }
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-3 mt-6">
                  <Button variant="ghost" onClick={closeModal}>
                    Cancel
                  </Button>
                  <Button
                    className="bg-purple-600 hover:bg-purple-700"
                    onClick={submitForm}
                  >
                    Save
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AllTransaction;
