import css from "./Pagination.module.css";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="Notes pagination">
      <ul className={css.pagination}>
        <li className={currentPage <= 1 ? css.disabled : undefined}>
          <button
            type="button"
            aria-label="Previous page"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
          >
            ←
          </button>
        </li>
        {pages.map((page) => (
          <li
            className={page === currentPage ? css.active : undefined}
            key={page}
          >
            <button
              type="button"
              aria-current={page === currentPage ? "page" : undefined}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          </li>
        ))}
        <li className={currentPage >= totalPages ? css.disabled : undefined}>
          <button
            type="button"
            aria-label="Next page"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
          >
            →
          </button>
        </li>
      </ul>
    </nav>
  );
}
