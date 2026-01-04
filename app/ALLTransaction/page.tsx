"use client";

import React, { useState, useEffect } from 'react';
import {
    Search, Plus, Download, FileText, Loader2, X,
    ArrowUpCircle, ArrowDownCircle, CreditCard, Trash2, Wallet
} from 'lucide-react';
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const AllTransaction = () => {
    const [transactions, setTransactions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // ১. ফর্ম স্টেট (Type এবং Via এর ডিফল্ট ভ্যালু সহ)
    const [formData, setFormData] = useState({
        full_name: "", 
        passport: "", 
        type: "Cashin",
        amount: "", 
        via: "Hand cash", 
        source: "",
        date: new Date().toISOString().split('T')[0]
    });

    const [filterPassport, setFilterPassport] = useState("");
    const [filterType, setFilterType] = useState("all");
    const [filterMonth, setFilterMonth] = useState("all");

    useEffect(() => { fetchTransactions(); }, []);

    const fetchTransactions = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from("transactions")
            .select("*")
            .order("date", { ascending: false });
        if (!error) setTransactions(data || []);
        setLoading(false);
    };

    const handleAddTransaction = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        const { error } = await supabase.from("transactions").insert([formData]);
        if (!error) {
            setIsFormOpen(false);
            fetchTransactions();
            setFormData({
                full_name: "", passport: "", type: "Cashin",
                amount: "", via: "Hand cash", source: "",
                date: new Date().toISOString().split('T')[0]
            });
        } else {
            alert("Error: " + error.message);
        }
        setIsSaving(false);
    };

    const handleDelete = async (id: string) => {
        if (confirm("আপনি কি নিশ্চিত যে এই ট্রানজ্যাকশনটি ডিলিট করতে চান?")) {
            const { error } = await supabase.from("transactions").delete().eq('id', id);
            if (!error) fetchTransactions();
        }
    };

    const filteredData = transactions.filter(t => {
        const matchesPassport = (t.passport || "").toLowerCase().includes(filterPassport.toLowerCase());
        const matchesType = filterType === "all" || t.type === filterType;
        const matchesMonth = filterMonth === "all" || new Date(t.date).getMonth() === parseInt(filterMonth);
        return matchesPassport && matchesType && matchesMonth;
    });

    const totalIn = filteredData.filter(t => t.type === 'Cashin').reduce((sum, t) => sum + Number(t.amount), 0);
    const totalOut = filteredData.filter(t => t.type === 'Cashout').reduce((sum, t) => sum + Number(t.amount), 0);
    const balance = totalIn - totalOut;

    const downloadPDF = (dataToExport: any[], title: string) => {
        const doc = new jsPDF();
        doc.text("AJM OVERSEAS - TRANSACTION REPORT", 14, 15);
        const tableColumn = ["Date", "Name", "Passport", "Type", "Amount", "Via", "Source"];
        const tableRows = dataToExport.map(t => [t.date, t.full_name, t.passport, t.type, `BDT ${t.amount}`, t.via, t.source || "N/A"]);
        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 25,
            theme: 'grid',
            headStyles: { fillColor: [147, 51, 234] },
            styles: { fontSize: 9 }
        });
        doc.save(`${title}.pdf`);
    };

    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    return (
        <div className="p-6 bg-[#0b0e14] min-h-screen text-white space-y-6">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-b border-gray-800 pb-6">
                <h2 className="text-3xl font-black flex items-center gap-3 italic">
                    <CreditCard className="text-purple-500" size={32} />
                    TRANSACTIONS
                </h2>
                <div className="flex gap-3">
                    <Button onClick={() => downloadPDF(transactions, "All_Transactions")} className="bg-zinc-800 hover:bg-zinc-700 rounded-xl h-12 px-6">
                        <Download size={18} className="mr-2" /> Download All
                    </Button>
                    <Button onClick={() => setIsFormOpen(true)} className="bg-purple-600 hover:bg-purple-700 rounded-xl h-12 px-6 shadow-lg shadow-purple-900/40 font-bold">
                        <Plus size={18} className="mr-2" /> Add Money
                    </Button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#11131a] p-6 rounded-[2rem] border border-green-500/20 flex items-center gap-5">
                    <div className="p-4 bg-green-500/10 rounded-2xl text-green-500"><ArrowDownCircle size={30} /></div>
                    <div>
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Total Cash In</p>
                        <h4 className="text-2xl font-black text-green-500">৳ {totalIn.toLocaleString()}</h4>
                    </div>
                </div>
                <div className="bg-[#11131a] p-6 rounded-[2rem] border border-red-500/20 flex items-center gap-5">
                    <div className="p-4 bg-red-500/10 rounded-2xl text-red-500"><ArrowUpCircle size={30} /></div>
                    <div>
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Total Cash Out</p>
                        <h4 className="text-2xl font-black text-red-500">৳ {totalOut.toLocaleString()}</h4>
                    </div>
                </div>
                <div className="bg-[#11131a] p-6 rounded-[2rem] border border-purple-500/20 flex items-center gap-5 ring-2 ring-purple-500/10">
                    <div className="p-4 bg-purple-500/10 rounded-2xl text-purple-500"><Wallet size={30} /></div>
                    <div>
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Net Balance</p>
                        <h4 className="text-2xl font-black text-purple-400">৳ {balance.toLocaleString()}</h4>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-[#11131a] p-6 rounded-[2.5rem] border border-gray-800">
                <Input placeholder="Search Passport..." value={filterPassport} onChange={(e) => setFilterPassport(e.target.value)} className="bg-[#1a1d26] border-gray-700 h-12 rounded-xl text-[13px]" />
                <Select onValueChange={setFilterType} defaultValue="all">
                    <SelectTrigger className="bg-[#1a1d26] border-gray-700 h-12 rounded-xl text-[13px]"><SelectValue placeholder="Type" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="Cashin">Cash In (+)</SelectItem>
                        <SelectItem value="Cashout">Cash Out (-)</SelectItem>
                    </SelectContent>
                </Select>
                <Select onValueChange={setFilterMonth} defaultValue="all">
                    <SelectTrigger className="bg-[#1a1d26] border-gray-700 h-12 rounded-xl text-[13px]"><SelectValue placeholder="Month" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Full Year</SelectItem>
                        {months.map((m, i) => <SelectItem key={m} value={i.toString()}>{m}</SelectItem>)}
                    </SelectContent>
                </Select>
                <Button variant="outline" onClick={() => downloadPDF(filteredData, "Filtered_Report")} className="border-gray-700 h-12 rounded-xl hover:bg-gray-800 text-[13px]">
                    <FileText size={18} className="mr-2 text-blue-500" /> Export Filtered
                </Button>
            </div>

            {/* Table */}
            <div className="bg-[#11131a] rounded-[2.5rem] border border-gray-800 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-[#1a1d26] text-gray-400 text-[11px] uppercase tracking-widest">
                        <tr>
                            <th className="p-6">Date</th>
                            <th className="p-6">Details</th>
                            <th className="p-6">Trx</th>
                            <th className="p-6">Amount</th>
                            <th className="p-6">Method</th>
                            <th className="p-6 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800/50">
                        {loading ? (
                            <tr><td colSpan={6} className="p-20 text-center"><Loader2 className="animate-spin mx-auto text-purple-500" size={40} /></td></tr>
                        ) : filteredData.map((t) => (
                            <tr key={t.id} className="hover:bg-purple-500/[0.02] transition-colors group text-[13px]">
                                <td className="p-6 font-mono text-gray-500">{t.date}</td>
                                <td className="p-6">
                                    <p className="font-bold text-[15px] text-gray-100">{t.full_name}</p>
                                    <p className="text-[12px] text-purple-400">Passport: {t.passport}</p>
                                </td>
                                <td className="p-6">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${t.type === 'Cashin' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                        {t.type}
                                    </span>
                                </td>
                                <td className="p-6 font-black text-[17px] text-amber-500">৳ {Number(t.amount).toLocaleString()}</td>
                                <td className="p-6">
                                    <p className="font-semibold text-gray-200">{t.via}</p>
                                    <p className="text-[11px] text-gray-600">{t.source || "No Ref"}</p>
                                </td>
                                <td className="p-6 text-center">
                                    <button onClick={() => handleDelete(t.id)} className="p-2 text-red-500/30 hover:text-red-500 transition-all"><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* --- Modal Form --- */}
            {isFormOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setIsFormOpen(false)} />

                    <form onSubmit={handleAddTransaction} className="relative bg-[#0f1117] border border-gray-800 w-full max-w-xl rounded-[3rem] p-10 space-y-6 shadow-2xl">
                        <div className="flex justify-between items-center border-b border-gray-800 pb-6">
                            <h3 className="text-2xl font-black text-purple-500 tracking-tighter italic">ADD NEW ENTRY</h3>
                            <button type="button" onClick={() => setIsFormOpen(false)} className="text-gray-500 hover:text-white"><X size={28} /></button>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[11px] uppercase font-black text-gray-500 ml-1">Candidate Name</label>
                                <Input required value={formData.full_name} onChange={(e) => setFormData({ ...formData, full_name: e.target.value })} className="bg-[#1a1d26] border-gray-700 h-12 rounded-xl text-[13px]" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[11px] uppercase font-black text-gray-500 ml-1">Passport No</label>
                                <Input required value={formData.passport} onChange={(e) => setFormData({ ...formData, passport: e.target.value })} className="bg-[#1a1d26] border-gray-700 h-12 rounded-xl text-[13px]" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[11px] uppercase font-black text-gray-500 ml-1">Type</label>
                                {/* Fix: Added value and onValueChange properly */}
                                <Select 
                                    value={formData.type} 
                                    onValueChange={(v) => setFormData({ ...formData, type: v })}
                                >
                                    <SelectTrigger className="bg-[#1a1d26] border-gray-700 h-12 rounded-xl text-[13px]"><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Cashin">Cash In (+)</SelectItem>
                                        <SelectItem value="Cashout">Cash Out (-)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[11px] uppercase font-black text-gray-500 ml-1">Amount (BDT)</label>
                                <Input required type="number" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} className="bg-[#1a1d26] border-gray-700 h-12 rounded-xl text-amber-500 font-bold text-lg" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[11px] uppercase font-black text-gray-500 ml-1">Via</label>
                                {/* Fix: Added value and onValueChange properly */}
                                <Select 
                                    value={formData.via} 
                                    onValueChange={(v) => setFormData({ ...formData, via: v })}
                                >
                                    <SelectTrigger className="bg-[#1a1d26] border-gray-700 h-12 rounded-xl text-[13px]"><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Hand cash">Hand Cash</SelectItem>
                                        <SelectItem value="Bkash">Bkash</SelectItem>
                                        <SelectItem value="Nagad">Nagad</SelectItem>
                                        <SelectItem value="Bank">Bank Transfer</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[11px] uppercase font-black text-gray-500 ml-1">Source / Ref</label>
                                <Input placeholder="Account or TRX ID" value={formData.source} onChange={(e) => setFormData({ ...formData, source: e.target.value })} className="bg-[#1a1d26] border-gray-700 h-12 rounded-xl text-[13px]" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[11px] uppercase font-black text-gray-500 ml-1">Date</label>
                            <Input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="bg-[#1a1d26] border-gray-700 h-12 rounded-xl" />
                        </div>

                        <Button type="submit" disabled={isSaving} className="w-full bg-purple-600 hover:bg-purple-700 h-14 rounded-2xl font-black text-lg">
                            {isSaving ? "Saving..." : "CONFIRM TRANSACTION"}
                        </Button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AllTransaction;