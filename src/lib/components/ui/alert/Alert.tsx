"use client"
import React, { useState } from 'react';
import styles from './Alert.module.css';
import {
    FiCheckCircle,
    FiAlertCircle,
    FiAlertTriangle,
    FiInfo,
    FiX
} from 'react-icons/fi';

type AlertType = 'success' | 'error' | 'warning' | 'info';

interface AlertProps {
    type?: AlertType;
    title?: string;
    message: string;
    closable?: boolean;
    className?: string;
    onClose?: () => void;
    autoClose?: number; // en millisecondes
}

const iconMap = {
    success: FiCheckCircle,
    error: FiAlertCircle,
    warning: FiAlertTriangle,
    info: FiInfo,
};

export const Alert: React.FC<AlertProps> = ({
    type = 'success',
    title,
    message,
    closable = true,
    className = '',
    onClose,
    autoClose,
}) => {
    const [visible, setVisible] = useState(true);
    const Icon = iconMap[type];

    const handleClose = () => {
        setVisible(false);
        onClose?.();
    };

    React.useEffect(() => {
        if (autoClose) {
            const timer = setTimeout(() => {
                handleClose();
            }, autoClose);
            return () => clearTimeout(timer);
        }
    }, [autoClose]);

    if (!visible) return null;

    return (
        <div className={`${styles.alert} ${styles[type]} ${styles.fadeIn} ${className}`}>
            <Icon className={styles.icon} />
            <div className={styles.content}>
                {title && <div className={styles.title}>{title}</div>}
                <div>{message}</div>
            </div>
            {closable && (
                <button
                    onClick={handleClose}
                    className={styles.closeButton}
                    aria-label="Fermer l'alerte"
                >
                    <FiX />
                </button>
            )}
        </div>
    );
};
