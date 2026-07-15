'use client';

import { useState } from 'react';

type BusinessArea = 'RESTAURANT' | 'FRONT_DESK';

const areas = {
  RESTAURANT: {
    eyebrow: 'Food & Beverage',
    title: 'Restaurant',
    description:
      'Create incentives for restaurant employees using check or guest performance.',
    objectives: [
      [
        'Increase revenue per check',
        'Reward employees as average check value improves.',
      ],
      [
        'Increase revenue per guest',
        'Reward employees as revenue per guest improves.',
      ],
      [
        'Reward individual performance',
        'Each employee earns from their own results.',
      ],
      [
        'Create a team incentive',
        'Share a team reward using clear allocations.',
      ],
    ],
  },
  FRONT_DESK: {
    eyebrow: 'Hotel Operations',
    title: 'Front Desk',
    description:
      'Create incentives for agents using revenue, upgrades, and performance levels.',
    objectives: [
      [
        'Reward incremental revenue',
        'Pay employees based on qualifying revenue.',
      ],
      [
        'Reward products or upgrades',
        'Focus the plan on selected products or services.',
      ],
      [
        'Pay a tiered commission',
        'Increase rewards at higher performance levels.',
      ],
      ['Add a performance bonus', 'Add a clear bonus to a core incentive.'],
    ],
  },
} as const;

export default function Home() {
  const [selectedArea, setSelectedArea] = useState<BusinessArea | null>(null);

  return (
    <main>
      <header className="product-header">
        <a className="brand" href="#">
          Incentives
        </a>
        <span className="status-pill">Proof of concept</span>
      </header>

      <section className="hero">
        <p className="step-label">
          Create a plan · Step {selectedArea ? '2' : '1'} of 8
        </p>
        <h1>
          {selectedArea
            ? `What would you like to accomplish in ${areas[selectedArea].title}?`
            : 'Where will this incentive plan be used?'}
        </h1>
        <p className="lead">
          {selectedArea
            ? 'Choose the outcome that best describes your plan. We will recommend a starting template.'
            : 'Your choice determines the available data, performance measures, and plan templates.'}
        </p>
      </section>

      {!selectedArea ? (
        <section className="choice-grid" aria-label="Business areas">
          {(Object.keys(areas) as BusinessArea[]).map((key) => {
            const area = areas[key];
            return (
              <button
                className="area-card"
                key={key}
                onClick={() => setSelectedArea(key)}
              >
                <span className="area-icon" aria-hidden="true">
                  {key === 'RESTAURANT' ? 'R' : 'F'}
                </span>
                <span className="eyebrow">{area.eyebrow}</span>
                <strong>{area.title}</strong>
                <span>{area.description}</span>
                <span className="card-action">Choose {area.title} →</span>
              </button>
            );
          })}
        </section>
      ) : (
        <section>
          <div className="context-row">
            <button
              className="back-button"
              onClick={() => setSelectedArea(null)}
            >
              ← Change area
            </button>
            <span>{areas[selectedArea].title}</span>
          </div>
          <div className="objective-list">
            {areas[selectedArea].objectives.map(([title, description]) => (
              <button className="objective-card" key={title}>
                <span>
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
                <span aria-hidden="true">→</span>
              </button>
            ))}
            <button className="objective-card secondary">
              <span>
                <strong>Start from an existing plan</strong>
                <small>Copy a plan that already works for your business.</small>
              </span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </section>
      )}

      <aside className="trust-note">
        <span aria-hidden="true">✓</span>
        <p>
          <strong>Preview with confidence.</strong> Every simulation will use
          the same calculation rules as live payouts.
        </p>
      </aside>
    </main>
  );
}
