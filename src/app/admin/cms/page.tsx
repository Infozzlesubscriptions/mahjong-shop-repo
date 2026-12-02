"use client";
import React, { useEffect, useState, useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { fetchCmsPages } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Settings, Edit3, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRouter, usePathname } from "next/navigation";
;
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function AdminCms() {
  const { token } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const navigate = (path) => router.push(path);
  const [pages, setPages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination & Search state
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = async () => {
    try {
      setLoading(true);
      const data = await fetchCmsPages();
      setPages(data);
    } catch (err) {
      toast({ variant: 'destructive', title: 'Error loading CMS data' });
    } finally {
      setLoading(false);
    }
  };

  const filteredPages = useMemo(() => {
    return pages.filter(page => 
      page.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      page.slug.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [pages, searchTerm]);

  const totalPages = Math.ceil(filteredPages.length / itemsPerPage);
  const currentPages = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredPages.slice(start, start + itemsPerPage);
  }, [filteredPages, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  if (loading) {
    return <div className="p-8 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-[#891A1A]" /></div>;
  }

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="font-serif font-bold text-2xl text-[#071F1B] mb-2">Content Management System</h2>
          <p className="text-muted-foreground text-base">Select a page below to manage its content.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search pages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 bg-white border-[#D4AF6A]/30 focus-visible:ring-[#D4AF6A]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentPages.map(page => (
          <div 
            key={page.id}
            onClick={() => navigate(`/admin/cms/${page.slug}`)}
            className="bg-white rounded-2xl p-6 border border-[#D4AF6A]/30 shadow-sm hover:shadow-md transition-all cursor-pointer group hover:-translate-y-1 flex flex-col"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#D4AF6A]/10 flex items-center justify-center text-[#D4AF6A]">
                <Settings className="w-6 h-6" />
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-[#891A1A] group-hover:text-white transition-colors">
                <Edit3 className="w-4 h-4" />
              </div>
            </div>
            <h3 className="font-serif font-bold text-xl text-[#071F1B] mb-1 line-clamp-1">{page.title}</h3>
            <p className="text-sm text-gray-500 mb-4 truncate">Path: /{page.slug === 'home' ? '' : page.slug}</p>
            <div className="mt-auto">
              <div className="text-xs font-semibold text-[#891A1A] bg-[#891A1A]/10 inline-block px-3 py-1 rounded-full">
                {page.sections?.length || 0} editable blocks
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPages.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No pages found matching "{searchTerm}"
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            Showing <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
            <span className="font-medium">{Math.min(currentPage * itemsPerPage, filteredPages.length)}</span> of{' '}
            <span className="font-medium">{filteredPages.length}</span> results
          </p>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="border-[#D4AF6A]/30 text-[#071F1B]"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="border-[#D4AF6A]/30 text-[#071F1B]"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
