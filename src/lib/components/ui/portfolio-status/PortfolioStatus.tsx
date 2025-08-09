"use client"
import React, { useEffect, useState } from 'react';
import styles from './PortfolioStatus.module.css';

type PortfolioData = {
  status?: string;
  current_time?: string;
  portfolio?: {
    balance: number;
    position: number;
    position_price: number;
    pnl_unrealized: number;
    current_price: number;
    pnl_realized: number;
    leverage: number;
    position_size: number;
    fee_ration: number;
    win_streak: number;
    loss_streak: number;
    max_drawndown_percent: number;
    max_drawndown_amount: number;
    total_trades: number;
    total_won: number;
    average_won: number;
    max_won: number;
    total_lost: number;
    average_lost: number;
    max_lost: number;
  };
};

type PortfolioStatusProps = {
  data: PortfolioData;
  theme?: 'ai' | 'crypto';
};

export const PortfolioStatus = ({ data: dataProps, theme = 'ai' }: PortfolioStatusProps) => {

    const [value, setValue] = useState(dataProps)
    useEffect(()=>{
        setValue(dataProps)
        console.log(dataProps)
    }, [dataProps])

    //const status = value?.status;
    const current_time = value?.current_time;
    const portfolio = value?.portfolio;

  const formatNumber = (value: number, isCurrency = true) => {
    return isCurrency 
      ? `$${value?.toFixed(2)}` 
      : value?.toFixed(value % 1 === 0 ? 0 : 2);
  };

  const getValueClass = (value: number) => {
    if (value > 0) return styles.positive;
    if (value < 0) return styles.negative;
    return styles.neutral;
  };

  const metrics = [
    { label: 'Balance', value: portfolio?.balance, formatter: formatNumber },
    { label: 'Position', value: portfolio?.position },
    { label: 'Position Price', value: portfolio?.position_price, formatter: formatNumber },
    { label: 'Current Price', value: portfolio?.current_price, formatter: formatNumber },
    { label: 'Unrealized P&L', value: portfolio?.pnl_unrealized, formatter: formatNumber, colored: true },
    { label: 'Realized P&L', value: portfolio?.pnl_realized, formatter: formatNumber, colored: true },
    //{ label: 'Leverage', value: portfolio?.leverage, formatter: (v: number) => `${v}x` },
    { label: 'Position Size', value: portfolio?.position_size, formatter: formatNumber },
    { label: 'Fee Ratio', value: portfolio?.fee_ration, formatter: (v: number) => `${(v * 100).toFixed(2)}%` },
    { label: 'Win Streak', value: portfolio?.win_streak },
    { label: 'Loss Streak', value: portfolio?.loss_streak },
    { label: 'Max Drawdown', value: portfolio?.max_drawndown_percent, formatter: (v: number) => `${v.toFixed(2)}%` },
    { label: 'Total Trades', value: portfolio?.total_trades },
    { label: 'Total Won', value: portfolio?.total_won },
    { label: 'Avg Won', value: portfolio?.average_won, formatter: formatNumber },
    { label: 'Max Won', value: portfolio?.max_won, formatter: formatNumber },
    { label: 'Total Lost', value: portfolio?.total_lost },
    { label: 'Avg Lost', value: portfolio?.average_lost, formatter: formatNumber },
    { label: 'Max Lost', value: portfolio?.max_lost, formatter: formatNumber },
  ];

  return (
    <div className={`${styles.portfolioContainer} ${theme === 'crypto' ? styles.cryptoTheme : ''}`}>
      <div className={styles.portfolioHeader}>
        <div className="flex items-center">
          <h3 className={styles.portfolioTitle}><span className={`${styles.statusIndicator} ${styles.statusUpdate}`} /> Portfolio Status</h3>
        </div>
        <div className={styles.portfolioTime}>{current_time}</div>
      </div>

      <div className={styles.portfolioGrid}>
        {metrics.map((metric, index) => {
          const formattedValue = metric.formatter 
            ? metric?.formatter(metric?.value || 0)
            : (metric?.value)?.toString();
          
          return (
            <div key={index} className={styles.metricCard}>
              <div className={styles.metricLabel}>{metric.label}</div>
              <div className={`${styles.metricValue} ${metric.colored ? getValueClass(metric?.value || 0) : ''}`}>
                {formattedValue}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};