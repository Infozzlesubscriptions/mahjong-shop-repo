"use client";
import React, { useState, useEffect } from "react";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { fetchAgeGroups, createAgeGroup, updateAgeGroup, deleteAgeGroup, fetchServiceOptions, createServiceOption, updateServiceOption, deleteServiceOption } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

export default function AdminSettings() {
  const { token } = useAuth();
  
  const [ageGroups, setAgeGroups] = useState<any[]>([]);
  const [serviceOptions, setServiceOptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [venueDetails, setVenueDetails] = useState("");
  const [savingVenue, setSavingVenue] = useState(false);

  // Modals
  const [isAgeGroupModalOpen, setIsAgeGroupModalOpen] = useState(false);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  // Form states
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const { toast } = useToast();

  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean, type: 'Age Group'|'Service Option'|null, id: number|null }>({ isOpen: false, type: null, id: null });

  const loadData = async () => {
    try {
      setLoading(true);
      const [agRes, soRes] = await Promise.all([
        fetchAgeGroups(),
        fetchServiceOptions()
      ]);
      setAgeGroups(agRes);
      setServiceOptions(soRes);

      const venueRes = await fetch(process.env.NEXT_PUBLIC_API_URL + '/settings/VENUE_DETAILS').then(r => r.json()).catch(() => ({}));
      if (venueRes.value) setVenueDetails(venueRes.value);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const saveVenue = async () => {
    try {
      setSavingVenue(true);
      await fetch(process.env.NEXT_PUBLIC_API_URL + '/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ key: 'VENUE_DETAILS', value: venueDetails })
      });
      toast({ title: 'Success', description: 'Venue details updated.' });
    } catch (e) {
      toast({ title: 'Error', description: 'Failed to update venue details.', variant: 'destructive' });
    } finally {
      setSavingVenue(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSaveAgeGroup = async () => {
    if (!token) return;
    try {
      if (editingItem) {
        await updateAgeGroup(editingItem.id, { name }, token);
      } else {
        await createAgeGroup({ name }, token);
      }
      setIsAgeGroupModalOpen(false);
      toast({ title: "Age group saved successfully" });
      loadData();
    } catch (e: any) {
      console.error(e);
      toast({ title: "Failed to save age group", description: e.message, variant: "destructive" });
    }
  };

  const requestDeleteAgeGroup = (id: number) => {
    setDeleteConfirm({ isOpen: true, type: 'Age Group', id });
  };
  const confirmDelete = async () => {
    if (!token || !deleteConfirm.type || deleteConfirm.id === null) return;
    const { type, id } = deleteConfirm;
    setDeleteConfirm({ isOpen: false, type: null, id: null });

    try {
      if (type === 'Age Group') {
        await deleteAgeGroup(id, token);
      } else {
        await deleteServiceOption(id, token);
      }
      toast({ title: `${type} deleted successfully` });
      loadData();
    } catch (e: any) {
      console.error(e);
      toast({ title: `Failed to delete ${type}`, description: e.message, variant: "destructive" });
    }
  };

  const handleSaveService = async () => {
    if (!token) return;
    try {
      const payload = { 
        name, 
        description, 
        price: parseFloat(price || "0") 
      };
      if (editingItem) {
        await updateServiceOption(editingItem.id, payload, token);
      } else {
        await createServiceOption(payload, token);
      }
      setIsServiceModalOpen(false);
      toast({ title: "Service option saved successfully" });
      loadData();
    } catch (e: any) {
      console.error(e);
      toast({ title: "Failed to save service option", description: e.message, variant: "destructive" });
    }
  };

  const requestDeleteService = (id: number) => {
    setDeleteConfirm({ isOpen: true, type: 'Service Option', id });
  };

  const openAgeGroupModal = (item: any = null) => {
    setEditingItem(item);
    setName(item ? item.name : "");
    setIsAgeGroupModalOpen(true);
  };

  const openServiceModal = (item: any = null) => {
    setEditingItem(item);
    setName(item ? item.name : "");
    setDescription(item ? (item.description || "") : "");
    setPrice(item ? item.price.toString() : "");
    setIsServiceModalOpen(true);
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="mb-6">
        <h2 className="font-serif text-2xl font-bold text-stone-800">Settings</h2>
        <p className="text-stone-500 text-sm mt-1">Manage system configurations.</p>
      </div>

      <Tabs defaultValue="general">
        <TabsList className="mb-6 bg-stone-100">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="age">Age Groups</TabsTrigger>
          <TabsTrigger value="service">Service Options</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
            <h3 className="text-lg font-bold font-serif mb-2 text-stone-800">Venue Details</h3>
            <p className="text-sm text-stone-500 mb-6">This address will be displayed to customers on the Thank You page after successful booking.</p>
            <div className="space-y-4 max-w-xl">
              <textarea 
                className="w-full h-32 p-3 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF6A] bg-stone-50/50" 
                placeholder="Enter complete venue address here..."
                value={venueDetails}
                onChange={(e) => setVenueDetails(e.target.value)}
              />
              <Button onClick={saveVenue} disabled={savingVenue} className="bg-[#071F1B] hover:bg-[#113832] text-white">
                {savingVenue ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                Save Venue Details
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="age">
          <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between">
              <h2 className="text-xl font-bold font-serif text-stone-800">Age Groups</h2>
              <Button onClick={() => openAgeGroupModal()} className="bg-[#D4AF6A] hover:bg-[#C19B5A] text-white">
                <Plus className="w-4 h-4 mr-2" /> Add Age Group
              </Button>
            </div>
            <div className="divide-y divide-stone-100">
              {ageGroups.map(ag => (
                <div key={ag.id} className="p-6 flex items-center justify-between hover:bg-stone-50 transition-colors">
                  <div>
                    <h3 className="font-semibold text-stone-800">{ag.name}</h3>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => openAgeGroupModal(ag)} className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => requestDeleteAgeGroup(ag.id)} className="text-red-600 hover:text-red-700 hover:bg-red-50">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {ageGroups.length === 0 && <div className="p-6 text-stone-500">No age groups found.</div>}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="service">
          <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between">
              <h2 className="text-xl font-bold font-serif text-stone-800">Service Options (Experience)</h2>
              <Button onClick={() => openServiceModal()} className="bg-[#D4AF6A] hover:bg-[#C19B5A] text-white">
                <Plus className="w-4 h-4 mr-2" /> Add Option
              </Button>
            </div>
            <div className="divide-y divide-stone-100">
              {serviceOptions.map(so => (
                <div key={so.id} className="p-6 flex items-center justify-between hover:bg-stone-50 transition-colors">
                  <div>
                    <h3 className="font-semibold text-stone-800">{so.name} <span className="text-sm font-normal text-green-600 ml-2">+{so.price} AED</span></h3>
                    {so.description && <p className="text-sm text-stone-500 mt-1">{so.description}</p>}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => openServiceModal(so)} className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => requestDeleteService(so.id)} className="text-red-600 hover:text-red-700 hover:bg-red-50">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {serviceOptions.length === 0 && <div className="p-6 text-stone-500">No service options found.</div>}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <Dialog open={isAgeGroupModalOpen} onOpenChange={setIsAgeGroupModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingItem ? "Edit Age Group" : "New Age Group"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <Input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. 18-29 years" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAgeGroupModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveAgeGroup} className="bg-[#D4AF6A] hover:bg-[#C19B5A] text-white">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isServiceModalOpen} onOpenChange={setIsServiceModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingItem ? "Edit Service Option" : "New Service Option"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <Input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. 2 Games" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description (optional)</label>
              <Input value={description} onChange={e => setDescription(e.target.value)} placeholder="e.g. Includes equipment" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Price (AED)</label>
              <Input type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="e.g. 50" min="0" step="0.01" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsServiceModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveService} className="bg-[#D4AF6A] hover:bg-[#C19B5A] text-white">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleteConfirm.isOpen} onOpenChange={(open) => !open && setDeleteConfirm({ isOpen: false, type: null, id: null })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the {deleteConfirm.type?.toLowerCase()}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
