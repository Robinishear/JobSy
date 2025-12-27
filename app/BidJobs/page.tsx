"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  RotateCcw, 
  Search, 
  ChevronDown, 
  ArrowUpDown 
} from 'lucide-react';
import AddJobModal from './AddJobModal';

const BidJobsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="p-6 space-y-6 min-h-screen bg-[#0b0e14] text-white">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight">Total Bid Jobs (0)</h1>
          <p className="text-gray-400 font-bold text-lg">
            Total Used Connects : <span className="text-white">0</span>
          </p>
        </div>
        
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#1c202b] border-gray-700 hover:bg-gray-800 text-white font-bold py-6 px-6 rounded-xl border-2 transition-all active:scale-95 flex gap-2"
        >
          Add Jobs <Plus size={20} />
        </Button>
      </div>

      {/* Filter Bar Section */}
      <div className="flex flex-wrap items-center gap-3 bg-[#11131a] p-4 rounded-2xl border border-gray-800/50 shadow-xl">
        <div className="relative flex-1 min-w-[200px]">
          <input 
            type="text" 
            placeholder="Search by location..." 
            className="w-full bg-[#1a1d26] border border-gray-700 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-purple-500 transition-all text-gray-300" 
          />
        </div>
        
        {["Experience", "Bid Status", "Year"].map((label) => (
          <div key={label} className="relative min-w-[140px]">
            <select className="w-full bg-[#1a1d26] border border-gray-700 rounded-xl py-2.5 px-4 text-sm appearance-none outline-none text-gray-400 cursor-pointer focus:border-purple-500 transition-all">
              <option>{label}</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-3.5 text-gray-500" />
          </div>
        ))}

        <div className="flex gap-2">
          {["Fixed", "Hourly", "Total"].map((btn) => (
            <Button key={btn} variant="default" className="bg-[#1c202b] border-gray-700 hover:bg-gray-800 text-xs h-10 px-4 rounded-xl flex gap-2">
              {btn} <ArrowUpDown size={14} className="text-gray-500" />
            </Button>
          ))}
          <Button className="bg-[#cc0000] hover:bg-red-700 text-white border-2 border-red-800/50 rounded-xl px-5 h-10 flex gap-2 font-bold transition-all shadow-lg shadow-red-900/20">
            Reset <RotateCcw size={16} />
          </Button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-[#11131a] border border-gray-800/50 rounded-3xl overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead className="bg-[#1a1d26]/50 border-b border-gray-800">
            <tr>
              {[
                "SL/No.", "Job Title", "Posted Date", "Location", 
                "Experience", "Bid Status", "Fixed ($)", "Hourly ($)", 
                "Proposal", "Boosted", "Total Cost", "Action"
              ].map((header) => (
                <th key={header} className="p-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={12} className="p-32 text-center">
                <div className="flex flex-col items-center gap-2 opacity-30">
                  <p className="text-xl font-bold tracking-tight text-gray-400">No Job Bids Found.</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <AddJobModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default BidJobsPage;