export default function NotificationList({ title, notifications, onItemClick }) {
  return (
    <div className="notification-panel">
      <h2>{title}</h2>
      {notifications.length === 0 ? (
        <div className="empty-state">No notifications available.</div>
      ) : (
        <ul className="notification-list">
          {notifications.map((notification) => (
            <li
              key={notification.ID}
              className="notification-item"
              onClick={() => onItemClick(notification)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => event.key === 'Enter' && onItemClick(notification)}
            >
              <div className="notification-header">
                <span className={`chip ${notification.Type.toLowerCase()}`}>{notification.Type}</span>
                <span className="timestamp">{new Date(notification.Timestamp).toLocaleString()}</span>
              </div>
              <p>{notification.Message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
