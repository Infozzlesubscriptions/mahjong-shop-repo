"use client";
import React, { useState, useEffect } from "react";
import { Plus, Edit2, X, Calendar as CalendarIcon, Clock, Trash2 } from "lucide-react";
import { formatTime12h } from "@/lib/utils";
import { 
  fetchWeeklySchedules, upsertWeeklySchedule, deleteWeeklySchedule, 
  fetchDateOverrides, upsertDateOverride, deleteDateOverride 
} from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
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
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import dayjs from "dayjs";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function AdminAvailability() {
  const { token } = useAuth();
  const { toast } = useToast();
  
  const [schedules, setSchedules] = useState<any[]>([]);
  const [overrides, setOverrides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Weekly Schedule Modal
  const [isSchedModalOpen, setIsSchedModalOpen] = useState(false);
  const [dayOfWeek, setDayOfWeek] = useState(1);
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("22:00");
  const [capacity, setCapacity] = useState(4);

  // Override Modal
  const [isOverrideModalOpen, setIsOverrideModalOpen] = useState(false);
  const [dateStr, setDateStr] = useState("");
  const [isClosed, setIsClosed] = useState(false);
  const [custStart, setCustStart] = useState("10:00");
  const [custEnd, setCustEnd] = useState("22:00");

  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [selectedExceptionDate, setSelectedExceptionDate] = useState<Date | undefined>();
  const [activeTab, setActiveTab] = useState("weekly");
  
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; type: 'shift' | 'override' | null; id: number | null }>({ isOpen: false, type: null, id: null });

  const loadData = async (isInitial = false) => {
    try {
      if (isInitial) setLoading(true);
      const [scheds, ovrs] = await Promise.all([
        fetchWeeklySchedules(token!),
        fetchDateOverrides(token!)
      ]);
      setSchedules(scheds);
      setOverrides(ovrs);
    } catch (e: any) {
      console.error(e);
      toast({ title: "Failed to load availability data", variant: "destructive" });
    } finally {
      if (isInitial) setLoading(false);
    }
  };

  useEffect(() => {
    if (token) loadData(true);
  }, [token]);

  const handleSaveSchedule = async () => {
    try {
      await upsertWeeklySchedule({ dayOfWeek, startTime, endTime, capacity }, token!);
      toast({ title: "Schedule saved successfully" });
      setIsSchedModalOpen(false);
      loadData();
    } catch (e: any) {
      toast({ title: "Failed to save schedule", description: e.message, variant: "destructive" });
    }
  };

  const handleDeleteSchedule = async (id: number) => {
    try {
      await deleteWeeklySchedule(id, token!);
      toast({ title: "Shift deleted" });
      loadData();
    } catch (e: any) {
      toast({ title: "Failed to delete shift", description: e.message, variant: "destructive" });
    }
  };

  const handleSaveOverride = async () => {
    try {
      if (!dateStr) return toast({ title: "Date is required", variant: "destructive" });
      await upsertDateOverride({ 
        date: new Date(dateStr).toISOString(), 
        isClosed, 
        customStartTime: custStart, 
        customEndTime: custEnd,
        customCapacity: capacity
      }, token!);
      toast({ title: "Override saved successfully" });
      setIsOverrideModalOpen(false);
      loadData();
    } catch (e: any) {
      toast({ title: "Failed to save override", description: e.message, variant: "destructive" });
    }
  };

  const handleDeleteOverride = async (id: number) => {
    try {
      await deleteDateOverride(id, token!);
      toast({ title: "Exception removed" });
      loadData();
    } catch (e: any) {
      toast({ title: "Failed to remove exception", description: e.message, variant: "destructive" });
    }
  };

  const openSchedModal = (dayIndex?: number) => {
    if (dayIndex !== undefined) setDayOfWeek(dayIndex);
    setIsSchedModalOpen(true);
  };

  const openOverrideModal = () => {
    setDateStr(dayjs().format('YYYY-MM-DD'));
    setIsClosed(false);
    setIsOverrideModalOpen(true);
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
    </div>
  );

  const groupedSchedules = DAYS.map((day, index) => ({
    day,
    index,
    shifts: schedules.filter(s => s.dayOfWeek === index).sort((a,b) => a.startTime.localeCompare(b.startTime))
  }));

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Availability Settings</h1>
        <p className="text-stone-500">Configure weekly operating hours and special date overrides.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-6 bg-stone-100 p-1 border">
          <TabsTrigger value="weekly" className="px-8 flex gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <Clock className="w-4 h-4" /> Weekly Hours
          </TabsTrigger>
          <TabsTrigger value="exceptions" className="px-8 flex gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <CalendarIcon className="w-4 h-4" /> Date Exceptions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="weekly" className="space-y-6">
          <div className="bg-white border rounded-2xl overflow-hidden shadow-sm">
            <div className="p-6 border-b bg-stone-50/50">
              <h2 className="text-xl font-bold">Standard Weekly Schedule</h2>
              <p className="text-sm text-stone-500">Define the regular shifts and capacity for each day of the week.</p>
            </div>
            
            <div className="divide-y">
              {groupedSchedules.map(({ day, index, shifts }) => (
                <div key={day} className="p-6 flex flex-col md:flex-row md:items-start gap-4 hover:bg-stone-50 transition-colors">
                  <div className="w-32 pt-2">
                    <p className="font-bold text-stone-800">{day}</p>
                  </div>
                  
                  <div className="flex-1 flex flex-wrap gap-3 items-center">
                    {shifts.length === 0 ? (
                      <span className="text-stone-400 text-sm italic py-2">Closed</span>
                    ) : (
                      shifts.map(shift => (
                        <div key={shift.id} className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1.5 rounded-lg shadow-sm group">
                          <span className="text-sm font-medium">{formatTime12h(shift.startTime)} - {formatTime12h(shift.endTime)}</span>
                          <span className="text-xs text-emerald-600 border-l border-emerald-300 pl-2">{shift.capacity} tbls</span>
                          <button 
                            onClick={() => setDeleteConfirm({ isOpen: true, type: 'shift', id: shift.id })}
                            className="ml-1 text-emerald-400 hover:text-red-500 hover:bg-red-50 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Remove shift"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                    
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => openSchedModal(index)}
                      className="text-stone-500 hover:text-emerald-700 hover:bg-emerald-50 ml-2"
                    >
                      <Plus className="w-4 h-4 mr-1" /> Add Shift
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="exceptions" className="space-y-6">
          <div className="bg-white border rounded-2xl overflow-hidden shadow-sm flex flex-col">
            <div className="p-6 border-b flex justify-between items-center bg-stone-50/50">
              <div>
                <h2 className="text-xl font-bold">Date Exceptions</h2>
                <p className="text-sm text-stone-500">Override regular hours for specific holidays or events.</p>
              </div>
              <Button onClick={openOverrideModal} size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                <Plus className="w-4 h-4 mr-1" /> Add Exception
              </Button>
            </div>
            
            <div className="p-6 flex flex-col lg:flex-row gap-8">
              <div className="lg:w-1/3 flex justify-center items-start">
                <div className="bg-stone-50/50 rounded-xl p-4 border shadow-inner w-full max-w-[320px]">
                  <Calendar
                    mode="single"
                    month={currentMonth}
                    onMonthChange={setCurrentMonth}
                    onSelect={(date) => {
                      setSelectedExceptionDate(date);
                      if (date) {
                        setCurrentMonth(date);
                      }
                    }}
                    modifiers={{
                      closed: overrides.filter(o => o.isClosed).map(o => new Date(o.date)),
                      custom: overrides.filter(o => !o.isClosed).map(o => new Date(o.date))
                    }}
                    modifiersClassNames={{
                      closed: "[&>button]:after:content-[''] [&>button]:after:w-1.5 [&>button]:after:h-1.5 [&>button]:after:bg-red-500 [&>button]:after:rounded-full [&>button]:after:mt-0.5 [&>button]:after:absolute [&>button]:after:bottom-1.5",
                      custom: "[&>button]:after:content-[''] [&>button]:after:w-1.5 [&>button]:after:h-1.5 [&>button]:after:bg-yellow-500 [&>button]:after:rounded-full [&>button]:after:mt-0.5 [&>button]:after:absolute [&>button]:after:bottom-1.5"
                    }}
                    className="w-full flex justify-center [&_.rdp]:w-full [&_.rdp-months]:w-full [&_.rdp-month]:w-full [&_.rdp-table]:w-full [&_.rdp-cell]:w-full"
                  />
                  <div className="mt-4 pt-4 border-t flex justify-center gap-4 text-xs text-stone-500">
                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-500"></div> Closed</div>
                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-yellow-500"></div> Custom</div>
                  </div>
                </div>
              </div>
              
              <div className="lg:w-2/3 flex flex-col h-[450px] overflow-y-auto border rounded-xl divide-y bg-white relative shadow-sm">
                <div className="p-4 bg-stone-100 sticky top-0 font-bold border-b text-center text-sm shadow-sm z-10 text-stone-700 uppercase tracking-wider flex justify-between items-center">
                  <span>Exceptions in {selectedExceptionDate ? dayjs(selectedExceptionDate).format('MMMM DD, YYYY') : dayjs(currentMonth).format('MMMM YYYY')}</span>
                  <div className="flex items-center gap-4">
                    {selectedExceptionDate && (
                      <Button variant="ghost" size="sm" onClick={() => setSelectedExceptionDate(undefined)} className="h-6 text-xs text-stone-500 hover:text-stone-700">
                        Clear Filter
                      </Button>
                    )}
                    <span className="text-stone-400 font-normal normal-case">
                      {overrides.filter(o => selectedExceptionDate ? dayjs(o.date).isSame(selectedExceptionDate, 'day') : dayjs(o.date).isSame(currentMonth, 'month')).length} total
                    </span>
                  </div>
                </div>
                
                {overrides.filter(o => selectedExceptionDate ? dayjs(o.date).isSame(selectedExceptionDate, 'day') : dayjs(o.date).isSame(currentMonth, 'month')).length === 0 ? (
                  <div className="p-8 text-center text-stone-400 text-sm h-full flex flex-col items-center justify-center">
                    <div className="w-16 h-16 bg-stone-50 rounded-full flex items-center justify-center mb-3">
                      <CalendarIcon className="w-8 h-8 text-stone-300" />
                    </div>
                    No exceptions scheduled this month.
                  </div>
                ) : overrides
                  .filter(o => selectedExceptionDate ? dayjs(o.date).isSame(selectedExceptionDate, 'day') : dayjs(o.date).isSame(currentMonth, 'month'))
                  .sort((a, b) => dayjs(a.date).valueOf() - dayjs(b.date).valueOf())
                  .map(o => (
                  <div key={o.id} className="p-5 flex items-center justify-between hover:bg-stone-50 transition-colors group">
                    <div className="flex gap-5 items-center">
                      <div className="flex flex-col items-center justify-center w-14 h-14 bg-white text-emerald-700 rounded-xl border-2 border-emerald-100 font-bold shadow-sm">
                        <span className="text-[10px] leading-tight uppercase tracking-wider">{dayjs(o.date).format("MMM")}</span>
                        <span className="text-xl leading-tight">{dayjs(o.date).format("DD")}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-stone-800 text-lg">{dayjs(o.date).format("dddd, MMMM DD, YYYY")}</p>
                        {o.isClosed ? (
                          <div className="inline-flex items-center mt-1 px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-sm font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></span> Closed All Day
                          </div>
                        ) : (
                          <div className="inline-flex items-center mt-1 px-2.5 py-0.5 rounded-full bg-yellow-100 text-yellow-800 text-sm font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-1.5"></span> {formatTime12h(o.customStartTime)} - {formatTime12h(o.customEndTime)}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="outline" size="icon" className="h-8 w-8 text-stone-500 hover:text-emerald-600 hover:border-emerald-200" onClick={() => {
                        setDateStr(dayjs(o.date).format('YYYY-MM-DD'));
                        setIsClosed(o.isClosed);
                        setCustStart(o.customStartTime || "10:00");
                        setCustEnd(o.customEndTime || "22:00");
                        setIsOverrideModalOpen(true);
                      }}>
                        <Edit2 className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="outline" size="icon" className="h-8 w-8 text-stone-500 hover:text-red-600 hover:bg-red-50 hover:border-red-200" onClick={() => setDeleteConfirm({ isOpen: true, type: 'override', id: o.id })}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <AlertDialog open={deleteConfirm.isOpen} onOpenChange={(open) => !open && setDeleteConfirm({ isOpen: false, type: null, id: null })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the selected {deleteConfirm.type === 'shift' ? 'weekly shift' : 'date exception'}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => {
                if (deleteConfirm.id) {
                  if (deleteConfirm.type === 'shift') handleDeleteSchedule(deleteConfirm.id);
                  else if (deleteConfirm.type === 'override') handleDeleteOverride(deleteConfirm.id);
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Weekly Schedule Modal */}
      <Dialog open={isSchedModalOpen} onOpenChange={setIsSchedModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Weekly Shift</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">Day of Week</label>
              <select 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"
                value={dayOfWeek} onChange={e => setDayOfWeek(Number(e.target.value))}
              >
                {DAYS.map((d, i) => <option key={i} value={i}>{d}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Start Time</label>
                <Input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} className="cursor-pointer mt-1" onClick={(e) => 'showPicker' in e.currentTarget && (e.currentTarget as any).showPicker()} />
              </div>
              <div>
                <label className="text-sm font-medium">End Time</label>
                <Input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} className="cursor-pointer mt-1" onClick={(e) => 'showPicker' in e.currentTarget && (e.currentTarget as any).showPicker()} />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Table Capacity</label>
              <Input type="number" value={capacity} onChange={e => setCapacity(Number(e.target.value))} className="mt-1" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSchedModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveSchedule} className="bg-emerald-600 hover:bg-emerald-700">Save Shift</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Date Exception Modal */}
      <Dialog open={isOverrideModalOpen} onOpenChange={setIsOverrideModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Configure Exception</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">Date</label>
              <Input type="date" value={dateStr} onChange={e => setDateStr(e.target.value)} className="mt-1" />
            </div>
            <div className="flex items-center gap-2 py-2 border-y my-2">
              <input type="checkbox" id="isClosed" checked={isClosed} onChange={e => setIsClosed(e.target.checked)} className="w-4 h-4 text-emerald-600" />
              <label htmlFor="isClosed" className="text-sm font-bold text-red-600">Mark as Closed Entirely (Holiday)</label>
            </div>
            {!isClosed && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Custom Start Time</label>
                  <Input type="time" value={custStart} onChange={e => setCustStart(e.target.value)} className="cursor-pointer mt-1" onClick={(e) => 'showPicker' in e.currentTarget && (e.currentTarget as any).showPicker()} />
                </div>
                <div>
                  <label className="text-sm font-medium">Custom End Time</label>
                  <Input type="time" value={custEnd} onChange={e => setCustEnd(e.target.value)} className="cursor-pointer mt-1" onClick={(e) => 'showPicker' in e.currentTarget && (e.currentTarget as any).showPicker()} />
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOverrideModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveOverride} className="bg-emerald-600 hover:bg-emerald-700">Save Exception</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
