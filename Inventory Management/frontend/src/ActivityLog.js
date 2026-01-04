import React from 'react';

const ActivityLog = ({ logs }) => {
    return (
        <div className="activity-log card">
            <h3>Recent Activity</h3>
            <div className="log-list">
                {logs.length === 0 ? (
                    <div className="empty-log">No recent activity</div>
                ) : (
                    logs.map((log) => (
                        <div key={log.id} className="log-item">
                            <div className="log-time">{log.time}</div>
                            <div className="log-msg">
                                <span className="log-icon">{log.icon}</span>
                                {log.message}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ActivityLog;
