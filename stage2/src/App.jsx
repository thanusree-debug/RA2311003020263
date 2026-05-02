import { useEffect } from 'react';
import NotificationsPage from './pages/NotificationsPage';
import { Log } from './logger';

export default function App() {
  useEffect(() => {
    Log('frontend', 'INFO', 'component', 'Notifications page loaded');
  }, []);

  return <NotificationsPage />;
}
