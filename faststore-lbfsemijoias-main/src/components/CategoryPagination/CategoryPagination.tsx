import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSearch } from "@faststore/sdk";

import ArrowLeftIcon from "./ArrowLeft";
import ArrowRightIcon from "./ArrowRight";

import styles from "./CategoryPagination.module.scss";

interface IProps {
  totalCount: number;
}

const CategoryPagination = ({ totalCount }: IProps) => {
  const { itemsPerPage, state, setState, resetInfiniteScroll,addNextPage } = useSearch();
  const { query, pathname, asPath } = useRouter();
  const { page: curPage, ...queryRest } = query;
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const currentPage = state.page;

  // const productsAlreadySeen =
  //   (currentPage + 1) * itemsPerPage > totalCount
  //     ? totalCount
  //     : (currentPage + 1) * itemsPerPage;
  // const percentageSeen = (productsAlreadySeen * 100) / totalCount;
  const inTheLastPage = currentPage === totalPages - 1;
  const [inTheFirstPage, setIntTheFirstPage] = useState(false);

  useEffect(() => {
    // Gambiarra: não remover pois o state não é atualizado no lado do servidor
    const currentPage = state.page;
    setIntTheFirstPage(currentPage === 0);
  }, [state.page]);

  // const renderPagination = () => {
  //   const pages: JSX.Element[] = [];
  //   const maxPagesToShow = 5;
  //   const leftOffset = Math.max(currentPage - 1, 1);
  //   const rightOffset = Math.min(currentPage + 3, totalPages - 1);

  //   if (totalPages <= maxPagesToShow) {
  //     for (let i = 0; i < totalPages; i++) {
  //       pages.push(renderPageButton(i));
  //     }
  //   } else {
  //     pages.push(renderPageButton(0));

  //     if (currentPage >= 3) {
  //       pages.push(<span className={styles.ellipsis}>...</span>);
  //     }

  //     for (let i = leftOffset; i <= rightOffset; i++) {
  //       pages.push(renderPageButton(i));
  //     }

  //     if (currentPage < totalPages - 3) {
  //       if (currentPage < totalPages - 4) {
  //         pages.push(<span className={styles.ellipsis}>...</span>);
  //       }
  //       pages.push(renderPageButton(totalPages - 1));
  //     }
  //   }

  //   return pages;
  // };

  const handleClick = (e: React.MouseEvent<HTMLElement>, page: number) => {
    e.preventDefault();
    setState({
      ...state,
      page: page,
    });
    resetInfiniteScroll(page);
  };

  const renderPageButton = (page: number) => {
    const baseUrl = asPath.split("?")[0];
    const pageUrl = `${baseUrl}?page=${page}`;

    return (
      <Link
        key={page}
        href={pageUrl}
        className={`${styles.pageButton} ${
          page === currentPage ? styles.active : ""
        }`}
        onClick={(e) => {
          if (page === currentPage) {
            e.preventDefault();
            return;
          }
          handleClick(e, page);
        }}
      >
        {page + 1}
      </Link>
    );
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.wrapperButtons}>
        <div className={styles.wrapperButtonsContainer}>
          <Link
            href={asPath
              // inTheLastPage
              //   ? asPath
              //   : `${asPath.split("?")[0]}?page=${currentPage + 1}`
            }
            className={`${styles.buttonAllProducts} ${
              inTheLastPage ? styles.disabled : ""
            }`}
            onClick={(e) => {
              addNextPage()
              
            }}
          >
            Próxima Página
          </Link>
          <a href="/area-vip" className={styles.buttonAreaVip}>
            acessar ÁREA VIP
          </a>
        </div>
      </div>
      {/* <div className={styles.count}>
        <div className={styles.progressWrapper}>
          <span
            className={styles.progressComplete}
            style={{ width: `${percentageSeen}%` }}
          ></span>
        </div>
        <p className={styles.countText}>
          Já foram visualizados{" "}
          <span>
            {productsAlreadySeen} de {totalCount}
          </span>
        </p>
      </div>

      <div className={styles.pagination}>
        <button
          onClick={(e) => {
            e.preventDefault();
            if (!inTheFirstPage) {
              const currentPath = window.location.pathname;
              const newUrl = `${currentPath}?page=${currentPage}`;
              window.location.href = newUrl;
            }
          }}
          disabled={inTheFirstPage}
          className={`${styles.stepButton} ${
            inTheFirstPage ? styles.disabled2 : ""
          }`}
        >
          <ArrowLeftIcon />
          <span>Anterior</span>
        </button>
        <div className={styles.pagesContainer}>{renderPagination()}</div>
        <button
          onClick={(e) => {
            e.preventDefault();
            if (!inTheLastPage) {
              const currentPath = window.location.pathname;
              const newUrl = `${currentPath}?page=${currentPage + 2}`;
              window.location.href = newUrl;
            }
          }}
          disabled={inTheLastPage}
          className={`${styles.stepButton} ${
            inTheLastPage ? styles.disabled : ""
          }`}
        >
          <span>Próximo</span>
          <ArrowRightIcon />
        </button>
      </div> */}
    </div>
  );
};

export default CategoryPagination;
