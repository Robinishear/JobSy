"use client";

import React, { useEffect, useState } from 'react';
import { 
  Plus, RotateCcw, Search, MoreVertical, 
  FileText, User, Globe, Loader2, Trash2, Edit3,
  ChevronLeft, ChevronRight 
} from 'lucide-react';
import { supabase } from "@/lib/supabase";

// shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead,
  TableHeader, TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import PassengersModel from './PassengersModel';


const PassengersDetails = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [passengers, setPassengers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPassengers, setEditingPassengers] = useState<any>(null);

  // সার্চ স্টেট
  const [searchName, setSearchName] = useState("");
  const [searchPassport, setSearchPassport] = useState("");
  const [searchNid, setSearchNid] = useState("");

  // ১. প্যাজিনেশন স্টেট
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // প্রতি পেজে ১০টি করে ডেটা দেখাবে

  const fetchPassengers = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("passengers")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setPassengers(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchPassengers();
  }, []);

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this candidate?");
    if (!confirmDelete) return;

    const { error } = await supabase.from("passengers").delete().eq("id", id);
    if (error) alert("Error: " + error.message);
    else fetchPassengers();
  };

  const handleEdit = (item: any) => {
    setEditingPassengers(item);
    setIsModalOpen(true);
  };

  // ২. ফিল্টার লজিক
  const filteredPassengers = passengers.filter(p => 
    p.full_name.toLowerCase().includes(searchName.toLowerCase()) &&
    (p.passport || "").toLowerCase().includes(searchPassport.toLowerCase()) &&
    p.nid.includes(searchNid)
  );

  // ৩. প্যাজিনেশন ক্যালকুলেশন
  const totalPages = Math.ceil(filteredPassengers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredPassengers.slice(startIndex, startIndex + itemsPerPage);

  const resetFilters = () => {
    setSearchName("");
    setSearchPassport("");
    setSearchNid("");
    setCurrentPage(1); // সার্চ রিসেট করলে ১ম পেজে ফিরে যাবে
    fetchPassengers();
  };

  return (
    <div className="p-4 space-y-4 min-h-screen bg-[#0b0e14] text-white">
      
      {/* Header */}
      <div className="flex justify-between items-center gap-4">
        <h1 className="text-xl font-bold text-purple-400">Passengers ({filteredPassengers.length})</h1>
        <Button onClick={() => { setEditingPassengers(null); setIsModalOpen(true); }} className="bg-purple-600 hover:bg-purple-700 h-9 font-bold">
          Add New <Plus size={14} className="ml-2" />
        </Button>
      </div>

      {/* সার্চ ইনপুট বক্স */}
      <div className="flex flex-col md:flex-row items-center gap-2 bg-[#11131a] p-3 rounded-xl border border-gray-800/50 shadow-lg">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
          <Input 
            placeholder="Search Name..." 
            className="bg-[#1a1d26] border-gray-700 pl-9 text-xs"
            value={searchName}
            onChange={(e) => {setSearchName(e.target.value); setCurrentPage(1);}}
          />
        </div>
        <div className="flex-1 w-full">
          <Input 
            placeholder="Search Passport..." 
            className="bg-[#1a1d26] border-gray-700 text-xs"
            value={searchPassport}
            onChange={(e) => {setSearchPassport(e.target.value); setCurrentPage(1);}}
          />
        </div>
        <div className="flex-1 w-full">
          <Input 
            placeholder="Search NID..." 
            className="bg-[#1a1d26] border-gray-700 text-xs"
            value={searchNid}
            onChange={(e) => {setSearchNid(e.target.value); setCurrentPage(1);}}
          />
        </div>
        <Button onClick={resetFilters} variant="outline" className="h-9 px-4 bg-gray-950 text-white border-gray-700 hover:bg-red-700 transition-colors">
          <RotateCcw size={12} className="mr-2" /> Reset
        </Button>
      </div>

      {/* টেবিল সেকশন */}
      <div className="bg-[#11131a] border border-gray-800/50 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto max-h-[70vh] custom-scrollbar">
          {loading ? (
            <div className="py-20 text-center"><Loader2 className="animate-spin mx-auto text-purple-500" /></div>
          ) : (
            <>
              <Table>
                <TableHeader className="bg-[#1a1d26]">
                  <TableRow className="border-b border-gray-800 hover:bg-transparent">
                    <TableHead className="p-4 text-[10px] font-bold uppercase text-gray-500">Profile</TableHead>
                    <TableHead className="p-4 text-[10px] font-bold uppercase text-gray-500">Candidate Info</TableHead>
                    <TableHead className="p-4 text-[10px] font-bold uppercase text-gray-500">Passport & NID</TableHead>
                    <TableHead className="p-4 text-[10px] font-bold uppercase text-gray-500">Location & DOB</TableHead>
                    <TableHead className="p-4 text-[10px] font-bold uppercase text-gray-500">Docs</TableHead>
                    <TableHead className="p-4 text-right text-[10px] font-bold uppercase text-gray-500">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentData.map((item) => (
                    <TableRow key={item.id} className="border-b border-gray-800/50 hover:bg-white/[0.02] whitespace-nowrap">
                      <TableCell>
                        <Avatar className="h-9 w-9 border border-gray-800">
                          <AvatarImage src={item.image_url} />
                          <AvatarFallback className="bg-gray-800 text-[10px]">{item.full_name[0]}</AvatarFallback>
                        </Avatar>
                      </TableCell>
                      <TableCell>
                        <div className="text-[13px] font-semibold text-blue-500">{item.full_name}</div>
                        <div className="text-[13px] text-amber-300">{item.phone}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-[13px] font-semibold text-blue-500">P: {item.passport || "N/A"}</div>
                        <div className="text-[13px] text-amber-300">N: {item.nid}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-[13px] font-semibold text-blue-500">{item.home_town}</div>
                        <div className="text-[13px] text-amber-300">{item.dob}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {item.passport_url && <a href={item.passport_url} target="_blank" rel="noreferrer"><FileText size={16} className="text-blue-500" /></a>}
                          {item.nid_url && <a href={item.nid_url} target="_blank" rel="noreferrer"><User size={16} className="text-green-500" /></a>}
                          {item.others_url && <a href={item.others_url} target="_blank" rel="noreferrer"><Globe size={16} className="text-orange-500" /></a>}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-white"><MoreVertical size={16} /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-[#1a1d26] border-gray-800 text-white">
                            <DropdownMenuItem onClick={() => handleEdit(item)} className="text-xs cursor-pointer gap-2 hover:bg-gray-800">
                              <Edit3 size={14} className="text-blue-400" /> Edit Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDelete(item.id)} className="text-xs cursor-pointer gap-2 text-red-500 focus:text-red-500 hover:bg-red-500/10">
                              <Trash2 size={14} /> Delete Record
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* ৪. প্যাজিনেশন নেভিগেশন কন্ট্রোল */}
              {filteredPassengers.length > itemsPerPage && (
                <div className="flex items-center justify-between p-4 bg-[#1a1d26] border-t border-gray-800">
                  <p className="text-[11px] text-gray-500">
                    Showing <span className="text-white font-bold">{startIndex + 1}</span>-
                    <span className="text-white font-bold">{Math.min(startIndex + itemsPerPage, filteredPassengers.length)}</span> of 
                    <span className="text-white font-bold"> {filteredPassengers.length}</span>
                  </p>
                  <div className="flex items-center gap-3">
                    <Button 
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(prev => prev - 1)}
                      variant="outline" 
                      className="h-8 w-8 p-0 bg-transparent border-gray-700 disabled:opacity-20 hover:bg-gray-800"
                    >
                      <ChevronLeft size={16} />
                    </Button>
                    <span className="text-[11px] font-bold text-purple-400">
                      Page {currentPage} of {totalPages}
                    </span>
                    <Button 
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(prev => prev + 1)}
                      variant="outline" 
                      className="h-8 w-8 p-0 bg-transparent border-gray-700 disabled:opacity-20 hover:bg-gray-800"
                    >
                      <ChevronRight size={16} />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <PassengersModel
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setEditingPassengers(null); }} 
        onSuccess={fetchPassengers} 
        editData={editingPassengers}
      />
    </div>
  );
};

export default PassengersDetails;