/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/lib/supabase";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { User, Phone, FileText, MapPin, Calendar, Share2, Upload, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";


const formSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  phone: z.string().min(11, "Valid phone required"),
  passport: z.string().optional(),
  nid: z.string().min(10, "NID required"),
  dob: z.string().min(1, "DOB required"),
  homeTown: z.string().min(1, "Town required"),
  reference: z.string().optional(),
});

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  editData?: any;
}

const AddJobModal = ({ isOpen, onClose, onSuccess, editData }: ModalProps) => {
  const [showCancelAlert, setShowCancelAlert] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);


  const [selectedFiles, setSelectedFiles] = useState<{ [key: string]: File | null }>({
    image: null,
    passport: null,
    nid: null,
    others: null,
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "", phone: "", passport: "", nid: "", dob: "", homeTown: "", reference: ""
    },
  });

  useEffect(() => {
    if (editData && isOpen) {
      form.reset({
        fullName: editData.full_name || "",
        phone: editData.phone || "",
        passport: editData.passport || "",
        nid: editData.nid || "",
        dob: editData.dob || "",
        homeTown: editData.home_town || "",
        reference: editData.reference || "",
      });
    } else if (!editData && isOpen) {
      form.reset({
        fullName: "", phone: "", passport: "", nid: "", dob: "", homeTown: "", reference: ""
      });
    }
  }, [editData, isOpen, form]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFiles((prev) => ({ ...prev, [type]: e.target.files![0] }));
    }
  };

  const uploadToStorage = async (file: File, folder: string) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
    return data.publicUrl;
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      const imageUrl = selectedFiles.image ? await uploadToStorage(selectedFiles.image, 'images') : (editData?.image_url || null);
      const passportFileUrl = selectedFiles.passport ? await uploadToStorage(selectedFiles.passport, 'docs') : (editData?.passport_url || null);
      const nidFileUrl = selectedFiles.nid ? await uploadToStorage(selectedFiles.nid, 'docs') : (editData?.nid_url || null);
      const othersFileUrl = selectedFiles.others ? await uploadToStorage(selectedFiles.others, 'docs') : (editData?.others_url || null);

      const payload = {
        full_name: values.fullName,
        phone: values.phone,
        passport: values.passport,
        nid: values.nid,
        dob: values.dob,
        home_town: values.homeTown,
        reference: values.reference,
        image_url: imageUrl,
        passport_url: passportFileUrl,
        nid_url: nidFileUrl,
        others_url: othersFileUrl,
      };

      if (editData?.id) {
        const { error } = await supabase
          .from('passenger')
          .update(payload)
          .eq('id', editData.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('passenger')
          .insert([payload]);
        if (error) throw error;
      }

      setShowSuccessAlert(true);
      onSuccess();
    } catch (error: any) {
      alert("Error: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeEverything = () => {
    form.reset();
    setSelectedFiles({ image: null, passport: null, nid: null, others: null });
    setShowCancelAlert(false);
    setShowSuccessAlert(false);
    onClose();
  };

  return (
    <>
      <Dialog
        open={isOpen}
        onOpenChange={(open) =>
          !open && !isSubmitting && setShowCancelAlert(true)
        }
      >
        <DialogContent className="sm:max-w-[650px] bg-[#161922] border-gray-800 text-white rounded-[24px] max-h-[90vh] overflow-y-auto custom-scrollbar">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <span className="text-purple-500 font-bold text-2xl">
                {editData ? "✎" : "⊕"}
              </span>
              {editData ? "Edit Candidate Details" : "Add New Candidate"}
            </DialogTitle>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] text-gray-400 uppercase">
                        Full Name
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl"
                            placeholder="Ex: Rahim Ali"
                          />
                          <User
                            className="absolute left-3 top-3 text-gray-500"
                            size={16}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] text-gray-400 uppercase">
                        Phone Number
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl"
                            placeholder="017xxxxxxxx"
                          />
                          <Phone
                            className="absolute left-3 top-3 text-gray-500"
                            size={16}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="passport"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] text-gray-400 uppercase">
                        Passport Number
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl"
                            placeholder="A1234567"
                          />
                          <FileText
                            className="absolute left-3 top-3 text-gray-500"
                            size={16}
                          />
                        </div>
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="nid"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] text-gray-400 uppercase">
                        NID Number
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl"
                            placeholder="199XXXXXXXXXXXX"
                          />
                          <FileText
                            className="absolute left-3 top-3 text-gray-500"
                            size={16}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="dob"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] text-gray-400 uppercase">
                        Date of Birth
                      </FormLabel>

                      <FormControl>
                        <div className="relative">
                          <Input
                            type="date"
                            {...field}
                            className="
              bg-[#0f111a]
              border-gray-800
              text-xs
              h-10
              pl-9
              rounded-xl
              text-white
              placeholder:text-gray-400
              [&::-webkit-calendar-picker-indicator]:invert
              [&::-webkit-calendar-picker-indicator]:opacity-80
            "
                          />

                          <Calendar
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-white"
                            size={16}
                          />
                        </div>
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="homeTown"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] text-gray-400 uppercase">
                        Home Town
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl"
                            placeholder="Ex: Comilla"
                          />
                          <MapPin
                            className="absolute left-3 top-3 text-gray-500"
                            size={16}
                          />
                        </div>
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="reference"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] text-gray-400 uppercase">
                      Reference
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          {...field}
                          className="bg-[#0f111a] border-gray-800 text-xs h-10 pl-9 rounded-xl"
                          placeholder="Reference Person Name"
                        />
                        <Share2
                          className="absolute left-3 top-3 text-gray-500"
                          size={16}
                        />
                      </div>
                    </FormControl>
                  </FormItem>
                )}
              />

              <div className="space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Uploads
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {["image", "passport", "nid", "others"].map((type) => (
                    <label
                      key={type}
                      className={`group flex flex-col items-center justify-center h-20 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                        selectedFiles[type] ||
                        (editData && editData[`${type}_url`])
                          ? "border-green-500 bg-green-500/5"
                          : "border-gray-800 bg-[#0f111a] hover:border-purple-600"
                      }`}
                    >
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => handleFileChange(e, type)}
                        accept={type === "image" ? "image/*" : "*/*"}
                      />
                      {selectedFiles[type] ||
                      (editData && editData[`${type}_url`]) ? (
                        <CheckCircle2 size={16} className="text-green-500" />
                      ) : (
                        <Upload
                          size={16}
                          className="text-gray-600 group-hover:text-purple-500 mb-1"
                        />
                      )}
                      <span className="text-[10px] font-medium uppercase text-gray-500">
                        {selectedFiles[type]
                          ? "Selected"
                          : editData?.[`${type}_url`]
                          ? "File Exist"
                          : type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <DialogFooter className="gap-3 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  disabled={isSubmitting}
                  onClick={() => setShowCancelAlert(true)}
                  className="rounded-xl h-10 text-xs text-gray-400 hover:bg-red-600 hover:text-white font-bold cursor-pointer"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-purple-600 hover:bg-purple-700 rounded-xl h-10 px-8 text-xs font-bold transition-all active:scale-95 cursor-pointer"
                >
                  {isSubmitting ? (
                    <Loader2 className="animate-spin mr-2 h-4 w-4" />
                  ) : editData ? (
                    "Update Data"
                  ) : (
                    "Save Passenger"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Success Alert */}
      <AlertDialog open={showSuccessAlert} onOpenChange={setShowSuccessAlert}>
        <AlertDialogContent className="bg-[#1c202b] border-gray-800 text-white rounded-3xl text-center">
          <div className="flex flex-col items-center py-4">
            <CheckCircle2 size={48} className="text-green-500 mb-3" />
            <AlertDialogHeader>
              <AlertDialogTitle className="text-xl">
                Successfully {editData ? "Updated" : "Saved"}!
              </AlertDialogTitle>
              <AlertDialogDescription className="text-gray-400">
                Candidate records have been synchronized with the database.
              </AlertDialogDescription>
            </AlertDialogHeader>
          </div>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={closeEverything}
              className="bg-purple-600 rounded-xl px-12"
            >
              Close
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Discard Alert */}
      <AlertDialog open={showCancelAlert} onOpenChange={setShowCancelAlert}>
        <AlertDialogContent className="bg-[#1c202b] border-gray-800 text-white rounded-3xl">
          <AlertDialogHeader>
            <div className="flex items-center gap-2 text-red-500 mb-2">
              <AlertCircle size={20} />
              <AlertDialogTitle>Discard Changes?</AlertDialogTitle>
            </div>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-gray-800 border-none cursor-pointer text-white rounded-xl">
              Continue Editing
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={closeEverything}
              className="bg-red-600 hover:bg-red-700 hover:text-white rounded-xl text-white border-none cursor-pointer"
            >
              Yes, Discard
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default AddJobModal;