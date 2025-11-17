export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

export const showNotification = (
  type: NotificationType,
  title: string,
  message: string
): void => {
  // In a real implementation, this would integrate with a notification system
  // For now, we'll just log to console
  console.log(`[${type.toUpperCase()}] ${title}: ${message}`);
  
  // Create a browser notification if permissions are granted
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, {
      body: message,
      icon: type === 'success' ? '/icons/success.png' : 
            type === 'error' ? '/icons/error.png' : 
            type === 'warning' ? '/icons/warning.png' : 
            '/icons/info.png'
    });
  }
};

export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) {
    return false;
  }
  
  if (Notification.permission === 'granted') {
    return true;
  }
  
  const permission = await Notification.requestPermission();
  return permission === 'granted';
};

export const createNotification = (
  type: NotificationType,
  title: string,
  message: string
): Notification => {
  return {
    id: Math.random().toString(36).substr(2, 9),
    type,
    title,
    message,
    timestamp: new Date(),
    read: false
  };
};

export const markAsRead = (notification: Notification): Notification => {
  return {
    ...notification,
    read: true
  };
};