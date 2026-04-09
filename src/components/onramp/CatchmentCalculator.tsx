'use client';

import { useState } from 'react';
import styles from './CatchmentCalculator.module.css';

export default function CatchmentCalculator() {
  const [sqft, setSqft] = useState(1800);
  const [rainfall, setRainfall] = useState(52);

  const gallons = Math.round(sqft * rainfall * 0.623 * 0.85);

  return (
    <div className={styles.calculator}>
      <h4 className={styles.heading}>Catchment calculator</h4>
      <div className={styles.inputs}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>
            Roof area <span className={styles.value}>{sqft.toLocaleString()} sq ft</span>
          </span>
          <input
            type="range"
            min={500}
            max={4000}
            step={50}
            value={sqft}
            onChange={(e) => setSqft(Number(e.target.value))}
            className={styles.range}
          />
          <span className={styles.rangeHints}><span>500</span><span>4,000</span></span>
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>
            Annual rainfall <span className={styles.value}>{rainfall} inches</span>
          </span>
          <input
            type="range"
            min={10}
            max={80}
            step={1}
            value={rainfall}
            onChange={(e) => setRainfall(Number(e.target.value))}
            className={styles.range}
          />
          <span className={styles.rangeHints}><span>10″</span><span>80″</span></span>
        </label>
      </div>
      <div className={styles.result}>
        <span className={styles.resultLabel}>Estimated annual harvest</span>
        <span className={styles.resultValue}>{gallons.toLocaleString()} gallons/year</span>
      </div>
      <p className={styles.note}>Tampa avg. rainfall: 52 inches. Formula assumes 85% collection efficiency and 0.623 gal/sq ft/inch.</p>
    </div>
  );
}
