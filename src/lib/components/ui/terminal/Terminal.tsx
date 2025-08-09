"use client"
import React, { useRef, useEffect } from 'react';
import styles from './Terminal.module.css';

type LogEntry = {
  id: string;
  text: string;
  type?: 'info' | 'success' | 'warning' | 'error' | 'command';
  timestamp?: Date;
};

type TerminalProps = {
  logs: LogEntry[];
  title?: string;
  theme?: 'ai' | 'crypto';
  className?: string;
  onClear?: () => void;
};

export const Terminal = ({ 
  logs, 
  title = 'Terminal', 
  theme = 'ai',
  className = '',
  onClear
}: TerminalProps) => {
  const contentRef = useRef<HTMLDivElement>(null);

  // Auto-scroll vers le bas quand de nouveaux logs arrivent
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [logs]);

  const getLogClass = (type: string = 'info') => {
    switch(type) {
      case 'success': return styles.logSuccess;
      case 'warning': return styles.logWarning;
      case 'error': return styles.logError;
      case 'command': return styles.logCommand;
      default: return styles.logInfo;
    }
  };

  return (
    <div className={`${styles.terminal} ${theme === 'crypto' ? styles.cryptoTheme : ''} ${className}`}>
      <div className={styles.terminalHeader}>
        <h3 className={styles.terminalTitle}>{title}</h3>
        <div className={styles.terminalControls}>
          <div className={`${styles.controlBtn} ${styles.close}`} onClick={onClear} />
          <div className={`${styles.controlBtn} ${styles.minimize}`} />
          <div className={`${styles.controlBtn} ${styles.expand}`} />
        </div>
      </div>
      
      <div className={styles.terminalContent} ref={contentRef}>
        {logs.map((log) => (
          <p 
            key={log.id} 
            className={`${styles.logLine} ${getLogClass(log.type)}`}
          >
            {log.timestamp && `[${log.timestamp.toLocaleTimeString()}] `}
            {log.type === 'command' ? '$ ' : ''}
            {log.text}
          </p>
        ))}
      </div>
    </div>
  );
};