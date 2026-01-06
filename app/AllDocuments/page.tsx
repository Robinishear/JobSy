/* eslint-disable react-hooks/purity */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from 'react';
import {
    Search, 
    RotateCcw, 
    User, 
    FileText, 
    Download,      // এটি যোগ করা হয়েছে
    ExternalLink,  // এটি আপনার এরর ফিক্স করবে
    X,
    Loader2, 
    Image as ImageIcon, 
    MapPin, 
    Calendar, 
    Phone, 
    Fingerprint, 
    Info
} from 'lucide-react';
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const AllDocuments = () => {
    const [passengers, setPassengers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState<any>(null);

    const [searchName, setSearchName] = useState("");
    const [searchPassport, setSearchPassport] = useState("");
    const [searchRef, setSearchRef] = useState("");

    const fetchPassengers = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from("passenger")
            .select("*")
            .order("created_at", { ascending: false });

        if (!error) setPassengers(data || []);
        setLoading(false);
    };

    useEffect(() => { fetchPassengers(); }, []);

    // ডাউনলোড হ্যান্ডলার (ব্লোব মেথড)
    const handleDownload = async (fileUrl: string, fileName: string) => {
        try {
            const response = await fetch(fileUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `${fileName}_${Date.now()}`); 
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Download error:", error);
            alert("ফাইলটি ডাউনলোড করতে সমস্যা হচ্ছে।");
        }
    };

    const handleReset = () => {
        setSearchName(""); setSearchPassport(""); setSearchRef("");
    };

    const filteredData = passengers.filter((user) => (
        user.full_name.toLowerCase().includes(searchName.toLowerCase()) &&
        (user.passport || "").toLowerCase().includes(searchPassport.toLowerCase()) &&
        (user.reference || "").toLowerCase().includes(searchRef.toLowerCase())
    ));

    return (
      <div className="p-6 bg-[#0b0e14] min-h-screen text-white space-y-6">
        <h1 className="text-3xl font-bold text-gray-200">
          All Passengers Documents
        </h1>

        {/* 1. Filter Section */}
        <div className="flex flex-col lg:flex-row items-center gap-3 bg-[#11131a] p-5 rounded-[2rem] border border-gray-800/50 shadow-xl">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-3 text-gray-500" size={18} />
            <Input
              placeholder="Search by Name..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="bg-[#1a1d26] border-gray-700 pl-10 h-11 rounded-2xl"
            />
          </div>
          <Input
            placeholder="Passport..."
            value={searchPassport}
            onChange={(e) => setSearchPassport(e.target.value)}
            className="flex-1 bg-[#1a1d26] border-gray-700 h-11 rounded-2xl"
          />
          <Input
            placeholder="Reference..."
            value={searchRef}
            onChange={(e) => setSearchRef(e.target.value)}
            className="flex-1 bg-[#1a1d26] border-gray-700 h-11 rounded-2xl"
          />
          <Button
            onClick={handleReset}
            variant="outline"
            className="rounded-2xl h-11 px-6 bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500 hover:text-white transition-all"
          >
            <RotateCcw size={16} className="mr-2" /> Reset
          </Button>
        </div>

        {/* 2. Card Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-purple-500" size={40} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredData.map((user) => (
              <div
                key={user.id}
                onClick={() => setSelectedUser(user)}
                className="bg-[#11131a] border border-gray-800 p-6 rounded-[2.5rem] hover:border-purple-500/50 hover:bg-[#161922] transition-all cursor-pointer group shadow-lg"
              >
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 rounded-[1.5rem] bg-purple-500/10 border border-purple-500/20 overflow-hidden shadow-inner">
                    {user.image_url ? (
                      <img
                        src={user.image_url}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <User className="w-full h-full p-5 text-purple-500" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-100 group-hover:text-purple-400 transition-colors">
                      {user.full_name}
                    </h3>
                    <p className="text-xs text-amber-500 font-mono mt-1">
                      {user.passport || "NO PASSPORT"}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] px-2 py-0.5 bg-gray-800 rounded-full text-gray-400">
                        Ref: {user.reference || "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 3. Detailed Profile Modal */}
        {selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
              onClick={() => setSelectedUser(null)}
            />

            <div className="relative bg-[#0f1117] border border-gray-800 w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] overflow-y-auto">
              {/* Left Side: Profile Info */}
              <div className="md:w-1/3 bg-[#161922] p-8 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-gray-800">
                <div className="w-32 h-32 rounded-[2rem] border-4 border-purple-500/20 overflow-hidden mb-4 shadow-2xl">
                  <img
                    src={selectedUser.image_url}
                    className="w-full h-full object-cover"
                    alt=""
                  />
                </div>
                <h2 className="text-xl font-black text-white">
                  {selectedUser.full_name}
                </h2>
                <p className="text-purple-500 text-xs font-bold uppercase tracking-widest mt-1">
                  Candidate
                </p>

                <div className="mt-8 w-full space-y-3">
                  <div className="bg-[#0b0e14] p-3 rounded-2xl border border-gray-800">
                    <p className="text-[9px] text-gray-500 uppercase">
                      Phone Number
                    </p>
                    <p className="text-sm font-bold text-amber-500">
                      {selectedUser.phone}
                    </p>
                  </div>
                  <div className="bg-[#0b0e14] p-3 rounded-2xl border border-gray-800">
                    <p className="text-[9px] text-gray-500 uppercase">
                      Hometown
                    </p>
                    <p className="text-sm font-bold text-blue-400">
                      {selectedUser.home_town}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side: Details & DOWNLOADS */}
              <div className="md:w-2/3 p-8 space-y-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Info className="text-purple-500" size={20} /> Full
                    Information
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedUser(null)}
                    className="rounded-full h-8 w-8 hover:bg-red-500/20 hover:text-red-500"
                  >
                    <X size={20} />
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] text-gray-500 uppercase flex items-center gap-1">
                      <Fingerprint size={12} /> NID Number
                    </p>
                    <p className="text-sm text-gray-200 font-semibold">
                      {selectedUser.nid}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-gray-500 uppercase flex items-center gap-1">
                      <Calendar size={12} /> Date of Birth
                    </p>
                    <p className="text-sm text-gray-200 font-semibold">
                      {selectedUser.dob}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-gray-500 uppercase flex items-center gap-1">
                      <FileText size={12} /> Passport No
                    </p>
                    <p className="text-sm text-gray-200 font-semibold">
                      {selectedUser.passport || "Not Provided"}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-gray-500 uppercase flex items-center gap-1">
                      <User size={12} /> Reference
                    </p>
                    <p className="text-sm text-gray-200 font-semibold">
                      {selectedUser.reference || "Direct"}
                    </p>
                  </div>
                </div>

                {/* Document Section */}
                <div className="space-y-3 pt-4 border-t border-gray-800">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Available Documents
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      {
                        label: "Passport Copy",
                        url: selectedUser.passport_url,
                        fileName: "Passport",
                        icon: <FileText size={16} />,
                      },
                      {
                        label: "NID Document",
                        url: selectedUser.nid_url,
                        fileName: "NID",
                        icon: <Fingerprint size={16} />,
                      },
                      {
                        label: "Profile Image",
                        url: selectedUser.image_url,
                        fileName: "Photo",
                        icon: <ImageIcon size={16} />,
                      },
                      {
                        label: "Additional Files",
                        url: selectedUser.others_url,
                        fileName: "Others",
                        icon: <ExternalLink size={16} />,
                      },
                    ].map((doc, idx) =>
                      doc.url ? (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-3 bg-[#161922] border border-gray-800 rounded-xl hover:border-green-500/50 transition-all group"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-purple-500">{doc.icon}</span>
                            <span className="text-xs text-gray-300 group-hover:text-white">
                              {doc.label}
                            </span>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() =>
                              handleDownload(
                                doc.url!,
                                `${selectedUser.full_name}_${doc.fileName}`
                              )
                            }
                            className="h-8 w-8 p-0 text-gray-400 hover:text-green-500 hover:bg-green-500/10 rounded-lg"
                          >
                            <Download size={16} />
                          </Button>
                        </div>
                      ) : (
                        <div
                          key={idx}
                          className="p-3 border border-dashed border-gray-800 rounded-xl opacity-30 flex items-center gap-3"
                        >
                          <span className="text-gray-600">{doc.icon}</span>
                          <span className="text-xs text-gray-600">
                            {doc.label} (Empty)
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>

                <Button
                  onClick={() => setSelectedUser(null)}
                  className="w-full bg-purple-600 hover:bg-purple-700 h-12 rounded-2xl font-bold mt-4 shadow-xl shadow-purple-900/20"
                >
                  Close Profile
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
};

export default AllDocuments;