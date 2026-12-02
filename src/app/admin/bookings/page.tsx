"use client";
import React, { useState } from "react";
import { format } from "date-fns";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { fetchBookings } from "@/lib/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Loader2, RefreshCw, Search, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { formatTime12h } from "@/lib/utils";

export default function AdminBookings() {
  const { token } = useAuth();
  
  // Pagination & API filters
  const [page, setPage] = useState(1);
  const limit = 10;
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Local filtering state (Search & Status)
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  
  // Modal state
  const [selectedBooking, setSelectedBooking] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // React Query Fetching
  const { data: queryData, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["bookings", { page, limit, startDate, endDate }],
    queryFn: () => fetchBookings(token || "", limit, (page - 1) * limit, startDate || undefined, endDate || undefined),
    enabled: !!token,
    staleTime: 60 * 1000, // 1 minute
  });

  const rawBookings = queryData?.data || [];
  const totalBookings = queryData?.total || 0;
  const totalPages = Math.ceil(totalBookings / limit);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "COMPLETED":
      case "SUCCESS":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Success</Badge>;
      case "FAILED":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Failed</Badge>;
      case "REFUNDED":
        return <Badge className="bg-stone-100 text-stone-800 border-stone-200">Refunded</Badge>;
      case "PENDING":
      default:
        return <Badge className="bg-orange-100 text-orange-800 border-orange-200">Pending</Badge>;
    }
  };

  // Local Filter logic
  const filteredBookings = rawBookings.filter((booking: any) => {
    const matchesSearch = 
      booking.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.contactEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.id.toString().includes(searchQuery);
      
    const currentStatus = booking.payment?.status || booking.status;
    const matchesStatus = 
      statusFilter === "ALL" || 
      (statusFilter === "SUCCESS" && ["COMPLETED", "SUCCESS"].includes(currentStatus)) ||
      (statusFilter === "PENDING" && currentStatus === "PENDING") ||
      (statusFilter === "FAILED" && currentStatus === "FAILED");
      
    return matchesSearch && matchesStatus;
  });

  const openDetails = (booking: any) => {
    setSelectedBooking(booking);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-10 border border-stone-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] min-h-[600px] flex flex-col">
      <div className="flex flex-col 2xl:flex-row justify-between items-start 2xl:items-end mb-8 gap-6">
        <div>
          <h2 className="font-serif text-3xl font-bold text-stone-800 tracking-tight">Bookings & Payments</h2>
          <p className="text-stone-500 text-sm mt-2">Manage session bookings, track payments, and view detailed customer information.</p>
        </div>
        
        <div className="flex flex-wrap items-end gap-4 w-full 2xl:w-auto bg-stone-50/50 p-4 rounded-2xl border border-stone-100">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider">From Date</label>
            <div className="flex items-center bg-white rounded-xl border border-stone-200 px-3 py-1 shadow-sm h-11">
              <input 
                type="date" 
                value={startDate}
                onChange={(e) => { setStartDate(e.target.value); setPage(1); }}
                className="h-8 w-[130px] text-sm bg-transparent outline-none font-medium text-stone-700"
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider">To Date</label>
            <div className="flex items-center bg-white rounded-xl border border-stone-200 px-3 py-1 shadow-sm h-11">
              <input 
                type="date" 
                value={endDate}
                onChange={(e) => { setEndDate(e.target.value); setPage(1); }}
                className="h-8 w-[130px] text-sm bg-transparent outline-none font-medium text-stone-700"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 relative flex-1 min-w-[220px]">
            <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <Input 
                placeholder="Name, email, or ID..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-11 bg-white border-stone-200 rounded-xl shadow-sm focus-visible:ring-[#D4AF6A]"
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Status</label>
            <select 
              className="h-11 rounded-xl border border-stone-200 bg-white px-4 text-sm font-medium text-stone-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF6A] cursor-pointer"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Status</option>
              <option value="SUCCESS">Success</option>
              <option value="PENDING">Pending</option>
              <option value="FAILED">Failed</option>
            </select>
          </div>
          
          <Button 
            onClick={() => refetch()} 
            disabled={isFetching} 
            className="h-11 px-5 rounded-xl bg-[#071F1B] hover:bg-[#0a2e28] text-white shadow-md transition-all flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline font-medium">Refresh</span>
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto rounded-2xl border border-stone-100 bg-white">
        <Table>
          <TableHeader className="bg-stone-50/80">
            <TableRow className="border-stone-100">
              <TableHead className="w-[80px] font-semibold text-stone-600">ID</TableHead>
              <TableHead className="font-semibold text-stone-600">Customer</TableHead>
              <TableHead className="font-semibold text-stone-600">Session</TableHead>
              <TableHead className="font-semibold text-stone-600">Date & Time</TableHead>
              <TableHead className="font-semibold text-stone-600">Booked At</TableHead>
              <TableHead className="font-semibold text-stone-600">Amount</TableHead>
              <TableHead className="font-semibold text-stone-600">Status</TableHead>
              <TableHead className="text-right font-semibold text-stone-600 pr-6">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12 text-stone-500">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-stone-400" />
                  Loading bookings...
                </TableCell>
              </TableRow>
            ) : filteredBookings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12 text-stone-500">
                  No bookings found matching your filters.
                </TableCell>
              </TableRow>
            ) : (
              filteredBookings.map((booking: any) => (
                <TableRow key={booking.id} className="hover:bg-stone-50/80 transition-colors border-stone-100 group">
                  <TableCell className="font-medium text-stone-900 py-4">#{booking.id}</TableCell>
                  <TableCell className="py-4">
                    <div className="font-semibold text-stone-800">{booking.contactName}</div>
                    <div className="text-xs text-stone-500 mt-0.5">{booking.contactEmail}</div>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="font-medium text-stone-800">
                      {booking.session?.category?.game?.name} - {booking.session?.title || "Unknown Session"}
                    </div>
                    {booking.serviceOption?.name && (
                      <div className="text-xs font-medium text-[#891A1A] mt-0.5">
                        {booking.serviceOption.name}
                      </div>
                    )}
                    <div className="text-xs text-stone-500 mt-0.5 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-stone-300"></span>
                      {booking.quantity} Participant(s)
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="text-sm font-medium text-stone-700">
                      {booking.bookingDate ? format(new Date(booking.bookingDate), "MMM dd, yyyy") : ""}
                    </div>
                    <div className="text-xs text-stone-500 mt-0.5">
                      {formatTime12h(booking.startTime)} - {formatTime12h(booking.endTime)}
                    </div>
                  </TableCell>
                  <TableCell className="py-4 text-sm text-stone-600">
                    {booking.createdAt ? format(new Date(booking.createdAt), "MMM dd, HH:mm") : "N/A"}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="font-bold text-stone-800">
                      {booking.totalAmount} <span className="text-[10px] text-stone-400 font-normal">AED</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    {getStatusBadge(booking.payment?.status || booking.status)}
                  </TableCell>
                  <TableCell className="text-right py-4 pr-6">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => openDetails(booking)} 
                      className="h-8 px-3 text-[#2D6A4F] hover:text-[#1B4332] hover:bg-[#edf5f0] opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
                    >
                      <Eye className="w-4 h-4 mr-1.5" />
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Controls */}
      {!isLoading && totalPages > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between mt-8 pt-4 border-t border-stone-100 gap-4">
          <div className="text-sm text-stone-500 font-medium">
            Showing <span className="text-stone-800">{(page - 1) * limit + 1}</span> to <span className="text-stone-800">{Math.min(page * limit, totalBookings)}</span> of <span className="text-stone-800">{totalBookings}</span> entries
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1 || isFetching}
              onClick={() => setPage(p => Math.max(1, p - 1))}
              className="rounded-lg border-stone-200 text-stone-600 hover:bg-stone-50 hover:text-stone-900 h-9"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Prev
            </Button>
            <div className="flex items-center px-4 py-1.5 rounded-lg bg-stone-50 border border-stone-100 text-sm font-medium text-stone-600">
              Page <span className="text-stone-900 mx-1">{page}</span> of {totalPages}
            </div>
            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages || isFetching}
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              className="rounded-lg border-stone-200 text-stone-600 hover:bg-stone-50 hover:text-stone-900 h-9"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl text-stone-800">Booking Details #{selectedBooking?.id}</DialogTitle>
            <DialogDescription>Full information regarding this booking and payment.</DialogDescription>
          </DialogHeader>
          
          {selectedBooking && (
            <div className="grid md:grid-cols-2 gap-6 py-4">
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200">
                <h4 className="font-bold text-stone-800 mb-3 uppercase text-xs tracking-wider">Customer Contact</h4>
                <div className="space-y-2 text-sm">
                  <p><span className="text-stone-500 w-20 inline-block">Name:</span> <span className="font-medium">{selectedBooking.contactName}</span></p>
                  <p><span className="text-stone-500 w-20 inline-block">Email:</span> <span className="font-medium">{selectedBooking.contactEmail}</span></p>
                  <p><span className="text-stone-500 w-20 inline-block">Phone:</span> <span className="font-medium">{selectedBooking.contactPhone}</span></p>
                  <p><span className="text-stone-500 w-20 inline-block">Placed:</span> <span className="font-medium">{selectedBooking.createdAt ? format(new Date(selectedBooking.createdAt), "PPP p") : "N/A"}</span></p>
                </div>
              </div>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200">
                <h4 className="font-bold text-stone-800 mb-3 uppercase text-xs tracking-wider">Payment Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-stone-500 w-20 inline-block">Status:</span> 
                    {getStatusBadge(selectedBooking.payment?.status || selectedBooking.status)}
                  </div>
                  <p><span className="text-stone-500 w-20 inline-block">Amount:</span> <span className="font-bold">{selectedBooking.totalAmount} AED</span></p>
                  <p><span className="text-stone-500 w-20 inline-block">Reference:</span> <span className="font-medium">{selectedBooking.payment?.transactionId || "N/A"}</span></p>
                  <p><span className="text-stone-500 w-20 inline-block">Gateway:</span> <span className="font-medium">{selectedBooking.payment?.provider || "N/A"}</span></p>
                </div>
              </div>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 md:col-span-2">
                <h4 className="font-bold text-stone-800 mb-3 uppercase text-xs tracking-wider">Session Info</h4>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p><span className="text-stone-500 w-24 inline-block">Game:</span> <span className="font-medium">{selectedBooking.session?.category?.game?.name || "N/A"}</span></p>
                    <p><span className="text-stone-500 w-24 inline-block">Course:</span> <span className="font-medium">{selectedBooking.session?.title}</span></p>
                    <p><span className="text-stone-500 w-24 inline-block">Option:</span> <span className="font-medium">{selectedBooking.serviceOption?.name || "N/A"}</span></p>
                  </div>
                  <div>
                    <p><span className="text-stone-500 w-24 inline-block">Date:</span> <span className="font-medium">{selectedBooking.bookingDate ? format(new Date(selectedBooking.bookingDate), "PPP") : ""}</span></p>
                    <p><span className="text-stone-500 w-24 inline-block">Time:</span> <span className="font-medium">{formatTime12h(selectedBooking.startTime)} - {formatTime12h(selectedBooking.endTime)}</span></p>
                  </div>
                </div>
              </div>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 md:col-span-2">
                <h4 className="font-bold text-stone-800 mb-3 uppercase text-xs tracking-wider">Participants ({selectedBooking.participants?.length || 0})</h4>
                {selectedBooking.participants?.length > 0 ? (
                    <div className="space-y-3">
                      {selectedBooking.participants.map((p: any, idx: number) => (
                        <div key={idx} className="grid sm:grid-cols-[200px_1fr] gap-2 sm:gap-6 text-sm py-3 border-b border-stone-100 last:border-0 last:pb-0">
                          <div>
                            <div className="font-semibold text-stone-800 flex items-center gap-2">
                              {p.fullName}
                              {p.isOwner && <Badge variant="secondary" className="text-[9px] uppercase px-1.5 py-0 bg-stone-200 text-stone-600">Primary</Badge>}
                            </div>
                            {p.ageGroup?.name && <p className="text-xs font-medium text-[#891A1A] mt-1">{p.ageGroup.name}</p>}
                          </div>
                          <div className="text-stone-500 text-xs space-y-1 flex flex-col justify-center">
                            {p.email && <p><span className="text-stone-400 inline-block w-12">Email:</span> <span className="font-medium text-stone-600">{p.email}</span></p>}
                            {p.phone && <p><span className="text-stone-400 inline-block w-12">Phone:</span> <span className="font-medium text-stone-600">{p.phone}</span></p>}
                          </div>
                        </div>
                      ))}
                    </div>
                ) : (
                  <p className="text-sm text-stone-500">No participant details available.</p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
