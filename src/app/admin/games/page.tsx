"use client";
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Edit, Trash2, Folder, Layers, PlusCircle } from 'lucide-react';
import { fetchGames, createGame, updateGame, deleteGame, createCategory, updateCategory, deleteCategory, createSession, updateSession, deleteSession } from '@/lib/api';
import { useToast } from "@/hooks/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Loader2 } from "lucide-react";

export default function AdminGames() {
  const { toast } = useToast();
  const [games, setGames] = useState<any[]>([]);
  const [selectedGame, setSelectedGame] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Delete Confirm State
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean, type: 'game'|'category'|'session'|null, id: number|null }>({ isOpen: false, type: null, id: null });
  
  // Game Dialog State
  const [isGameDialogOpen, setIsGameDialogOpen] = useState(false);
  const [gameFormData, setGameFormData] = useState({ id: 0, name: '', description: '' });

  // Category Dialog State
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [categoryFormData, setCategoryFormData] = useState({ id: 0, gameId: 0, name: '', description: '' });

  // Session Dialog State
  const [isSessionDialogOpen, setIsSessionDialogOpen] = useState(false);
  const [sessionFormData, setSessionFormData] = useState({ 
    id: 0, categoryId: 0, title: '', subtitle: '', description: '', 
    pricePerPerson: 0, duration: 60, minPlayers: 1, maxPlayers: 4,
    serviceOptions: [] as { serviceOptionId: number, price: number }[]
  });

  const loadGames = async () => {
    try {
      const data = await fetchGames();
      setGames(data);
      if (selectedGame) {
        const updatedSelected = data.find((g: any) => g.id === selectedGame.id);
        setSelectedGame(updatedSelected || null);
      } else if (data.length > 0) {
        setSelectedGame(data[0]);
      }
    } catch (error: any) {
      console.error(error);
      toast({ title: "Error loading games", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadGames();
  }, []);

  const handleSaveGame = async () => {
    const token = localStorage.getItem('mahjong_token') || '';
    try {
      if (gameFormData.id) {
        await updateGame(gameFormData.id, { name: gameFormData.name, description: gameFormData.description }, token);
        toast({ title: "Game updated" });
      } else {
        await createGame({ name: gameFormData.name, description: gameFormData.description }, token);
        toast({ title: "Game created" });
      }
      setIsGameDialogOpen(false);
      loadGames();
    } catch (error: any) {
      toast({ title: "Error saving game", variant: "destructive" });
    }
  };

  const handleSaveCategory = async () => {
    const token = localStorage.getItem('mahjong_token') || '';
    try {
      if (categoryFormData.id) {
        await updateCategory(categoryFormData.id, { name: categoryFormData.name, description: categoryFormData.description }, token);
        toast({ title: "Category updated" });
      } else {
        await createCategory({ gameId: categoryFormData.gameId, name: categoryFormData.name, description: categoryFormData.description }, token);
        toast({ title: "Category created" });
      }
      setIsCategoryDialogOpen(false);
      loadGames();
    } catch (error: any) {
      toast({ title: "Error saving category", variant: "destructive" });
    }
  };

  const handleSaveSession = async () => {
    const token = localStorage.getItem('mahjong_token') || '';
    try {
      const data = {
        categoryId: sessionFormData.categoryId,
        title: sessionFormData.title,
        subtitle: sessionFormData.subtitle,
        description: sessionFormData.description,
        pricePerPerson: Number(sessionFormData.pricePerPerson),
        duration: Number(sessionFormData.duration),
        minPlayers: Number(sessionFormData.minPlayers),
        maxPlayers: Number(sessionFormData.maxPlayers),
        // Simplification: Not managing serviceOptions in MVP UI unless required
      };
      
      if (sessionFormData.id) {
        await updateSession(sessionFormData.id, data, token);
        toast({ title: "Session updated" });
      } else {
        await createSession(data, token);
        toast({ title: "Session created" });
      }
      setIsSessionDialogOpen(false);
      loadGames();
    } catch (error: any) {
      toast({ title: "Error saving session", variant: "destructive" });
    } finally {
      
    }
  };

  const requestDelete = (type: 'game' | 'category' | 'session', id: number) => {
    setDeleteConfirm({ isOpen: true, type, id });
  };

  const confirmDelete = async () => {
    const { type, id } = deleteConfirm;
    if (!type || id === null) return;
    
    setDeleteConfirm({ isOpen: false, type: null, id: null });
    const token = localStorage.getItem('mahjong_token') || '';
    
    try {
      if (type === 'game') await deleteGame(id, token);
      if (type === 'category') await deleteCategory(id, token);
      if (type === 'session') await deleteSession(id, token);
      toast({ title: `${type} deleted successfully` });
      loadGames();
    } catch (error: any) {
      toast({ title: `Error deleting ${type}`, description: error.message, variant: "destructive" });
    } finally {
      
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] gap-6 p-6 overflow-hidden">
      
      {/* LEFT PANE - Games List */}
      <Card className="w-1/3 flex flex-col h-full border-none shadow-sm bg-white overflow-hidden rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
          <CardTitle className="text-xl font-serif">Games</CardTitle>
          <Button size="sm" onClick={() => { setGameFormData({ id: 0, name: '', description: '' }); setIsGameDialogOpen(true); }}>
            <Plus className="w-4 h-4 mr-1" /> Add Game
          </Button>
        </CardHeader>
        <CardContent className="p-0 overflow-y-auto flex-1">
          {isLoading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="w-6 h-6 animate-spin text-stone-400" />
            </div>
          ) : games.map(game => (
            <div 
              key={game.id} 
              className={`p-4 border-b cursor-pointer hover:bg-slate-50 flex justify-between items-center ${selectedGame?.id === game.id ? 'bg-[#F8F5EF] border-l-4 border-l-primary' : ''}`}
              onClick={() => setSelectedGame(game)}
            >
              <div>
                <h3 className="font-medium text-slate-900">{game.name}</h3>
                <p className="text-sm text-slate-500 truncate max-w-[200px]">{game.description}</p>
              </div>
              <div className="flex gap-1" onClick={e => e.stopPropagation()}>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-blue-600" onClick={() => {
                  setGameFormData({ id: game.id, name: game.name, description: game.description || '' });
                  setIsGameDialogOpen(true);
                }}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-red-600" onClick={() => requestDelete('game', game.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* RIGHT PANE - Categories & Sessions */}
      <Card className="flex-1 flex flex-col h-full border-none shadow-sm bg-white overflow-hidden rounded-2xl">
        {selectedGame ? (
          <>
            <CardHeader className="flex flex-row items-center justify-between pb-4 border-b">
              <div>
                <CardTitle className="text-2xl font-serif">{selectedGame.name}</CardTitle>
                <CardDescription>{selectedGame.description}</CardDescription>
              </div>
              <Button onClick={() => { setCategoryFormData({ id: 0, gameId: selectedGame.id, name: '', description: '' }); setIsCategoryDialogOpen(true); }}>
                <Folder className="w-4 h-4 mr-2" /> Add Category
              </Button>
            </CardHeader>
            <CardContent className="p-6 overflow-y-auto flex-1">
              
              {selectedGame.categories?.length === 0 ? (
                <div className="text-center py-10 text-slate-500">
                  <Folder className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                  <p>No categories found for this game.</p>
                  <Button variant="outline" className="mt-4" onClick={() => { setCategoryFormData({ id: 0, gameId: selectedGame.id, name: '', description: '' }); setIsCategoryDialogOpen(true); }}>
                    Create first category
                  </Button>
                </div>
              ) : (
                <Accordion type="multiple" className="w-full space-y-4">
                  {selectedGame.categories?.map((category: any) => (
                    <AccordionItem value={`category-${category.id}`} key={category.id} className="border rounded-xl bg-white px-4 shadow-sm">
                      <AccordionTrigger className="hover:no-underline py-4 group">
                        <div className="flex items-center justify-between w-full pr-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-[#F8F5EF] rounded-lg">
                              <Layers className="w-5 h-5 text-primary" />
                            </div>
                            <div className="text-left">
                              <h4 className="font-semibold text-slate-900">{category.name}</h4>
                              <p className="text-sm text-slate-500 font-normal">{category.sessions?.length || 0} Sessions</p>
                            </div>
                          </div>
                          <div className="flex gap-2" onClick={e => e.stopPropagation()}>
                            <div role="button" className="inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-secondary text-secondary-foreground hover:bg-secondary/80 h-8 px-3 text-xs" onClick={() => {
                               setSessionFormData({ 
                                id: 0, categoryId: category.id, title: '', subtitle: '', description: '', 
                                pricePerPerson: 0, duration: 60, minPlayers: 1, maxPlayers: 4, serviceOptions: [] 
                              });
                              setIsSessionDialogOpen(true);
                            }}>
                              <PlusCircle className="w-4 h-4 mr-1" /> Add Session
                            </div>
                            <div role="button" className="inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background hover:bg-accent hover:text-accent-foreground h-8 w-8 text-slate-400 hover:text-blue-600" onClick={() => {
                              setCategoryFormData({ id: category.id, gameId: selectedGame.id, name: category.name, description: category.description || '' });
                              setIsCategoryDialogOpen(true);
                            }}>
                              <Edit className="w-4 h-4" />
                            </div>
                            <div role="button" className="inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background hover:bg-accent hover:text-accent-foreground h-8 w-8 text-slate-400 hover:text-red-600" onClick={() => requestDelete('category', category.id)}>
                              <Trash2 className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pt-2 pb-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                          {category.sessions?.map((session: any) => (
                            <div key={session.id} className="border rounded-lg p-4 bg-slate-50 relative group">
                              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button size="icon" variant="secondary" className="h-7 w-7 bg-white" onClick={() => {
                                  setSessionFormData({
                                    id: session.id, categoryId: category.id, title: session.title, subtitle: session.subtitle || '', description: session.description || '',
                                    pricePerPerson: session.pricePerPerson, duration: session.duration, minPlayers: session.minPlayers, maxPlayers: session.maxPlayers,
                                    serviceOptions: []
                                  });
                                  setIsSessionDialogOpen(true);
                                }}>
                                  <Edit className="w-3 h-3" />
                                </Button>
                                <Button size="icon" variant="secondary" className="h-7 w-7 bg-white text-red-600" onClick={() => requestDelete('session', session.id)}>
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                              <h5 className="font-semibold text-primary">{session.title}</h5>
                              {session.subtitle && <p className="text-sm text-slate-600 mb-1">{session.subtitle}</p>}
                              {session.description && <p className="text-sm text-slate-500 mb-2 italic line-clamp-2">{session.description}</p>}
                              <div className="flex flex-wrap gap-2 mt-3">
                                <span className="text-xs bg-white border px-2 py-1 rounded-md font-medium">${Number(session.pricePerPerson)}/person</span>
                                <span className="text-xs bg-white border px-2 py-1 rounded-md font-medium">{session.duration} mins</span>
                                <span className="text-xs bg-white border px-2 py-1 rounded-md font-medium">{session.minPlayers}-{session.maxPlayers} players</span>
                              </div>
                            </div>
                          ))}
                          {category.sessions?.length === 0 && (
                            <div className="col-span-2 text-sm text-slate-500 italic p-4 text-center border border-dashed rounded-lg">
                              No sessions in this category yet.
                            </div>
                          )}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}
            </CardContent>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
            <Layers className="w-16 h-16 mb-4 text-slate-200" />
            <p>Select a game from the left to manage its categories and sessions</p>
          </div>
        )}
      </Card>

      {/* --- DIALOGS --- */}
      
      {/* Game Dialog */}
      <Dialog open={isGameDialogOpen} onOpenChange={setIsGameDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{gameFormData.id ? 'Edit Game' : 'Create New Game'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input value={gameFormData.name} onChange={e => setGameFormData({...gameFormData, name: e.target.value})} placeholder="e.g. American Mahjong" />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={gameFormData.description} onChange={e => setGameFormData({...gameFormData, description: e.target.value})} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsGameDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveGame}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Category Dialog */}
      <Dialog open={isCategoryDialogOpen} onOpenChange={setIsCategoryDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{categoryFormData.id ? 'Edit Category' : 'Create New Category'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input value={categoryFormData.name} onChange={e => setCategoryFormData({...categoryFormData, name: e.target.value})} placeholder="e.g. Guided Play" />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={categoryFormData.description} onChange={e => setCategoryFormData({...categoryFormData, description: e.target.value})} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCategoryDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveCategory}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Session Dialog */}
      <Dialog open={isSessionDialogOpen} onOpenChange={setIsSessionDialogOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{sessionFormData.id ? 'Edit Session' : 'Create New Session'}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2 space-y-2">
              <Label>Title</Label>
              <Input value={sessionFormData.title} onChange={e => setSessionFormData({...sessionFormData, title: e.target.value})} placeholder="e.g. Level 1 - Foundation" />
            </div>
            <div className="col-span-2 space-y-2">
              <Label>Subtitle</Label>
              <Input value={sessionFormData.subtitle} onChange={e => setSessionFormData({...sessionFormData, subtitle: e.target.value})} />
            </div>
            <div className="col-span-2 space-y-2">
              <Label>Description</Label>
              <Textarea value={sessionFormData.description} onChange={e => setSessionFormData({...sessionFormData, description: e.target.value})} />
            </div>
            
            <div className="space-y-2">
              <Label>Base Price Per Person ($)</Label>
              <Input type="number" min="0" value={sessionFormData.pricePerPerson} onChange={e => setSessionFormData({...sessionFormData, pricePerPerson: Number(e.target.value)})} />
            </div>
            <div className="space-y-2">
              <Label>Duration (minutes)</Label>
              <Input type="number" min="15" step="15" value={sessionFormData.duration} onChange={e => setSessionFormData({...sessionFormData, duration: Number(e.target.value)})} />
            </div>
            <div className="space-y-2">
              <Label>Min Players</Label>
              <Input type="number" min="1" max="4" value={sessionFormData.minPlayers} onChange={e => setSessionFormData({...sessionFormData, minPlayers: Number(e.target.value)})} />
            </div>
            <div className="space-y-2">
              <Label>Max Players</Label>
              <Input type="number" min="1" max="4" value={sessionFormData.maxPlayers} onChange={e => setSessionFormData({...sessionFormData, maxPlayers: Number(e.target.value)})} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSessionDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveSession}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <AlertDialog open={deleteConfirm.isOpen} onOpenChange={(open) => !open && setDeleteConfirm({ isOpen: false, type: null, id: null })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this {deleteConfirm.type} and any associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 text-white hover:bg-red-700">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  );
}
