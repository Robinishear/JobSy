"use client";

import React, { useEffect, useState } from 'react';
import { 
  Plus, Globe, ExternalLink, Search, Loader2, Trash2 
} from 'lucide-react';
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AddWebsiteModal from './AddWebsiteModal';

const AllWebsites = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [websites, setWebsites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchWebsites = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("websites")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setWebsites(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchWebsites();
  }, []);

  // ডিলিট ফাংশন
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this website?");
    if (!confirmDelete) return;

    const { error } = await supabase
      .from("websites")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Error deleting website: " + error.message);
    } else {
      // ডিলিট সফল হলে লিস্ট আপডেট করা
      fetchWebsites();
    }
  };

  const filteredWebsites = websites.filter(site => 
    site.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-[#0b0e14] min-h-screen text-white space-y-6">
      
      {/* Header Section */}
      <div className="flex justify-between items-center bg-[#11131a] p-4 rounded-2xl border border-gray-800/50 shadow-xl">
        <h1 className="text-xl font-bold flex items-center gap-2 italic">
          <Globe className="text-purple-500" size={24} /> All Websites ({websites.length})
        </h1>
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white gap-2 rounded-xl px-6 font-bold"
        >
          <Plus size={18} /> Add Website
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
        <Input 
          placeholder="Search website name..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-[#11131a] border-gray-800 pl-10 h-11 focus-visible:ring-purple-500 text-[14px]"
        />
      </div>

      {/* Loading & Grid Section */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-purple-500" size={40} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredWebsites.map((site) => (
            <div 
              key={site.id}
              className="bg-[#11131a] border border-gray-800 p-5 rounded-[1.5rem] hover:border-purple-500/50 transition-all group relative flex flex-col items-center text-center shadow-lg"
            >
              {/* ডিলিট বাটন (কার্ডের ডান কোণায়) */}
              <button 
                onClick={() => handleDelete(site.id)}
                className="absolute top-3 right-3 p-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                title="Delete Website"
              >
                <Trash2 size={16} />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-500 mb-4 group-hover:bg-purple-500 group-hover:text-white transition-all">
                <Globe size={24} />
              </div>
              
              <h3 className="font-bold text-[16px] mb-4 text-gray-200">{site.name}</h3>
              
              <Button 
                asChild
                variant="outline"
                className="w-full border-gray-700 bg-cyan-400 hover:bg-purple-600 hover:text-white transition-all rounded-xl gap-2 text-[13px]"
              >
                <a href={site.link} target="_blank" rel="noopener noreferrer">
                  Visit Website <ExternalLink size={14} />
                </a>
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Add Website Modal */}
      <AddWebsiteModal
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchWebsites} 
      />
    </div>
  );
};

export default AllWebsites;