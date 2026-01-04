"use client";

import React, { useState } from 'react';
import { supabase } from "@/lib/supabase";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

interface AddWebsiteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void; // নতুন ডাটা যোগ হলে লিস্ট রিফ্রেশ করার জন্য
}

const AddWebsiteModal = ({ isOpen, onClose, onSuccess }: AddWebsiteModalProps) => {
    const [name, setName] = useState("");
    const [link, setLink] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        if (!name || !link) return alert("Please fill all fields");
        
        setLoading(true);
        const { error } = await supabase
            .from("websites")
            .insert([{ name, link }]);

        if (error) {
            alert(error.message);
        } else {
            setName("");
            setLink("");
            onSuccess(); // লিস্ট আপডেট করবে
            onClose();   // মোডাল বন্ধ করবে
        }
        setLoading(false);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-[#11131a] border-gray-800 text-white rounded-[2rem] max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">Add New Website</DialogTitle>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Website Name</Label>
                        <Input 
                            id="name" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Google" 
                            className="bg-[#1a1d26] border-gray-700 focus-visible:ring-purple-500" 
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="link">Website Link (URL)</Label>
                        <Input 
                            id="link" 
                            value={link}
                            onChange={(e) => setLink(e.target.value)}
                            placeholder="https://example.com" 
                            className="bg-[#1a1d26] border-gray-700 focus-visible:ring-purple-500" 
                        />
                    </div>
                </div>

                <DialogFooter className="gap-2">
                    <Button variant="ghost" onClick={onClose} disabled={loading} className="hover:bg-gray-800 text-gray-400">
                        Cancel
                    </Button>
                    <Button 
                        onClick={handleSave} 
                        disabled={loading}
                        className="bg-purple-600 hover:bg-purple-700 px-8 font-bold"
                    >
                        {loading ? <Loader2 className="animate-spin" size={18} /> : "Save Website"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default AddWebsiteModal;