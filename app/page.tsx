"use client";

import {
  Card, CardHeader, CardTitle, CardContent, CardAction
} from "@/components/ui/card";
import {
  TrendingUp,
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

      {/* Main Grid for Cards
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        CARD 1: Total Profit (BDT)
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
      </div> */}
    </div>
  );
}