"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, AlertCircle, Loader2 } from "lucide-react"; 
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false); 
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true); 
    
    // * .env teke niya ashte hobe
    const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
    const adminPass = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

    // ১ সেকেন্ড দেরি করানো (Better UX এর জন্য) 
    setTimeout(() => {
      if (email === adminEmail && password === adminPass) {

        localStorage.setItem("isAdminAuthenticated", "true");

        // * “This code ensures that the user remains logged in for the specified duration, even if the browser is closed.”
        document.cookie = `isAdminAuthenticated=true; path=/; max-age=${60 * 60 * 24 * 1}`;

       
        router.push("/");
      } else {
        setError("Access Denied: Invalid Admin Credentials!");
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0b0e14] p-4 font-sans text-white">
      <div className="w-full max-w-sm bg-[#11131a] border border-gray-800 p-8 rounded-[2.5rem] shadow-2xl space-y-6">

        {/* Header Icon & Text */}
        <div className="text-center space-y-2">
          <div className="mx-auto w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-500 mb-2 border border-purple-500/20">
            <Lock size={30} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Admin Login</h1>
          <p className="text-sm text-gray-500">Only authorized users can enter</p>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="bg-red-500/10 border-red-500/50 text-red-500 py-2 rounded-xl">
            <AlertCircle size={16} />
            <AlertDescription className="text-xs">{error}</AlertDescription>
          </Alert>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4 text-left">
          <div className="space-y-2">
            <Label className="text-gray-300 ml-1">Admin Email</Label>
            <Input
              type="email"
              required
              disabled={isLoading}
              className="bg-[#1a1d26] text-white border-gray-700 h-12 rounded-xl focus-visible:ring-purple-500 transition-all"
              placeholder="mdrobinahmed57898@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-gray-300 ml-1">Password</Label>
            <Input
              type="password"
              required
              disabled={isLoading}
              className="bg-[#1a1d26] text-white border-gray-700 h-12 rounded-xl focus-visible:ring-purple-500 transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button
            disabled={isLoading}
            type="submit"
            className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all active:scale-95 shadow-lg shadow-purple-500/20"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <Loader2 className="animate-spin" size={18} />
                Verifying...
              </div>
            ) : (
              "Sign In to Dashboard"
            )}
          </Button>
        </form>

        <div className="pt-2">
          <p className="text-[10px] text-center text-gray-600 uppercase tracking-widest font-bold">Secure Access System</p>
        </div>
      </div>
    </div>
  );
}