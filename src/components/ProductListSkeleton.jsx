import styles from './ProductListSkeleton.module.css';

export default function ProductListSkeleton({
  count = 10,
  variant = 'default',
}) {
  const listClassNames =
    `${styles.productList} ${styles[variant] || ''}`.trim();

  return (
    <ul
      className={listClassNames}
      aria-busy="true"
      aria-label="상품 목록 불러오는 중"
    >
      {Array.from({ length: count }).map((_, index) => (
        <li key={index} className={styles.productListItem}>
          <div className={`${styles.skeleton} ${styles.img}`} />
          <div className={styles.content}>
            <div className={`${styles.skeleton} ${styles.name}`} />
            <div className={`${styles.skeleton} ${styles.price}`} />
            <div className={`${styles.skeleton} ${styles.favorite}`} />
          </div>
        </li>
      ))}
    </ul>
  );
}
