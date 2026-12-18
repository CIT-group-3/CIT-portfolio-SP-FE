import { Pagination } from "react-bootstrap";

interface PaginationBarProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

// Previous / "Page x of y" / Next for any paged list.
function PaginationBar({ page, totalPages, onPageChange }: PaginationBarProps) {
  if (totalPages <= 1) return null;

  return (
    <Pagination className="justify-content-center mt-3">
      <Pagination.Prev
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      />
      <Pagination.Item disabled>
        Page {page} of {totalPages}
      </Pagination.Item>
      <Pagination.Next
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      />
    </Pagination>
  );
}

export default PaginationBar;
