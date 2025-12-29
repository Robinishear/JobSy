"use client";

import React, { useState } from 'react';
import {
    Search,
    RotateCcw,
    User,
    FileText,
    ExternalLink,
    X
} from 'lucide-react';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { dummyPassengers } from '../dummyPassengers';

const AllDocuments = () => {
    const [selectedUser, setSelectedUser] = useState<any>(null);

    // States for Search
    const [searchName, setSearchName] = useState("");
    const [searchPassport, setSearchPassport] = useState("");
    const [searchRef, setSearchRef] = useState("");

    const handleReset = () => {
        setSearchName("");
        setSearchPassport("");
        setSearchRef("");
    };

    // Search Logic
    const filteredData = dummyPassengers.filter((user) => {
        return (
            user.fullName.toLowerCase().includes(searchName.toLowerCase()) &&
            user.passport.toLowerCase().includes(searchPassport.toLowerCase()) &&
            user.reference.toLowerCase().includes(searchRef.toLowerCase())
        );
    });

    return (
        <div className="p-6 bg-[#0b0e14] min-h-screen text-white space-y-6">

            {/* 1. Filter Section (shadcn Input & Button) */}
            <div className="flex flex-col lg:flex-row items-center gap-3 bg-[#11131a] p-4 rounded-2xl border border-gray-800/50 shadow-xl">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-3 text-gray-500" size={16} />
                    <Input
                        placeholder="Search by Name..."
                        value={searchName}
                        onChange={(e) => setSearchName(e.target.value)}
                        className="bg-[#1a1d26] border-gray-700 pl-10 focus-visible:ring-purple-500 h-11"
                    />
                </div>
                <div className="flex-1 w-full">
                    <Input
                        placeholder="Passport Number..."
                        value={searchPassport}
                        onChange={(e) => setSearchPassport(e.target.value)}
                        className="bg-[#1a1d26] border-gray-700 focus-visible:ring-purple-500 h-11"
                    />
                </div>
                <div className="flex-1 w-full">
                    <Input
                        placeholder="References..."
                        value={searchRef}
                        onChange={(e) => setSearchRef(e.target.value)}
                        className="bg-[#1a1d26] border-gray-700 focus-visible:ring-purple-500 h-11"
                    />
                </div>
                <Button
                    variant="destructive"
                    onClick={handleReset}
                    className="h-11 px-6 flex gap-2 font-bold transition-all active:scale-95"
                >
                    <RotateCcw size={16} /> Reset
                </Button>
            </div>

            {/* 2. Grid Layout (3 cards per row) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {filteredData.map((user) => (
                    <div
                        key={user.id}
                        onClick={() => setSelectedUser(user)}
                        className="bg-[#11131a] border border-gray-800 p-5 rounded-2xl hover:border-purple-500/50 hover:bg-[#161922] transition-all cursor-pointer group shadow-lg"
                    >
                        <div className="flex items-center gap-4">
                            {/* Image Icon Area */}
                            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 group-hover:scale-105 transition-transform">
                                {user.image ? (
                                    <img src={user.image} alt="" className="w-full h-full rounded-2xl object-cover" />
                                ) : (
                                    <User className="text-purple-500" size={32} />
                                )}
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-200 group-hover:text-purple-400 transition-colors">{user.fullName}</h3>
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Passport Number</p>
                                <p className="text-sm font-mono text-gray-400">{user.passport}</p>
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-800/50 flex justify-between items-center">
                            <span className="text-[10px] bg-gray-800 px-2 py-1 rounded text-gray-400">Ref: {user.reference}</span>
                            <span className="text-[10px] text-purple-500 font-bold">View Docs →</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* 3. Document Modal (shadcn style) */}
            {selectedUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setSelectedUser(null)} />

                    {/* Modal Card */}
                    <div className="relative bg-[#11131a] border border-gray-800 w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-8 border-b border-gray-800 flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-bold">All Documents</h2>
                                <p className="text-xs text-purple-500 mt-1">{selectedUser.fullName}</p>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => setSelectedUser(null)} className="rounded-full">
                                <X size={20} />
                            </Button>
                        </div>

                        <div className="p-8 space-y-4">
                            {[
                                { name: "1. Passport.pdf", link: "#" },
                                { name: "2. Nid.pdf", link: "#" },
                                { name: "3. Image.jpg", link: "#" }
                            ].map((doc, idx) => (
                                <a
                                    key={idx}
                                    href={doc.link}
                                    target="_blank"
                                    className="flex items-center justify-between p-4 bg-[#1a1d26] border border-gray-800 rounded-2xl hover:border-purple-500 hover:bg-purple-500/5 transition-all group"
                                >
                                    <div className="flex items-center gap-4">
                                        <FileText className="text-purple-500" size={20} />
                                        <span className="text-sm font-medium text-gray-300 group-hover:text-white">{doc.name}</span>
                                    </div>
                                    <ExternalLink size={16} className="text-gray-600 group-hover:text-purple-500" />
                                </a>
                            ))}
                        </div>

                        <div className="p-8">
                            <Button onClick={() => setSelectedUser(null)} className="w-full bg-purple-600 hover:bg-purple-700 h-12 rounded-xl font-bold">
                                Done
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AllDocuments;