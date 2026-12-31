import { useState } from 'react';
import { getProductList } from '../api/products';
import { useDebounce } from '../hooks/useDebounce';
import { useFetch } from '../hooks/useFetch';
import { useIsMobile, useIsTablet } from '../hooks/useMediaQuery';
import EmptyState from './EmptyState';
import Pagination from './Pagination';
import ProductHeader from './ProductHeader';
import ProductList from './ProductList';
import styles from './ProductListPage.module.css';
import ProductListSkeleton from './ProductListSkeleton';

export default function ProductListPage() {
  const [pgNum, setPgNum] = useState(1);
  const [order, setOrder] = useState('recent');
  const [keyword, setKeyword] = useState('');
  const debouncedKeyword = useDebounce(keyword, 500);

  // 검색어(debouncedKeyword) 변경 시 페이지를 1로 초기화
  const [prevKeyword, setPrevKeyword] = useState(debouncedKeyword);
  if (prevKeyword !== debouncedKeyword) {
    setPrevKeyword(debouncedKeyword);
    setPgNum(1);
  }

  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  const bestPageSize = isMobile ? 1 : isTablet ? 2 : 4;
  const pageSize = isMobile ? 4 : isTablet ? 6 : 10;

  // 화면 크기 변경으로 pageSize가 바뀔 때 페이지를 1로 초기화
  const [prevPageSize, setPrevPageSize] = useState(pageSize);
  if (prevPageSize !== pageSize) {
    setPrevPageSize(pageSize);
    setPgNum(1);
  }

  const {
    data: bestData,
    loading: isBestLoading,
    error: bestError,
  } = useFetch(
    (signal) =>
      getProductList(
        { page: 1, pageSize: bestPageSize, orderBy: 'favorite' },
        { signal },
      ),
    [bestPageSize],
  );

  const {
    data: productsData,
    loading: isProductsLoading,
    error: productsError,
  } = useFetch(
    (signal) =>
      getProductList(
        {
          page: pgNum,
          pageSize,
          orderBy: order,
          keyword: debouncedKeyword,
        },
        { signal },
      ),
    [pgNum, pageSize, order, debouncedKeyword],
  );

  const bestItems = bestData?.list ?? [];
  const items = productsData?.list ?? [];
  const totalCount = productsData?.totalCount ?? 0;

  const handleOrderChange = (newOrder) => {
    setOrder(newOrder);
    setPgNum(1);
  };

  return (
    <main className={styles.main}>
      <h1 className={styles.srOnly}>중고마켓</h1>
      <div className={styles.container}>
        <section className={styles.bestSection}>
          <h2>베스트 상품</h2>
          {isBestLoading ? (
            <ProductListSkeleton count={bestPageSize} variant="best" />
          ) : bestError ? (
            <EmptyState />
          ) : (
            <ProductList items={bestItems} variant="best" />
          )}
        </section>
        <section className={styles.productSection}>
          <div className={styles.productContent}>
            <ProductHeader
              isMobile={isMobile}
              keyword={keyword}
              onKeywordChange={setKeyword}
              order={order}
              onOrderChange={handleOrderChange}
            />
            {isProductsLoading ? (
              <ProductListSkeleton count={pageSize} />
            ) : productsError ? (
              <EmptyState />
            ) : (
              <ProductList items={items} />
            )}
          </div>
          <Pagination
            currentPage={pgNum}
            totalCount={totalCount}
            pageSize={pageSize}
            onPageChange={setPgNum}
          />
        </section>
      </div>
    </main>
  );
}
