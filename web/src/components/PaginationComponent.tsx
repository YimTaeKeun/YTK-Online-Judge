import styled from 'styled-components';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationInterface {
  totalPage: number;
  nowPageNumber: number;
  handlePageFunc: (targetPage: number) => void;
}

const PaginationNav = styled.nav`
  display: flex;
  justify-content: center;
  margin-top: 24px;
`;

const PageList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  justify-content: center;
`;

const PageButton = styled.button<{ $active?: boolean }>`
  min-width: 36px;
  height: 36px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid ${({ $active }) => ($active ? 'var(--accent)' : 'var(--border-default)')};
  background-color: ${({ $active }) => ($active ? 'var(--accent)' : 'var(--bg-surface)')};
  color: ${({ $active }) => ($active ? 'var(--accent-fg)' : 'var(--text-primary)')};
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  font-variant-numeric: tabular-nums;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;

  &:hover:not(:disabled) {
    background-color: ${({ $active }) => ($active ? 'var(--accent-hover)' : 'var(--bg-hover)')};
    border-color: ${({ $active }) => ($active ? 'var(--accent-hover)' : 'var(--border-strong)')};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const Ellipsis = styled.span`
  min-width: 28px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  font-size: 13px;
  user-select: none;
`;

function buildPageItems(totalPage: number, current: number): Array<number | 'ellipsis'> {
  if (totalPage <= 7) {
    return Array.from({ length: totalPage }, (_, i) => i + 1);
  }

  const items: Array<number | 'ellipsis'> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(totalPage - 1, current + 1);

  if (start > 2) items.push('ellipsis');
  for (let p = start; p <= end; p++) {
    items.push(p);
  }
  if (end < totalPage - 1) items.push('ellipsis');
  items.push(totalPage);

  return items;
}

const PaginationComponent = ({
  totalPage,
  nowPageNumber,
  handlePageFunc,
}: PaginationInterface) => {
  const safeTotal = Math.max(1, totalPage || 1);
  const safeCurrent = Math.min(Math.max(1, nowPageNumber || 1), safeTotal);
  const pageItems = buildPageItems(safeTotal, safeCurrent);

  if (safeTotal <= 1) return null;

  return (
    <PaginationNav aria-label="페이지 탐색">
      <PageList>
        <li>
          <PageButton
            type="button"
            onClick={() => handlePageFunc(safeCurrent - 1)}
            disabled={safeCurrent <= 1}
            aria-label="이전 페이지"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </PageButton>
        </li>

        {pageItems.map((item, idx) =>
          item === 'ellipsis' ? (
            <li key={`ellipsis-${idx}`} aria-hidden="true">
              <Ellipsis>…</Ellipsis>
            </li>
          ) : (
            <li key={item}>
              <PageButton
                type="button"
                $active={item === safeCurrent}
                aria-current={item === safeCurrent ? 'page' : undefined}
                aria-label={`${item} 페이지`}
                onClick={() => {
                  if (item !== safeCurrent) {
                    handlePageFunc(item);
                  }
                }}
              >
                {item}
              </PageButton>
            </li>
          )
        )}

        <li>
          <PageButton
            type="button"
            onClick={() => handlePageFunc(safeCurrent + 1)}
            disabled={safeCurrent >= safeTotal}
            aria-label="다음 페이지"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </PageButton>
        </li>
      </PageList>
    </PaginationNav>
  );
};

export default PaginationComponent;