"use client";

import React from 'react';
import { useForm } from "react-hook-form";
import { X, Calendar, ChevronDown } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddJobModal = ({ isOpen, onClose }: ModalProps) => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    console.log("Form Data:", data);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-[#161922] border border-gray-800 w-full max-w-2xl rounded-[32px] shadow-3xl overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-800 bg-[#1c202b]/50">
          <h2 className="text-2xl font-black text-white tracking-tight">Add Jobs</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full transition-colors text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6 max-h-[85vh] overflow-y-auto custom-scrollbar">
          
          {/* Job Title */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-300 ml-1 uppercase tracking-wider">Job Title</label>
            <input 
              {...register("jobTitle")} 
              placeholder="React Developer Needed" 
              className="w-full bg-[#0f111a] border-2 border-gray-800 rounded-2xl p-4 text-white focus:border-purple-600/50 outline-none transition-all shadow-inner" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Posted Date */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-300 ml-1 uppercase tracking-wider">Posted Date</label>
              <div className="relative group">
                <input 
                  type="date" 
                  {...register("postedDate")} 
                  className="w-full bg-[#0f111a] border-2 border-gray-800 rounded-2xl p-4 text-white focus:border-purple-600/50 outline-none appearance-none transition-all" 
                />
                <Calendar className="absolute right-4 top-4.5 text-gray-500 group-focus-within:text-purple-500 transition-colors" size={20} />
              </div>
            </div>

            {/* Client Location */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-300 ml-1 uppercase tracking-wider">Client Location</label>
              <input 
                {...register("location")} 
                placeholder="USA / Remote" 
                className="w-full bg-[#0f111a] border-2 border-gray-800 rounded-2xl p-4 text-white focus:border-purple-600/50 outline-none transition-all" 
              />
            </div>

            {/* Experience */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-300 ml-1 uppercase tracking-wider">Experience</label>
              <div className="relative">
                <select {...register("experience")} className="w-full bg-[#0f111a] border-2 border-gray-800 rounded-2xl p-4 text-gray-300 appearance-none outline-none focus:border-purple-600/50 transition-all cursor-pointer">
                  <option>Entry Level</option>
                  <option>Intermediate</option>
                  <option>Expert</option>
                </select>
                <ChevronDown className="absolute right-4 top-5 text-gray-500 pointer-events-none" size={18} />
              </div>
            </div>

            {/* Bid Status */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-300 ml-1 uppercase tracking-wider">Bid Status</label>
              <div className="relative">
                <select {...register("bidStatus")} className="w-full bg-[#0f111a] border-2 border-gray-800 rounded-2xl p-4 text-gray-300 appearance-none outline-none focus:border-purple-600/50 transition-all cursor-pointer">
                  <option>Pending</option>
                  <option>Interviewing</option>
                  <option>Rejected</option>
                </select>
                <ChevronDown className="absolute right-4 top-5 text-gray-500 pointer-events-none" size={18} />
              </div>
            </div>

            {/* Price Inputs */}
            {[
              { id: "priceFixed", label: "Price Fixed ($)", placeholder: "150" },
              { id: "priceHourly", label: "Price Hourly ($)", placeholder: "20" },
              { id: "proposalConnects", label: "Proposal Connects", placeholder: "12" },
              { id: "boostedConnects", label: "Boosted Connects", placeholder: "4" }
            ].map((field) => (
              <div key={field.id} className="space-y-2">
                <label className="text-sm font-bold text-gray-300 ml-1 uppercase tracking-wider">{field.label}</label>
                <input 
                  type="number" 
                  {...register(field.id)} 
                  placeholder={field.placeholder} 
                  className="w-full bg-[#0f111a] border-2 border-gray-800 rounded-2xl p-4 text-white focus:border-purple-600/50 outline-none transition-all" 
                />
              </div>
            ))}
          </div>

          <Button type="button" className="w-full bg-[#1c202b] border-2 border-gray-800 hover:bg-gray-800 text-gray-300 py-7 rounded-2xl font-black text-lg gap-2 shadow-xl">
            + Add Another Job
          </Button>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 pt-6 border-t border-gray-800">
            <Button 
              type="button" 
              onClick={onClose} 
              className="bg-[#cc0000] hover:bg-red-700 text-white border-2 border-red-800/50 rounded-2xl px-10 h-14 font-black transition-all"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="bg-purple-600 hover:bg-purple-700 text-white border-2 border-purple-500 rounded-2xl px-10 h-14 font-black shadow-lg shadow-purple-900/30 transition-all"
            >
              Add Job
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddJobModal;