import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import api, { NotificationRecord } from '../lib/api-client';
import { getSupabaseClient } from '../lib/auth-client';
import type { RealtimeChannel } from '@supabase/supabase-js';

interface NotificationContextType {
  notifications: NotificationRecord[];
  unreadCount: number;
  loading: boolean;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;
  refreshNotifications: () => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

interface NotificationProviderProps {
  children: React.ReactNode;
  clientId?: string | null;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children, clientId = null }) => {
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const channelRef = useRef<RealtimeChannel | null>(null);

  const unreadCount = notifications.filter(n => !n.read_at).length;

  const fetchNotifications = useCallback(async () => {
    const result = await api.getNotifications(50);
    if (result.success && result.data) {
      setNotifications(result.data);
    } else if (result.error) {
      console.warn('[NotificationContext] Failed to fetch notifications:', result.error);
    }
  }, []);

  const refreshNotifications = useCallback(async () => {
    if (clientId) await fetchNotifications();
  }, [clientId, fetchNotifications]);

  // Re-initialize whenever the signed-in business changes. This prevents
  // fetching before auth is ready and stops one account's notifications
  // surviving into the next session.
  useEffect(() => {
    let cancelled = false;

    if (!clientId) {
      setNotifications([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setNotifications([]);

    const init = async () => {
      await fetchNotifications();
      if (cancelled) return;

      let supabase;
      try {
        supabase = getSupabaseClient();
      } catch (err) {
        console.error('[NotificationContext] Supabase unavailable:', err);
        setLoading(false);
        return;
      }

      const filter = `client_id=eq.${clientId}`;
      const channel = supabase
        .channel(`notifications-${clientId}`)
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'notifications', filter },
          (payload) => {
            const newNotif = payload.new as NotificationRecord;
            if (newNotif.client_id !== clientId) return;
            setNotifications(prev => {
              if (prev.some(n => n.id === newNotif.id)) return prev;
              return [newNotif, ...prev].slice(0, 50);
            });
          }
        )
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'notifications', filter },
          (payload) => {
            const updated = payload.new as NotificationRecord;
            if (updated.client_id !== clientId) return;
            setNotifications(prev =>
              prev.map(n => (n.id === updated.id ? updated : n))
            );
          }
        )
        .on(
          'postgres_changes',
          { event: 'DELETE', schema: 'public', table: 'notifications', filter },
          (payload) => {
            const deleted = payload.old as { id: string; client_id?: string };
            if (deleted.client_id && deleted.client_id !== clientId) return;
            setNotifications(prev => prev.filter(n => n.id !== deleted.id));
          }
        )
        .subscribe((status) => {
          if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
            console.warn('[NotificationContext] Realtime channel status:', status);
          }
        });

      if (cancelled) {
        supabase.removeChannel(channel);
        return;
      }

      channelRef.current = channel;
      setLoading(false);
    };

    void init();

    return () => {
      cancelled = true;
      const channel = channelRef.current;
      channelRef.current = null;
      if (channel) {
        try {
          getSupabaseClient().removeChannel(channel);
        } catch {
          // ignore
        }
      }
    };
  }, [clientId, fetchNotifications]);

  const markAsRead = useCallback(async (id: string) => {
    setNotifications(prev =>
      prev.map(n =>
        n.id === id ? { ...n, read_at: new Date().toISOString() } : n
      )
    );
    const result = await api.markNotificationRead(id);
    if (!result.success) {
      console.error('[NotificationContext] Failed to mark as read:', result.error);
      await fetchNotifications();
    }
  }, [fetchNotifications]);

  const markAllAsRead = useCallback(async () => {
    const now = new Date().toISOString();
    setNotifications(prev => prev.map(n => ({ ...n, read_at: n.read_at || now })));
    const result = await api.markAllNotificationsRead();
    if (!result.success) {
      console.error('[NotificationContext] Failed to mark all as read:', result.error);
      await fetchNotifications();
    }
  }, [fetchNotifications]);

  const deleteNotification = useCallback(async (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    const result = await api.deleteNotification(id);
    if (!result.success) {
      console.error('[NotificationContext] Failed to delete notification:', result.error);
      await fetchNotifications();
    }
  }, [fetchNotifications]);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        loading,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        refreshNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
