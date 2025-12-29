"use client";

import React, { useState } from 'react';
import { 
  Plus, 
  RotateCcw, 
  Search, 
  ChevronDown, 
  MoreVertical, 
  FileText 
} from 'lucide-react';

// shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { dummyPassengers } from '../dummyPassengers';
import AddJobModal from './AddJobModal';
import PassengersModel from './PassengersModel';

const PassengersDetails = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [passengers] = useState(dummyPassengers);

  return (
    <div className="p-4 space-y-4 min-h-screen bg-[#0b0e14] text-white overflow-hidden">
      
      {/* Header Section */}
      <div className="flex justify-between items-center gap-4">
        <div className="flex items-baseline gap-3">
          <h1 className="text-xl font-bold tracking-tight">Passengers ({passengers.length})</h1>
          <p className="text-gray-400 text-sm font-medium">
            Connects: <span className="text-white">{passengers.length}</span>
          </p>
        </div>

        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#1c202b] border-gray-700 hover:bg-gray-800 text-white text-xs h-9 rounded-lg border transition-all active:scale-95 flex gap-2"
        >
          Add <Plus size={14} />
        </Button>
      </div>

      {/* Filter Bar Section */}
      <div className="flex flex-col md:flex-row items-center gap-2 bg-[#11131a] p-3 rounded-xl border border-gray-800/50 shadow-lg">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
          <Input
            placeholder="Search Name..."
            className="bg-[#1a1d26] border-gray-700 pl-9 text-xs focus-visible:ring-purple-500 text-gray-300"
          />
        </div>

        <div className="flex-1 w-full">
          <Input
            placeholder="Passport/NID..."
            className="bg-[#1a1d26] border-gray-700 text-xs focus-visible:ring-purple-500 text-gray-300"
          />
        </div>

        <div className="flex-1 w-full">
          <Select>
            <SelectTrigger className="bg-[#1a1d26] border-gray-700 text-xs text-gray-400 focus:ring-purple-500">
              <SelectValue placeholder="Select Town" />
            </SelectTrigger>
            <SelectContent className="bg-[#1a1d26] border-gray-700 text-white">
              <SelectItem value="dhaka">Dhaka</SelectItem>
              <SelectItem value="chittagong">Chittagong</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button variant="destructive" className="h-9 px-4 flex gap-1 text-[10px] font-bold">
          <RotateCcw size={12} /> Reset
        </Button>
      </div>

      {/* Table Section */}
      <div className="bg-[#11131a] border border-gray-800/50 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto max-h-[70vh]">
          <Table>
            <TableHeader className="bg-[#1a1d26]/50 sticky top-0 z-10">
              <TableRow className="border-b border-gray-800 hover:bg-transparent">
                {[
                  "Image", "Full Name", "Phone", "Passport", "NID",
                  "DOB", "Town", "Ref", "Files", "Action"
                ].map((header) => (
                  <TableHead key={header} className="p-4 text-[10px] font-bold uppercase tracking-tight text-gray-500">
                    {header}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-gray-800/50">
              {passengers.map((item) => (
                <TableRow key={item.id} className="border-b border-gray-800/50 hover:bg-white/[0.02] transition-colors whitespace-nowrap">
                  
                  {/* Image & Name Combined Cell for better UI */}
                  <TableCell className="p-4">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-700">
                      <img src={item.image} alt={item.fullName} className="w-full h-full object-cover" />
                    </div>
                  </TableCell>
                  
                  <TableCell className="p-4 text-xs font-semibold text-gray-200">
                    {item.fullName}
                  </TableCell>

                  <TableCell className="p-4 text-xs text-gray-400 font-mono">
                    {item.phone}
                  </TableCell>

                  <TableCell className="p-4 text-xs text-gray-400 uppercase font-mono">
                    {item.passport || "N/A"}
                  </TableCell>

                  <TableCell className="p-4 text-xs text-gray-400 font-mono">
                    {item.nid}
                  </TableCell>

                  <TableCell className="p-4 text-xs text-gray-400">
                    {item.dob}
                  </TableCell>

                  <TableCell className="p-4 text-xs text-gray-400">
                    {item.homeTown}
                  </TableCell>

                  <TableCell className="p-4 text-xs text-gray-500 italic">
                    Self
                  </TableCell>

                  <TableCell className="p-4">
                    <FileText size={14} className="text-purple-500 cursor-pointer hover:text-purple-400" />
                  </TableCell>

                  <TableCell className="p-4 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-white hover:bg-gray-800">
                      <MoreVertical size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <PassengersModel isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default PassengersDetails;