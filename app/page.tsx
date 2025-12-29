"use client";

import React from 'react';
import {
  Card, CardHeader, CardTitle, CardContent, CardAction
} from "@/components/ui/card";
import {
  TrendingUp, Wallet, Receipt, DollarSign, Briefcase,
  BarChart3, Trophy, XCircle, Clock, Ghost, Activity, CheckSquare
} from 'lucide-react';

export default function Overview() {
  return (
    <div className="flex flex-col gap-8">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-black text-white">
          Hello, <span className="text-purple-500"> Khairul Islam </span>
        </h1>
        <div className="h-12 w-12 rounded-full border-2 border-purple-500 overflow-hidden shadow-[0_0_15px_rgba(168,85,247,0.4)]">
          <img src="https://source.unsplash.com/random/800x600" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Main Grid for Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* CARD 1: Total Profit (BDT) */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Profit (BDT)</CardTitle>
            <CardAction>
              <TrendingUp className="text-emerald-500 group-hover:scale-110 transition-transform" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$20</div>
          </CardContent>
        </Card>

        {/* CARD 2: Total Income (BDT) */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Income (BDT)</CardTitle>
            <CardAction>
              <Wallet className="text-blue-500 group-hover:scale-110 transition-transform" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$200 </div>
          </CardContent>
        </Card>

        {/* CARD 3: Total Expenses (BDT) */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Expenses (BDT)</CardTitle>
            <CardAction>
              <Receipt className="text-rose-500 group-hover:scale-110 transition-transform" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$200 </div>
          </CardContent>
        </Card>

        {/* CARD 4: Total Profit (USD) */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Profit (USD)</CardTitle>
            <CardAction>
              <TrendingUp className="text-emerald-500 group-hover:scale-110 transition-transform" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$200</div>
          </CardContent>
        </Card>

        {/* CARD 5: Total Income (USD) */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Income (USD)</CardTitle>
            <CardAction>
              <DollarSign className="text-blue-500 group-hover:scale-110 transition-transform" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$200</div>
          </CardContent>
        </Card>

        {/* CARD 6: Total Expenses (USD) */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Expenses (USD)</CardTitle>
            <CardAction>
              <Receipt className="text-rose-500 group-hover:scale-110 transition-transform" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$200</div>
          </CardContent>
        </Card>

        {/* CARD 7: Upwork Fee (USD) */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Upwork Fee (USD)</CardTitle>
            <CardAction>
              <TrendingUp className="text-orange-500 rotate-180" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$200</div>
          </CardContent>
        </Card>

        {/* CARD 8: Total Bid Jobs */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Bid Jobs</CardTitle>
            <CardAction>
              <Briefcase className="text-indigo-500" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$20</div>
          </CardContent>
        </Card>

        {/* CARD 9: Total Used Connects */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Used Connects</CardTitle>
            <CardAction>
              <BarChart3 className="text-purple-500" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$500</div>
          </CardContent>
        </Card>

        {/* CARD 10: Total Job Wins */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Job Wins</CardTitle>
            <CardAction>
              <Trophy className="text-yellow-500" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$540</div>
          </CardContent>
        </Card>

        {/* CARD 11: Total Job Loss */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Job Loss</CardTitle>
            <CardAction>
              <XCircle className="text-red-500" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$300</div>
          </CardContent>
        </Card>

        {/* CARD 12: Total Job Pending */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Job Pending</CardTitle>
            <CardAction>
              <Clock className="text-cyan-500" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$980</div>
          </CardContent>
        </Card>

        {/* CARD 13: Total Job No Response */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Job No Response</CardTitle>
            <CardAction>
              <Ghost className="text-slate-400" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$010</div>
          </CardContent>
        </Card>

        {/* CARD 14: Total Running Jobs */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Running Jobs</CardTitle>
            <CardAction>
              <Activity className="text-lime-500" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$20</div>
          </CardContent>
        </Card>

        {/* CARD 15: Total Completed Jobs */}
        <Card className="bg-[#161922]/60 border-gray-800 hover:border-purple-500/50 transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Total Completed Jobs</CardTitle>
            <CardAction>
              <CheckSquare className="text-green-500" size={20} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-white">$980</div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}