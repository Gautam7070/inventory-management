import React from 'react';

const AnalyticsChart = ({ products }) => {
    // Get top 5 products by quantity
    const topProducts = [...products]
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);

    const maxQty = Math.max(...topProducts.map(p => p.quantity), 1);

    return (
        <div className="analytics-card card">
            <h3>Inventory Distribution</h3>
            <div className="chart-container">
                {topProducts.length === 0 ? (
                    <div className="empty-chart">Add products to see analytics</div>
                ) : (
                    topProducts.map((p) => (
                        <div key={p.id} className="chart-row">
                            <div className="chart-label" title={p.name}>{p.name}</div>
                            <div className="chart-bar-bg">
                                <div
                                    className="chart-bar-fill"
                                    style={{ width: `${(p.quantity / maxQty) * 100}%` }}
                                ></div>
                            </div>
                            <div className="chart-value">{p.quantity}</div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default AnalyticsChart;
