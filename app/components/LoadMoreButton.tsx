"use client";

interface LoadMoreButtonProps {
  loading: boolean;
  onClick: () => void;
}

export default function LoadMoreButton({ loading, onClick }: LoadMoreButtonProps) {
  return (
    <div className="text-center">
      <button
        className="btn btn-success"
        onClick={onClick}
        disabled={loading}
      >
        {loading ? "Loading..." : "Load More"}
      </button>
    </div>
  );
}