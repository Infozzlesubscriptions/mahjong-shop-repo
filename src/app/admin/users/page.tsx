"use client";
import React, { useState } from "react";
import { format } from "date-fns";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { fetchUsers } from "@/lib/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Loader2, RefreshCw, ChevronLeft, ChevronRight, UserCircle, Eye, Calendar, Clock, DollarSign, BookOpen } from "lucide-react";
import { formatTime12h } from "@/lib/utils";

export default function AdminUsers() {
  const { token } = useAuth();
  
  // Pagination
  const [page, setPage] = useState(1);
  const limit = 10;

  // Selected User for details modal
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  // React Query Fetching
  const { data: queryData, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["users", { page, limit }],
    queryFn: () => fetchUsers(token || "", limit, (page - 1) * limit),
    enabled: !!token,
    staleTime: 60 * 1000, // 1 minute
  });

  const rawUsers = queryData?.data || [];
  const totalUsers = queryData?.total || 0;
  const totalPages = Math.ceil(totalUsers / limit);

  return (
    <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm min-h-[600px] flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-stone-800">User Management</h2>
          <p className="text-stone-500 text-sm mt-1">View all registered users in the system.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button onClick={() => refetch()} disabled={isFetching} variant="outline" className="flex items-center gap-2">
            <RefreshCw className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`} />
            <span className="hidden md:inline">Refresh</span>
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">ID</TableHead>
              <TableHead>User Details</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Joined Date</TableHead>
              <TableHead>Last Booking</TableHead>
              <TableHead className="w-[100px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-12 text-stone-500">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-stone-400" />
                  Loading users...
                </TableCell>
              </TableRow>
            ) : rawUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-12 text-stone-500">
                  No users found.
                </TableCell>
              </TableRow>
            ) : (
              rawUsers.map((user: any) => (
                <TableRow key={user.id} className="hover:bg-stone-50 transition-colors">
                  <TableCell className="font-medium">#{user.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                        <UserCircle className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-semibold text-stone-800">{user.name}</div>
                        <div className="text-xs text-stone-500">{user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {user.role === 'ADMIN' ? (
                      <Badge className="bg-[#D4AF6A] text-white hover:bg-[#b5924f] border-0">Admin</Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-stone-100 text-stone-700">User</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {user.createdAt ? format(new Date(user.createdAt), "PPP") : ""}
                    </div>
                  </TableCell>
                  <TableCell>
                    {user.lastBooking ? (
                      <div>
                        <div className="font-medium text-stone-800 text-sm max-w-[200px] truncate">{user.lastBooking.session?.title || "Session"}</div>
                        <div className="text-[10px] text-stone-500">
                          {format(new Date(user.lastBooking.bookingDate), "MMM dd, yyyy")}
                        </div>
                      </div>
                    ) : (
                      <span className="text-stone-400 text-xs italic">No bookings</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => { setSelectedUser(user); setIsDetailsOpen(true); }}
                      className="h-8 w-8 text-stone-400 hover:text-stone-800"
                    >
                      <Eye className="w-4 h-4" />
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
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-stone-200">
          <div className="text-sm text-stone-500">
            Showing {(page - 1) * limit + 1} to {Math.min(page * limit, totalUsers)} of {totalUsers} entries
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1 || isFetching}
              onClick={() => setPage(p => Math.max(1, p - 1))}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm font-medium px-4">
              Page {page} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages || isFetching}
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* User Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="max-w-md bg-white rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl font-bold text-stone-800">User Details</DialogTitle>
            <DialogDescription className="text-stone-500 text-sm">
              Detailed profile and recent activity.
            </DialogDescription>
          </DialogHeader>

          {selectedUser && (
            <div className="space-y-6 mt-4">
              {/* Profile Card */}
              <div className="flex items-center gap-4 bg-stone-50 p-4 rounded-xl border border-stone-200">
                <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center text-stone-500">
                  <UserCircle className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-800">{selectedUser.name}</h4>
                  <p className="text-xs text-stone-500">{selectedUser.email}</p>
                </div>
              </div>

              {/* Joined Information */}
              <div className="space-y-2 text-sm text-stone-600">
                <p>
                  <span className="text-stone-400 w-28 inline-block">Role:</span>
                  <span className="font-medium text-stone-800">{selectedUser.role}</span>
                </p>
                <p>
                  <span className="text-stone-400 w-28 inline-block">Joined Date:</span>
                  <span className="font-medium text-stone-800">
                    {selectedUser.createdAt ? format(new Date(selectedUser.createdAt), "PPP") : "N/A"}
                  </span>
                </p>
              </div>

              {/* Last Booking Activity */}
              <div className="border-t border-stone-200 pt-4">
                <h4 className="font-bold text-stone-800 mb-3 text-xs tracking-wider uppercase">Most Recent Booking</h4>
                {selectedUser.lastBooking ? (
                  <div className="bg-stone-50/50 rounded-xl p-4 border border-stone-200 space-y-3">
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-4 h-4 text-[#D4AF6A]" />
                      <div>
                        <p className="text-[10px] text-stone-400 font-medium uppercase tracking-wider">Session</p>
                        <p className="font-semibold text-stone-800 text-sm">{selectedUser.lastBooking.session?.title}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-stone-400" />
                        <span>{format(new Date(selectedUser.lastBooking.bookingDate), "MMM dd, yyyy")}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-stone-400" />
                        <span>
                          {formatTime12h(selectedUser.lastBooking.startTime)} - {formatTime12h(selectedUser.lastBooking.endTime)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-3.5 h-3.5 text-stone-400" />
                        <span>Amount Paid: <strong className="text-stone-800">{selectedUser.lastBooking.totalAmount} AED</strong></span>
                      </div>
                      {selectedUser.lastBooking.participants?.[0]?.ageGroup?.name && (
                        <div className="flex items-center gap-2">
                          <UserCircle className="w-3.5 h-3.5 text-stone-400" />
                          <span>Age Group: <strong className="text-stone-800">{selectedUser.lastBooking.participants[0].ageGroup.name}</strong></span>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="text-stone-400 text-xs italic">This user has not placed any booking orders yet.</p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
