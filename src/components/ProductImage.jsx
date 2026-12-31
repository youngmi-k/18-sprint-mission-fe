import { useState } from 'react';
import defaultProductImg from '../assets/images/img-default-product.png';
import styles from './ProductImage.module.css';

export function ProductImage({
  src,
  alt,
  fallbackSrc = defaultProductImg,
  className = '',
  onError,
  ...imgProps
}) {
  const [hasImgError, setHasImgError] = useState(false);
  const [prevSrc, setPrevSrc] = useState(src);

  if (prevSrc !== src) {
    setPrevSrc(src);
    setHasImgError(false);
  }

  const resolvedSrc = !src || hasImgError ? fallbackSrc : src;
  const classNames = `${styles.img} ${className}`.trim();

  const handleError = (e) => {
    if (!hasImgError) {
      setHasImgError(true);
    }
    onError?.(e);
  };

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      className={classNames}
      onError={handleError}
      {...imgProps}
    />
  );
}
