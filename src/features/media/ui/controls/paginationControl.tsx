import * as React from "react";
import { createInteractingObservable } from "@livekit/components-core";
import { Chevron, usePagination } from "@livekit/components-react";

export interface PaginationControlProps
  extends Pick<
    ReturnType<typeof usePagination>,
    "totalPageCount" | "nextPage" | "prevPage" | "currentPage"
  > {
  pagesContainer?: React.RefObject<HTMLElement>;
}

export function PaginationControl({
  totalPageCount,
  nextPage,
  prevPage,
  currentPage,
  pagesContainer: connectedElement,
}: PaginationControlProps) {
  const [interactive, setInteractive] = React.useState(false);
  React.useEffect(() => {
    let subscription:
      | ReturnType<ReturnType<typeof createInteractingObservable>["subscribe"]>
      | undefined;
    if (connectedElement) {
      subscription = createInteractingObservable(
        connectedElement.current,
        2000
      ).subscribe(setInteractive);
    }
    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, [connectedElement]);

  return (
    <div
      className="lk-pagination-control"
      data-lk-user-interaction={interactive}
    >
      <button className="lk-button" onClick={prevPage}>
        <Chevron />
      </button>
      <span className="lk-pagination-count">{`${currentPage} of ${totalPageCount}`}</span>
      <button className="lk-button" onClick={nextPage}>
        <Chevron />
      </button>
    </div>
  );
}
