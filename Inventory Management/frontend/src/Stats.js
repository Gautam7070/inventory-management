import React from 'react';

const Stats = ({ products }) => {
    const totalValue = products.reduce((acc, p) => acc + (Number(p.price) * Number(p.quantity)), 0);
    const totalItems = products.reduce((acc, p) => acc + Number(p.quantity), 0);
    const lowStock = products.filter(p => Number(p.quantity) < 5).length;

    const formatCurrency = (n) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
        }).format(n);
    };

    return (
        <div className="stats-grid">
            <div className="stat-card">
                <div className="stat-icon">💰</div>
                <div className="stat-label">Total Value</div>
                <div className="stat-value">{formatCurrency(totalValue)}</div>
            </div>
            <div className="stat-card">
                <div className="stat-icon">📦</div>
                <div className="stat-label">Total Items</div>
                <div className="stat-value">{totalItems}</div>
            </div>
            <div className="stat-card">
                <div className="stat-icon">⚠️</div>
                <div className="stat-label">Low Stock</div>
                <div className="stat-value">{lowStock}</div>
            </div>
        </div>
    );
};

export default Stats;
