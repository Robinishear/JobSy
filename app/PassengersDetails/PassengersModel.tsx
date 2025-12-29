"use client";

import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { User, Phone, FileText, MapPin, Calendar, Share2, Upload, CheckCircle2, AlertCircle } from "lucide-react";

const formSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  phone: z.string().min(11, "Valid phone required"),
  passport: z.string().optional(),
  nid: z.string().min(10, "NID required"),
  dob: z.string().min(1, "DOB required"),
  homeTown: z.string().min(1, "Town required"),
  reference: z.string().optional(),
  image: z.any().optional(),
  passportFile: z.any().optional(),
  nidFile: z.any().optional(),
  othersFile: z.any().optional(),
});

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PassengersModel = ({ isOpen, onClose }: ModalProps) => {
  const [showCancelAlert, setShowCancelAlert] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "", phone: "", passport: "", nid: "", dob: "", homeTown: "", reference: "",
    },
  });

  const fileInputRefs = {
    image: useRef<HTMLInputElement>(null),
    passport: useRef<HTMLInputElement>(null),
    nid: useRef<HTMLInputElement>(null),
    others: useRef<HTMLInputElement>(null),
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log("Submitted Data:", values);
    setShowSuccessAlert(true);
  };

  const closeEverything = () => {
    form.reset();
    setShowCancelAlert(false);
    setShowSuccessAlert(false);
    onClose();
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={(open) => !open && setShowCancelAlert(true)}>
        <DialogContent className="sm:max-w-[650px] bg-[#161922] border-gray-800 text-white rounded-[24px] max-h-[90vh] overflow-y-auto custom-scrollbar">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <PlusCircle className="text-purple-500" /> Add New Candidate
            </DialogTitle>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Full Name */}
                <FormField control={form.control} name="fullName" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] text-gray-400">FULL NAME</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input {...field} className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl" placeholder="Ex: Rahim Ali" />
                        <User className="absolute left-3 top-3 text-gray-500" size={16} />
                      </div>
                    </FormControl>
                    <FormMessage className="text-[10px]" />
                  </FormItem>
                )} />

                {/* 2. Phone Number */}
                <FormField control={form.control} name="phone" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] text-gray-400">PHONE NUMBER</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input {...field} className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl" placeholder="017xxxxxxxx" />
                        <Phone className="absolute left-3 top-3 text-gray-500" size={16} />
                      </div>
                    </FormControl>
                    <FormMessage className="text-[10px]" />
                  </FormItem>
                )} />

                {/* 3. Passport Number */}
                <FormField control={form.control} name="passport" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] text-gray-400">PASSPORT NUMBER</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input {...field} className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl" placeholder="A1234567" />
                        <FileText className="absolute left-3 top-3 text-gray-500" size={16} />
                      </div>
                    </FormControl>
                  </FormItem>
                )} />

                {/* 4. NID Number */}
                <FormField control={form.control} name="nid" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] text-gray-400">NID NUMBER</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input {...field} className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl" placeholder="199XXXXXXXXXXXX" />
                        <FileText className="absolute left-3 top-3 text-gray-500" size={16} />
                      </div>
                    </FormControl>
                    <FormMessage className="text-[10px]" />
                  </FormItem>
                )} />

                {/* 5. Date of Birth */}
                <FormField control={form.control} name="dob" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] text-gray-400">DATE OF BIRTH</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input type="date" {...field} className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl text-gray-400" />
                        <Calendar className="absolute left-3 top-3 text-gray-500" size={16} />
                      </div>
                    </FormControl>
                  </FormItem>
                )} />

                {/* 6. Home Town */}
                <FormField control={form.control} name="homeTown" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] text-gray-400">HOME TOWN</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input {...field} className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl" placeholder="Ex: Comilla" />
                        <MapPin className="absolute left-3 top-3 text-gray-500" size={16} />
                      </div>
                    </FormControl>
                  </FormItem>
                )} />
              </div>

              {/* 7. Reference */}
              <FormField control={form.control} name="reference" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[10px] text-gray-400">REFERENCE</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input {...field} className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl" placeholder="Reference Person Name" />
                      <Share2 className="absolute left-3 top-3 text-gray-500" size={16} />
                    </div>
                  </FormControl>
                </FormItem>
              )} />

              {/* Upload Features */}
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Upload Features (Optional)</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {[{ id: "image", label: "Image" }, { id: "passport", label: "Passport" }, { id: "nid", label: "NID" }, { id: "others", label: "Others" }].map((item) => (
                    <div
                      key={item.id}
                      onClick={() => (fileInputRefs as any)[item.id].current?.click()}
                      className="group flex flex-col items-center justify-center h-20 border-2 border-dashed border-gray-800 rounded-2xl bg-[#0f111a] hover:border-purple-600 hover:bg-purple-600/5 transition-all cursor-pointer"
                    >
                      <Upload size={16} className="text-gray-600 group-hover:text-purple-500 mb-1" />
                      <span className="text-[10px] text-gray-500 group-hover:text-white font-medium">{item.label}</span>
                      <input type="file" className="hidden" ref={(fileInputRefs as any)[item.id]} />
                    </div>
                  ))}
                </div>
              </div>

              <DialogFooter className="gap-3 pt-2">
                <Button type="button" variant="ghost" onClick={() => setShowCancelAlert(true)} className="rounded-xl h-10 text-xs text-gray-400 hover:bg-red-500/10 hover:text-red-500">Cancel</Button>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700 rounded-xl h-10 px-8 text-xs font-bold shadow-lg shadow-purple-900/20 transition-all active:scale-95">Save Candidate Data</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* ⚠️ Cancel Confirmation Alert */}
      <AlertDialog open={showCancelAlert} onOpenChange={setShowCancelAlert}>
        <AlertDialogContent className="bg-[#1c202b] border-gray-800 text-white rounded-3xl">
          <AlertDialogHeader>
            <div className="flex items-center gap-2 text-red-500 mb-2">
              <AlertCircle size={20} />
              <AlertDialogTitle>Discard Changes?</AlertDialogTitle>
            </div>
            <AlertDialogDescription className="text-gray-400 text-xs">
              Are you sure? You will lose all the information you have entered.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-gray-800 border-none text-white hover:bg-gray-700 rounded-xl">Continue Editing</AlertDialogCancel>
            <AlertDialogAction onClick={closeEverything} className="bg-red-600 hover:bg-red-700 rounded-xl text-white border-none">Yes, Discard</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ✅ Save Success Alert */}
      <AlertDialog open={showSuccessAlert} onOpenChange={setShowSuccessAlert}>
        <AlertDialogContent className="bg-[#1c202b] border-gray-800 text-white rounded-3xl text-center">
          <div className="flex flex-col items-center justify-center py-4">
            <CheckCircle2 size={48} className="text-green-500 mb-3" />
            <AlertDialogHeader>
              <AlertDialogTitle className="text-xl">Saved Successfully!</AlertDialogTitle>
              <AlertDialogDescription className="text-gray-400">
                The candidate information has been securely added.
              </AlertDialogDescription>
            </AlertDialogHeader>
          </div>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction onClick={closeEverything} className="bg-purple-600 hover:bg-purple-700 rounded-xl px-12">Done</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

const PlusCircle = ({ className }: { className?: string }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></svg>
);

export default PassengersModel;