"use client";
import React, { use, useEffect, useRef, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { fetchCmsPageBySlug, updateCmsSection, updateCmsPageSeo, uploadMedia } from "@/lib/api";
import { getImageUrl } from "@/lib/utils";
import { useToast } from '@/hooks/use-toast';
import { Loader2, Save, Image as ImageIcon, ChevronDown, ChevronUp, Monitor, Smartphone, ArrowLeft, Plus, Trash2, Globe, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const JsonFieldEditor = ({ label, value, onChange, onUpload }: { label: string; value: any; onChange: (v: any) => void, onUpload: (file: File) => Promise<string> }) => {
  if (typeof value === 'string') {
    const isImage = value.startsWith('/uploads/') || value.match(/\.(jpg|jpeg|png|webp|svg|gif)$/i) || label.toLowerCase().includes('img') || label.toLowerCase().includes('image') || label.toLowerCase().includes('bg');
    
    if (isImage) {
      return (
        <div className="space-y-2 mb-4">
          <label className="text-sm font-semibold text-gray-700 block capitalize">{label}</label>
          <div className="flex gap-4 items-start">
            <div className="w-24 h-24 bg-gray-100 rounded-md overflow-hidden border border-gray-200 shrink-0 relative group">
              {value ? <img src={getImageUrl(value)} alt={label} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400"><ImageIcon className="w-6 h-6"/></div>}
            </div>
            <div className="flex-1 space-y-2">
              <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder="/uploads/..." className="font-mono text-sm" />
              <div className="relative">
                <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={async (e) => {
                  if (e.target.files?.[0]) {
                    const url = await onUpload(e.target.files[0]);
                    onChange(url);
                  }
                }} />
                <Button variant="outline" size="sm" type="button" className="w-full"><ImageIcon className="w-4 h-4 mr-2" /> Upload New Image</Button>
              </div>
            </div>
          </div>
        </div>
      );
    }
    
    if (value.length > 80 || label.includes('desc') || label.includes('text') || label.includes('content') || label.includes('closing')) {
      return (
        <div className="space-y-2 mb-4">
          <label className="text-sm font-semibold text-gray-700 block capitalize">{label}</label>
          <Textarea value={value} onChange={e => onChange(e.target.value)} className="min-h-[100px]" />
        </div>
      );
    }
    
    return (
      <div className="space-y-2 mb-4">
        <label className="text-sm font-semibold text-gray-700 block capitalize">{label}</label>
        <Input value={value} onChange={e => onChange(e.target.value)} />
      </div>
    );
  }

  if (Array.isArray(value)) {
    return (
      <div className="space-y-4 mb-6 border border-gray-200 rounded-xl p-4 bg-gray-50/50 mt-4">
        <label className="text-sm font-bold text-gray-700 block capitalize border-b border-gray-200 pb-2">{label} (List)</label>
        <div className="space-y-4 mt-4">
          {value.map((item, index) => (
            <div key={index} className="flex gap-2 items-start border-l-2 border-[#D4AF6A] pl-4 py-2 bg-white rounded-md shadow-sm">
              <div className="flex-1 w-full overflow-hidden">
                <JsonFieldEditor label={`Item ${index + 1}`} value={item} onUpload={onUpload} onChange={(v) => {
                  const newArr = [...value];
                  newArr[index] = v;
                  onChange(newArr);
                }} />
              </div>
              <Button variant="ghost" size="icon" className="text-red-500 shrink-0" onClick={() => {
                const newArr = value.filter((_, i) => i !== index);
                onChange(newArr);
              }}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
        <Button variant="outline" size="sm" onClick={() => {
          let newItem: any = "";
          if (value.length > 0) {
            if (typeof value[0] === 'object' && value[0] !== null) {
              newItem = Object.keys(value[0]).reduce((acc, k) => ({ ...acc, [k]: "" }), {});
            } else {
              newItem = "";
            }
          }
          onChange([...value, newItem]);
        }}>
          <Plus className="w-4 h-4 mr-2" /> Add Item
        </Button>
      </div>
    );
  }

  if (typeof value === 'object' && value !== null) {
    return (
      <div className="space-y-4 mb-4">
        {label && <label className="text-sm font-bold text-[#071F1B] block capitalize pb-2 border-b border-gray-100">{label}</label>}
        <div className={label ? "pl-2 pt-2" : ""}>
          {Object.entries(value).map(([k, v]) => (
            <JsonFieldEditor key={k} label={k} value={v} onUpload={onUpload} onChange={(newVal) => {
              onChange({ ...value, [k]: newVal });
            }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2 mb-4">
      <label className="text-sm font-semibold text-gray-700 block capitalize">{label}</label>
      <Input value={String(value)} onChange={e => onChange(e.target.value)} />
    </div>
  );
};

const SEO_FIELDS = [
  { key: 'metaUrl', label: 'Meta URL', placeholder: 'https://mahjongsuccess.com/page', type: 'input' },
  { key: 'metaTitle', label: 'Meta Title', placeholder: 'Page Title | Mahjong Success', type: 'input' },
  { key: 'metaKeyword', label: 'Meta Keywords', placeholder: 'mahjong, learn mahjong, mahjong success', type: 'textarea' },
  { key: 'metaDescription', label: 'Meta Description', placeholder: 'Describe this page in 150-160 characters...', type: 'textarea' },
  { key: 'ogMetaTitle', label: 'OG Meta Title', placeholder: 'Open Graph title for social sharing', type: 'input' },
  { key: 'ogMetaDescription', label: 'OG Meta Description', placeholder: 'Open Graph description for social sharing', type: 'textarea' },
  { key: 'twitterMetaTitle', label: 'Twitter Meta Title', placeholder: 'Twitter card title', type: 'input' },
  { key: 'twitterMetaDescription', label: 'Twitter Meta Description', placeholder: 'Twitter card description', type: 'textarea' },
];

export default function CmsEditor({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  
  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  const { user, token } = useAuth();
  const { toast } = useToast();
  const [selectedPage, setSelectedPage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [savingSeo, setSavingSeo] = useState(false);
  
  const [editValues, setEditValues] = useState<Record<number, any>>({});
  const [seoValues, setSeoValues] = useState<Record<string, string>>({});
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
  const [seoOpen, setSeoOpen] = useState(false);
  
  const [deviceMode, setDeviceMode] = useState<'desktop'|'mobile'>('desktop');
  const [refreshKey, setRefreshKey] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!token || !slug) return;
    
    const loadData = async () => {
      try {
        setLoading(true);
        const page = await fetchCmsPageBySlug(slug);
        setSelectedPage(page);
        
        const initialEdits: Record<number, any> = {};
        page.sections?.forEach((s: any) => {
          initialEdits[s.id] = s.content;
        });
        setEditValues(initialEdits);
        
        // Initialise SEO values from fetched page
        const initialSeo: Record<string, string> = {};
        SEO_FIELDS.forEach(f => {
          initialSeo[f.key] = page[f.key] || '';
        });
        setSeoValues(initialSeo);
        
        if (page.sections?.length > 0) {
          setActiveAccordion(page.sections[0].key);
        }
      } catch (err) {
        toast({ variant: 'destructive', title: 'Failed to load CMS data' });
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [slug, token]);

  useEffect(() => {
    if (iframeRef.current?.contentWindow && selectedPage?.sections) {
      const previewData: Record<string, any> = {};
      selectedPage.sections.forEach((sec: any) => {
         const shortKey = sec.key.startsWith(selectedPage.slug + '_')
              ? sec.key.slice(selectedPage.slug.length + 1)
              : sec.key;
         previewData[shortKey] = editValues[sec.id];
      });
      iframeRef.current.contentWindow.postMessage({
        type: 'CMS_PREVIEW_UPDATE',
        data: previewData,
      }, '*');
    }
  }, [editValues, selectedPage]);


  const handleSaveSection = async (section: any) => {
    if (!token) return;
    try {
      setSavingId(section.id);
      await updateCmsSection(section.id, editValues[section.id], token);
      toast({ title: 'Section updated successfully!' });
      setRefreshKey(Date.now());
    } catch (err) {
      toast({ variant: 'destructive', title: 'Failed to update section' });
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveSeo = async () => {
    if (!token) return;
    try {
      setSavingSeo(true);
      await updateCmsPageSeo(slug, seoValues, token);
      toast({ title: 'SEO settings saved!' });
    } catch (err) {
      toast({ variant: 'destructive', title: 'Failed to save SEO settings' });
    } finally {
      setSavingSeo(false);
    }
  };

  const handleUpload = async (file: File) => {
    if (!token) throw new Error("Unauthorized");
    const media = await uploadMedia(file, token);
    return media.path;
  };

  if (!user || user.role !== 'ADMIN') return null;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Left Side: Editor */}
      <div className="w-1/2 overflow-y-auto p-6 border-r border-[#D4AF6A]/30 custom-scrollbar">
        <div className="mb-6 flex items-center justify-between">
          <Button variant="ghost" className="text-gray-500 hover:text-[#071F1B]" onClick={() => navigate('/admin/cms')}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Pages
          </Button>
          <h1 className="text-2xl font-serif font-bold text-[#071F1B]">{selectedPage?.title || 'CMS Editor'}</h1>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#D4AF6A]" /></div>
        ) : selectedPage ? (
          <div className="space-y-4 max-w-2xl mx-auto pb-20">
            {/* ── SEO Panel ── */}
            <div className="border border-[#3B82F6]/30 rounded-xl bg-white overflow-hidden shadow-sm">
              <button
                className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-blue-50/50 transition-colors outline-none"
                onClick={() => setSeoOpen(v => !v)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                    <Search className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-serif font-bold text-lg text-[#071F1B]">SEO & Meta Tags</h3>
                    <p className="text-xs text-gray-500">Meta title, description, Open Graph & Twitter cards</p>
                  </div>
                </div>
                {seoOpen ? <ChevronUp className="w-5 h-5 text-blue-400" /> : <ChevronDown className="w-5 h-5 text-blue-400" />}
              </button>

              {seoOpen && (
                <div className="px-6 pb-6 bg-blue-50/20 pt-2 border-t border-blue-200/40">
                  <div className="space-y-4 pt-4">
                    {/* Google Preview */}
                    {(seoValues.metaTitle || seoValues.metaUrl) && (
                      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
                        <p className="text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wide">Google Preview</p>
                        <p className="text-[#1a0dab] text-lg font-medium leading-tight">{seoValues.metaTitle || 'Page Title'}</p>
                        <p className="text-[#006621] text-sm">{seoValues.metaUrl || 'https://mahjongsuccess.com'}</p>
                        <p className="text-gray-600 text-sm mt-1 leading-snug">{seoValues.metaDescription || 'Meta description will appear here...'}</p>
                      </div>
                    )}

                    {SEO_FIELDS.map(field => (
                      <div key={field.key} className="space-y-1">
                        <label className="text-sm font-semibold text-gray-700 block">{field.label}</label>
                        {field.type === 'textarea' ? (
                          <Textarea
                            value={seoValues[field.key] || ''}
                            onChange={e => setSeoValues(prev => ({ ...prev, [field.key]: e.target.value }))}
                            placeholder={field.placeholder}
                            className="min-h-[80px] text-sm"
                          />
                        ) : (
                          <Input
                            value={seoValues[field.key] || ''}
                            onChange={e => setSeoValues(prev => ({ ...prev, [field.key]: e.target.value }))}
                            placeholder={field.placeholder}
                            className="text-sm"
                          />
                        )}
                        {field.key === 'metaDescription' && (
                          <p className={`text-xs ${(seoValues.metaDescription?.length || 0) > 160 ? 'text-red-500' : 'text-gray-400'}`}>
                            {seoValues.metaDescription?.length || 0}/160 characters
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 flex justify-end">
                    <Button
                      onClick={handleSaveSeo}
                      disabled={savingSeo}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {savingSeo ? <Loader2 className="w-4 h-4 animate-spin" /> : <Globe className="w-4 h-4 mr-2" />}
                      {savingSeo ? 'Saving...' : 'Save SEO Settings'}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {selectedPage.sections?.map((section: any) => {
              const isActive = activeAccordion === section.key;
              const content = editValues[section.id];
              
              if (!content) return null;

              return (
                <div key={section.id} className="border border-[#D4AF6A]/30 rounded-xl bg-white overflow-hidden shadow-sm">
                  {/* Accordion Header */}
                  <button
                    className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-[#F8F5EF] transition-colors outline-none"
                    onClick={() => {
                      const nextKey = isActive ? null : section.key;
                      setActiveAccordion(nextKey);
                      if (nextKey && iframeRef.current?.contentWindow) {
                        iframeRef.current.contentWindow.postMessage(
                          { type: 'cms-scroll-to-section', sectionKey: nextKey },
                          '*'
                        );
                      }
                    }}
                  >
                    <h3 className="font-serif font-bold text-lg text-[#071F1B]">{section.name || section.key}</h3>
                    {isActive ? <ChevronUp className="w-5 h-5 text-[#D4AF6A]" /> : <ChevronDown className="w-5 h-5 text-[#D4AF6A]" />}
                  </button>

                  {/* Accordion Body */}
                  {isActive && (
                    <div className="px-6 pb-6 bg-[#F8F5EF]/30 pt-2 border-t border-[#D4AF6A]/20">
                      <div className="space-y-6 pt-4">
                        <JsonFieldEditor 
                          label="" 
                          value={content} 
                          onUpload={handleUpload}
                          onChange={(newContent) => setEditValues(prev => ({ ...prev, [section.id]: newContent }))} 
                        />
                      </div>
                      
                      {/* Save Button */}
                      <div className="mt-8 pt-4 flex justify-end">
                        <Button
                          onClick={() => handleSaveSection(section)}
                          disabled={savingId === section.id}
                          className="bg-[#071F1B] hover:bg-[#071F1B]/90 text-[#D4AF6A]"
                        >
                          {savingId === section.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                          {savingId === section.id ? 'Saving...' : 'Save Section'}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            Page not found.
          </div>
        )}
      </div>

      {/* Right Side: Live Preview */}
      <div className="w-1/2 bg-gray-200 relative flex flex-col">
        {/* Device Toggle */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white rounded-full shadow-lg p-1 flex items-center gap-1 z-10">
          <Button
            variant="ghost"
            size="sm"
            className={`rounded-full px-4 ${deviceMode === 'desktop' ? 'bg-[#D4AF6A] text-white hover:bg-[#D4AF6A]/90 hover:text-white' : 'text-gray-500'}`}
            onClick={() => setDeviceMode('desktop')}
          >
            <Monitor className="w-4 h-4 mr-2" /> Desktop
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`rounded-full px-4 ${deviceMode === 'mobile' ? 'bg-[#D4AF6A] text-white hover:bg-[#D4AF6A]/90 hover:text-white' : 'text-gray-500'}`}
            onClick={() => setDeviceMode('mobile')}
          >
            <Smartphone className="w-4 h-4 mr-2" /> Mobile
          </Button>
        </div>

        {/* Preview Container */}
        <div className="flex-1 p-4 pt-20 flex items-center justify-center overflow-hidden">
          <div 
            className={`bg-white rounded-lg shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${
              deviceMode === 'desktop' ? 'w-full h-full' : 'w-[375px] h-[812px]'
            }`}
          >
            {selectedPage && (
              <iframe
                ref={iframeRef}
                key={refreshKey}
                src={(() => {
                  const slug = selectedPage.slug;
                  if (slug === 'home') return '/';
                  return `/${slug}`;
                })()}
                className="w-full h-full border-0"
                title="Live Preview"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
