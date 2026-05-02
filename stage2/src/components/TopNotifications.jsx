export default function TopNotifications({ notifications }) {
  return (
    <div className="top-panel">
      <h2>Top 10 Priority Notifications</h2>
      {notifications.length === 0 ? (
        <div className="empty-state">No top notifications available.</div>
      ) : (
        <div className="top-list">
          {notifications.map((notification) => (
            <div key={notification.ID} className="top-card">
              <div className="top-card-header">
                <span className={`chip ${notification.Type.toLowerCase()}`}>{notification.Type}</span>
                <span className="priority">Priority {notification.weight}</span>
              </div>
              <p>{notification.Message}</p>
              <span className="timestamp">{new Date(notification.Timestamp).toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
