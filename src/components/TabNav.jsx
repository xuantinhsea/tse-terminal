import React from 'react';
import { TABS } from '../hooks/useHashRoute.js';

export function TabNav({ route, navigate }) {
  return (
    <div className="tabnav">
      {TABS.map((tab, i) => (
        <button
          key={tab.slug}
          className={`tab-btn ${route === tab.slug ? 'active' : ''}`}
          onClick={() => navigate(tab.slug)}
          title={`${tab.label} — ${tab.sub} (Press ${i + 1})`}
        >
          <span className="icon">{tab.icon}</span>
          <span className="label">{tab.label}</span>
          <span className="sub">{tab.sub}</span>
          <span className="hotkey">{i + 1}</span>
        </button>
      ))}
    </div>
  );
}
