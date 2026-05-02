import { useEffect, useMemo, useState } from 'react';
import { fetchAllNotifications, fetchTopNotifications } from '../api/notifications';
import { Log } from '../logger';
import NotificationList from '../components/NotificationList';
import TopNotifications from '../components/TopNotifications';

const TYPES = ['All', 'Placement', 'Result', 'Event'];

export default function NotificationsPage() {
  const [allNotifications, setAllNotifications] = useState([]);
  const [topNotifications, setTopNotifications] = useState([]);
  const [filterType, setFilterType] = useState('All');
  const [viewedIds, setViewedIds] = useState(new Set());
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const [allData, topData] = await Promise.all([
          fetchAllNotifications(),
          fetchTopNotifications(),
        ]);

        setAllNotifications(allData);
        setTopNotifications(topData);
      } catch (err) {
        setError(err.message);
        Log('frontend', 'ERROR', 'component', `Failed to load notifications: ${err.message}`);
      }
    }

    loadData();
  }, []);

  const filteredNotifications = useMemo(() => {
    return allNotifications.filter((notification) => {
      if (filterType === 'All') {
        return true;
      }
      return notification.Type === filterType;
    });
  }, [allNotifications, filterType]);

  function handleFilterChange(type) {
    setFilterType(type);
    Log('frontend', 'INFO', 'interaction', `Filter selected: ${type}`);
  }

  function handleNotificationClick(notification) {
    const id = notification.ID;
    setViewedIds((prev) => new Set(prev).add(id));
    Log('frontend', 'INFO', 'interaction', `Notification viewed: ${id}`);
  }

  const newNotifications = filteredNotifications.filter((item) => !viewedIds.has(item.ID));
  const viewedNotifications = filteredNotifications.filter((item) => viewedIds.has(item.ID));

  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <h1>Notification Evaluator</h1>
          <p>Live notification feed with priority and viewed state.</p>
        </div>
      </header>

      <section className="summary-panel">
        <TopNotifications notifications={topNotifications} />
      </section>

      <section className="controls-panel">
        <div className="filter-group">
          <span>Filter by type</span>
          <div className="filter-buttons">
            {TYPES.map((type) => (
              <button
                key={type}
                className={filterType === type ? 'active' : ''}
                onClick={() => handleFilterChange(type)}
                type="button"
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {error ? (
        <div className="error-message">{error}</div>
      ) : (
        <div className="notifications-layout">
          <NotificationList
            title="New Notifications"
            notifications={newNotifications}
            onItemClick={handleNotificationClick}
          />

          <NotificationList
            title="Viewed Notifications"
            notifications={viewedNotifications}
            onItemClick={handleNotificationClick}
          />
        </div>
      )}
    </div>
  );
}
