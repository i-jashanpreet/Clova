import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

export type User = {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
};

export type Condition = 'Like new' | 'Good' | 'Fair';
export type ItemStatus = 'Draft' | 'Listed' | 'Donated' | 'In progress' | 'Sold' | 'Recycled' | 'Upcycled';
export type Pathway = 'Resell' | 'Donate' | 'Reuse' | 'Upcycle' | 'Recycle';

export interface GarmentItem {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  brand: string;
  size: string;
  condition: Condition;
  colorName: string;
  colorHex: string;
  price: number;
  originalPrice?: number;
  material: string;
  description: string;
  sellerId: string;
  sellerName: string;
  sellerAvatarColor: string;
  sellerRating: number;
  location: string;
  postedAt: string;
  likes: number;
  tags: string[];
  pathway: Pathway;
  co2SavedKg: number;
  waterSavedL: number;
  status: ItemStatus;
  photoUrl?: string; // base64 string
}

export interface Request {
  id: string;
  itemId: string;
  requesterId: string;
  status: 'Pending' | 'Accepted' | 'Declined';
  message: string;
  createdAt: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface ClovaState {
  user: User | null;
  items: GarmentItem[];
  savedItems: string[];
  requests: Request[];
  toasts: ToastMessage[];
  
  // Actions
  login: (email: string, name?: string) => void;
  logout: () => void;
  
  setItems: (items: GarmentItem[]) => void;
  addItem: (item: Omit<GarmentItem, 'id' | 'postedAt' | 'likes'>) => void;
  updateItem: (id: string, updates: Partial<GarmentItem>) => void;
  deleteItem: (id: string) => void;
  
  toggleSaveItem: (id: string) => void;
  
  sendRequest: (itemId: string, message: string) => void;
  updateRequestStatus: (id: string, status: Request['status']) => void;
  
  resetDemoData: () => void;
  
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
}

const colors = ['#16382B', '#E2704A', '#6CB6E8', '#F2B632', '#9CCB3B', '#F08A8A'];

export const useStore = create<ClovaState>()(
  persist(
    (set, get) => ({
      user: null,
      items: [],
      savedItems: [],
      requests: [],
      toasts: [],

      login: (email, name = 'Demo User') => {
        set({
          user: {
            id: 'user-1',
            name,
            email,
            avatarColor: colors[Math.floor(Math.random() * colors.length)],
          }
        });
      },

      logout: () => {
        set({ user: null });
      },

      setItems: (items) => set({ items }),

      addItem: (itemData) => {
        const newItem: GarmentItem = {
          ...itemData,
          id: uuidv4(),
          postedAt: new Date().toISOString(),
          likes: 0,
        };
        set((state) => ({ items: [newItem, ...state.items] }));
      },

      updateItem: (id, updates) => {
        set((state) => ({
          items: state.items.map(item => item.id === id ? { ...item, ...updates } : item)
        }));
      },

      deleteItem: (id) => {
        set((state) => ({
          items: state.items.filter(item => item.id !== id),
          savedItems: state.savedItems.filter(savedId => savedId !== id)
        }));
      },

      toggleSaveItem: (id) => {
        set((state) => {
          const isSaved = state.savedItems.includes(id);
          if (isSaved) {
            return { savedItems: state.savedItems.filter(i => i !== id) };
          } else {
            return { savedItems: [...state.savedItems, id] };
          }
        });
      },

      sendRequest: (itemId, message) => {
        const user = get().user;
        if (!user) return;
        const newReq: Request = {
          id: uuidv4(),
          itemId,
          requesterId: user.id,
          status: 'Pending',
          message,
          createdAt: new Date().toISOString()
        };
        set((state) => ({ requests: [newReq, ...state.requests] }));
      },

      updateRequestStatus: (id, status) => {
        set((state) => ({
          requests: state.requests.map(req => req.id === id ? { ...req, status } : req)
        }));
      },

      resetDemoData: () => {
        // Will be called to reset to initial mock data
        set({ user: null, savedItems: [], requests: [] });
      },

      addToast: (message, type = 'success') => {
        const id = uuidv4();
        set((state) => ({
          toasts: [...state.toasts, { id, message, type }]
        }));
        // Auto remove after 3s
        setTimeout(() => {
          get().removeToast(id);
        }, 3000);
      },

      removeToast: (id) => {
        set((state) => ({
          toasts: state.toasts.filter(t => t.id !== id)
        }));
      }
    }),
    {
      name: 'clova_storage_v2',
      partialize: (state) => Object.fromEntries(
        Object.entries(state).filter(([key]) => key !== 'toasts')
      ),
    }
  )
);
