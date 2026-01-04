import React from 'react';

const Skeleton = () => {
    return (
        <div className="skeleton-wrapper">
            {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="skeleton skeleton-row"></div>
            ))}
        </div>
    );
};

export default Skeleton;
