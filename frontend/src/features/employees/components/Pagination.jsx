export default function Pagination({
  currentPage,
  totalPages,
  isPlaceholderData,
  onPageChange,
}) {
  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, startPage + 4);

  if (endPage - startPage < 4) {
    startPage = Math.max(1, endPage - 4);
  }

  const pageButtons = [];
  for (let i = startPage; i <= endPage; i++) {
    pageButtons.push(
      <button
        key={i}
        type="button"
        onClick={() => onPageChange(i)}
        className={`page-number-btn ${currentPage === i ? "active" : ""}`}
      >
        {i}
      </button>,
    );
  }

  return (
    <div className="pagination">
      {currentPage > 1 && (<><button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(1)}
      >
        First
      </button>
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
      >
        &lt;
      </button></>)}

      {pageButtons}

      {currentPage < totalPages && !isPlaceholderData && (
        <>
          <button
            type="button"
            onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
          >
            &gt;
          </button>
          <button type="button" onClick={() => onPageChange(totalPages)}>
            Last
          </button>
        </>
      )}
    </div>
  );
}
