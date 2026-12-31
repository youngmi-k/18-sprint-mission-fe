import heartInactiveIcon from '../assets/icons/ic-heart-inactive.svg';
import { ProductImage } from './ProductImage';
import styles from './ProductListItem.module.css';

export default function ProductListItem({ item }) {
  const { name, price, images, favoriteCount } = item;
  const imgUrl = images[0];

  return (
    <li className={styles.productListItem}>
      <ProductImage className={styles.img} src={imgUrl} alt={name} />
      <div className={styles.content}>
        <p className={styles.name}>{name}</p>
        <p className={styles.price}>{price.toLocaleString()}원</p>
        <div className={styles.favorite}>
          <img
            src={heartInactiveIcon}
            className={styles.favoriteButton}
            alt="좋아요 버튼"
          />
          <span className={styles.favoriteCount}>{favoriteCount}</span>
        </div>
      </div>
    </li>
  );
}
