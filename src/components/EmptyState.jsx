import styles from './EmptyState.module.css';

export default function EmptyState() {
  return (
    <div className={styles.statusMessage} role="alert">
      <span className={styles.statusIcon} aria-hidden="true">
        ⚠️
      </span>
      <p className={styles.statusTitle}>상품을 불러오지 못했어요</p>
      <p className={styles.statusDesc}>잠시 후 다시 시도해 주세요.</p>
    </div>
  );
}
