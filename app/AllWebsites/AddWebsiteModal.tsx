"use client";

import React from 'react';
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

interface AddWebsiteModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const AddWebsiteModal = ({ isOpen, onClose }: AddWebsiteModalProps) => {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-[#11131a] border-gray-800 text-white rounded-[2rem] max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">Add New Website</DialogTitle>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Website Name</Label>
                        <Input id="name" placeholder="e.g. Google" className="bg-[#1a1d26] border-gray-700 focus-visible:ring-purple-500" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="link">Website Link (URL)</Label>
                        <Input id="link" placeholder="https://example.com" className="bg-[#1a1d26] border-gray-700 focus-visible:ring-purple-500" />
                    </div>
                </div>

                <DialogFooter className="gap-2">
                    <Button variant="ghost" onClick={onClose} className="hover:bg-gray-800 text-gray-400">
                        Cancel
                    </Button>
                    <Button className="bg-purple-600 hover:bg-purple-700 px-8 font-bold">
                        Save Website
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default AddWebsiteModal;