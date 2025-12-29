"use client";

import React, { useState } from 'react';
import { Plus, Globe, ExternalLink, Search } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AddWebsiteModal from './AddWebsiteModal';

const initialWebsites = [
  { id: 1, name: "Google", link: "https://google.com" },
  { id: 2, name: "Facebook", link: "https://facebook.com" },
  { id: 3, name: "GitHub", link: "https://github.com" },
];

const AllWebsites = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [websites, setWebsites] = useState(initialWebsites);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredWebsites = websites.filter(site => 
    site.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-[#0b0e14] min-h-screen text-white space-y-6">
      
      {/* Header Section */}
      <div className="flex justify-between items-center bg-[#11131a] p-4 rounded-2xl border border-gray-800/50 shadow-xl">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Globe className="text-purple-500" size={24} /> All Websites
        </h1>
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white gap-2 rounded-xl px-6"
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
          className="bg-[#11131a] border-gray-800 pl-10 h-11 focus-visible:ring-purple-500"
        />
      </div>

      {/* Website Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredWebsites.map((site) => (
          <div 
            key={site.id}
            className="bg-[#11131a] border border-gray-800 p-5 rounded-[1.5rem] hover:border-purple-500/50 transition-all group flex flex-col items-center text-center shadow-lg"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-500 mb-4 group-hover:bg-purple-500 group-hover:text-white transition-all">
              <Globe size={24} />
            </div>
            <h3 className="font-bold text-lg mb-4 text-gray-200">{site.name}</h3>
            
            <Button 
              asChild
              variant="outline"
              className="w-full border-gray-700 hover:bg-purple-600 hover:text-white transition-all rounded-xl gap-2"
            >
              <a href={site.link} target="_blank" rel="noopener noreferrer">
                Visit Website <ExternalLink size={14} />
              </a>
            </Button>
          </div>
        ))}
      </div>

      {/* Add Website Modal */}
      <AddWebsiteModal
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default AllWebsites;