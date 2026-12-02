export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export const verifyToken = async (token: string) => {
  const res = await fetch(`${API_URL}/auth/verify`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error('Token expired');
  return res.json();
};

export const fetchCmsPages = async () => {
  const res = await fetch(`${API_URL}/cms/pages`);
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const fetchCmsPageBySlug = async (slug: string) => {
  try {
    const res = await fetch(`${API_URL}/cms/pages/${slug}`, { cache: 'no-store' });
    if (!res.ok) return {};
    return await res.json();
  } catch (e) {
    console.error(`Error fetching CMS page ${slug}:`, e);
    return {};
  }
};

export const updateCmsSection = async (id: number, content: any, token: string) => {
  const res = await fetch(`${API_URL}/cms/sections/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ content })
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const updateCmsPageSeo = async (slug: string, seoData: any, token: string) => {
  const res = await fetch(`${API_URL}/cms/pages/${slug}/seo`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(seoData)
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const uploadMedia = async (file: File, token: string) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const res = await fetch(`${API_URL}/media/upload`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

// Games API
export const fetchGames = async () => {
  const res = await fetch(`${API_URL}/games`);
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const createGame = async (data: any, token: string) => {
  const res = await fetch(`${API_URL}/games`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const updateGame = async (id: number, data: any, token: string) => {
  const res = await fetch(`${API_URL}/games/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const deleteGame = async (id: number, token: string) => {
  const res = await fetch(`${API_URL}/games/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` },
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

// Categories API
export const fetchCategories = async (gameId?: number) => {
  const url = gameId ? `${API_URL}/categories/game/${gameId}` : `${API_URL}/categories`;
  const res = await fetch(url);
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const createCategory = async (data: any, token: string) => {
  const res = await fetch(`${API_URL}/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const updateCategory = async (id: number, data: any, token: string) => {
  const res = await fetch(`${API_URL}/categories/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const deleteCategory = async (id: number, token: string) => {
  const res = await fetch(`${API_URL}/categories/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` },
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

// Sessions API
export const fetchSessions = async () => {
  const res = await fetch(`${API_URL}/sessions`);
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const createSession = async (data: any, token: string) => {
  const res = await fetch(`${API_URL}/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const updateSession = async (id: number, data: any, token: string) => {
  const res = await fetch(`${API_URL}/sessions/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const deleteSession = async (id: number, token: string) => {
  const res = await fetch(`${API_URL}/sessions/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` },
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

// Age Groups API
export const fetchAgeGroups = async () => {
  const res = await fetch(`${API_URL}/age-groups`);
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const createAgeGroup = async (data: any, token: string) => {
  const res = await fetch(`${API_URL}/age-groups`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const updateAgeGroup = async (id: number, data: any, token: string) => {
  const res = await fetch(`${API_URL}/age-groups/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const deleteAgeGroup = async (id: number, token: string) => {
  const res = await fetch(`${API_URL}/age-groups/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` },
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

// Service Options API
export const fetchServiceOptions = async () => {
  const res = await fetch(`${API_URL}/service-options`);
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const createServiceOption = async (data: any, token: string) => {
  const res = await fetch(`${API_URL}/service-options`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const updateServiceOption = async (id: number, data: any, token: string) => {
  const res = await fetch(`${API_URL}/service-options/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(data)
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const deleteServiceOption = async (id: number, token: string) => {
  const res = await fetch(`${API_URL}/service-options/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` },
  });
  if (!res.ok) { let err = 'API Request Failed'; try { const data = await res.clone().json(); err = data.message || err; } catch(e){} throw new Error(err); }
  return res.json();
};

export const fetchWeeklySchedules = async (token: string) => {
  const res = await fetch(`${API_URL}/weekly-schedules`, { headers: { Authorization: `Bearer ${token}` } });
  return res.json();
};

export const upsertWeeklySchedule = async (payload: any, token: string) => {
  const res = await fetch(`${API_URL}/weekly-schedules`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload)
  });
  return res.json();
};

export const fetchDateOverrides = async (token: string) => {
  const res = await fetch(`${API_URL}/date-overrides`, { headers: { Authorization: `Bearer ${token}` } });
  return res.json();
};

export const upsertDateOverride = async (payload: any, token: string) => {
  const res = await fetch(`${API_URL}/date-overrides`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload)
  });
  return res.json();
};

export const fetchAvailability = async (year: number, month: number) => {
  const res = await fetch(`${API_URL}/availability?year=${year}&month=${month}`);
  return res.json();
};

export const deleteWeeklySchedule = async (id: number, token: string) => {
  const res = await fetch(`${API_URL}/weekly-schedules/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error('Failed to delete schedule');
  return res.json();
};

export const deleteDateOverride = async (id: number, token: string) => {
  const res = await fetch(`${API_URL}/date-overrides/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Failed to delete date override");
  return res.json();
};

export const createBooking = async (data: any) => {
  const res = await fetch(`${API_URL}/booking`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create booking");
  return res.json();
};

export const fetchBookings = async (
  token?: string, 
  limit?: number, 
  offset?: number, 
  startDate?: string, 
  endDate?: string
) => {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  
  const query = new URLSearchParams();
  if (limit) query.append("limit", limit.toString());
  if (offset !== undefined) query.append("offset", offset.toString());
  if (startDate) query.append("startDate", startDate);
  if (endDate) query.append("endDate", endDate);
  
  const queryString = query.toString() ? `?${query.toString()}` : "";
  const res = await fetch(`${API_URL}/booking${queryString}`, { headers });
  if (!res.ok) throw new Error("Failed to fetch bookings");
  return res.json();
};

export const fetchUsers = async (
  token?: string,
  limit?: number,
  offset?: number
) => {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const query = new URLSearchParams();
  if (limit) query.append("limit", limit.toString());
  if (offset !== undefined) query.append("offset", offset.toString());

  const queryString = query.toString() ? `?${query.toString()}` : "";
  const res = await fetch(`${API_URL}/users${queryString}`, { headers });
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
};

export const fetchDashboardStats = async (token?: string) => {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  
  const res = await fetch(`${API_URL}/dashboard/stats`, { headers });
  if (!res.ok) throw new Error("Failed to fetch dashboard stats");
  return res.json();
};

export const fetchSetting = async (key: string) => {
  const res = await fetch(`${API_URL}/settings/${key}`);
  if (!res.ok) return { value: '' };
  return res.json();
};

export const setSetting = async (key: string, value: string, token: string) => {
  const res = await fetch(`${API_URL}/settings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ key, value }),
  });
  if (!res.ok) throw new Error('Failed to set setting');
  return res.json();
};

