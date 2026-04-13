import React from 'react';
import styles from './FormFields.module.css';

export function Field({ label, children }) {
  return (
    <div className={styles.fieldGroup}>
      {label && <label className={styles.label}>{label}</label>}
      {children}
    </div>
  );
}

export function FieldRow({ children }) {
  return <div className={styles.row}>{children}</div>;
}

export function Input({ ...props }) {
  return <input className={styles.input} {...props} />;
}

export function TextArea({ ...props }) {
  return <textarea className={styles.textarea} {...props} />;
}

export function SectionTitle({ children }) {
  return <div className={styles.sectionTitle}>{children}</div>;
}

export function AddButton({ children, onClick }) {
  return (
    <button className={styles.addBtn} onClick={onClick} type="button">
      {children}
    </button>
  );
}

export function CardItem({ children }) {
  return <div className={styles.card}>{children}</div>;
}

export function CardHeader({ title, onRemove }) {
  return (
    <div className={styles.cardHeader}>
      <span className={styles.cardTitle}>{title}</span>
      <button className={styles.cardDel} onClick={onRemove} type="button" title="Remove">✕</button>
    </div>
  );
}

export function PrimaryButton({ children, onClick, style }) {
  return (
    <button className={styles.primaryBtn} onClick={onClick} type="button" style={style}>
      {children}
    </button>
  );
}
