import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components';
import { ArrowDown, ArrowUp, RotateCcw, Search, Tag, X } from 'lucide-react';
import Layout from '../components/Layout';
import PaginationComponent from '../components/PaginationComponent';
import DifficultyBadge from '../components/common/DifficultyBadge';
import StatusBadge from '../components/common/StatusBadge';
import { EmptyState, ErrorState, LoadingState } from '../components/common/StateFeedback';
import { getProblemList } from '../apis/Apis';

const PageContainer = styled.div`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 28px 20px 48px;

  @media (max-width: 640px) {
    padding: 20px 14px 36px;
  }
`;

const PageHeader = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

const PageTitle = styled.h1`
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.02em;
`;

const PageSubtitle = styled.p`
  margin: 4px 0 0;
  font-size: 14px;
  color: var(--text-secondary);
`;

const ToolbarCard = styled.section`
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const SearchForm = styled.form`
  display: flex;
  gap: 8px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

const SearchInputWrap = styled.div`
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
`;

const SearchIconWrap = styled.span`
  position: absolute;
  left: 12px;
  display: inline-flex;
  color: var(--text-muted);
  pointer-events: none;
`;

const SearchInput = styled.input`
  width: 100%;
  height: 40px;
  padding: 0 36px 0 38px;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  font-size: 14px;
  transition: border-color 0.15s ease;

  &::placeholder {
    color: var(--text-muted);
  }

  &:focus {
    outline: none;
    border-color: var(--accent);
  }
`;

const ClearInputButton = styled.button`
  position: absolute;
  right: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;

  &:hover {
    color: var(--text-primary);
    background-color: var(--bg-hover);
  }
`;

const SearchButton = styled.button`
  height: 40px;
  padding: 0 18px;
  border-radius: 8px;
  border: none;
  background-color: var(--accent);
  color: var(--accent-fg);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: var(--accent-hover);
  }
`;

const ControlsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

const SortGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`;

const SortLabel = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  margin-right: 4px;
`;

const SortButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 32px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid ${({ $active }) => ($active ? 'var(--accent)' : 'var(--border-default)')};
  background-color: ${({ $active }) => ($active ? 'var(--accent-soft)' : 'var(--bg-canvas)')};
  color: ${({ $active }) => ($active ? 'var(--accent-text)' : 'var(--text-secondary)')};
  font-size: 13px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;

  &:hover {
    background-color: ${({ $active }) => ($active ? 'var(--accent-soft)' : 'var(--bg-hover)')};
    color: ${({ $active }) => ($active ? 'var(--accent-text)' : 'var(--text-primary)')};
  }
`;

const ActiveTagsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid var(--border-default);
`;

const ActiveTagChip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 9999px;
  border: 1px solid var(--accent);
  background-color: var(--accent-soft);
  color: var(--accent-text);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    opacity: 0.85;
  }
`;

const ResetButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--text-muted);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    color: var(--text-primary);
    background-color: var(--bg-hover);
  }
`;

const TableCard = styled.div`
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
`;

const DesktopTableWrap = styled.div`
  width: 100%;
  overflow-x: auto;

  @media (max-width: 640px) {
    display: none;
  }
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: var(--text-primary);
`;

const TableHead = styled.thead`
  background-color: var(--bg-subtle);
  border-bottom: 1px solid var(--border-default);

  th {
    padding: 12px 14px;
    text-align: left;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-secondary);
    white-space: nowrap;
  }

  th:first-child {
    width: 88px;
    text-align: center;
  }

  th:nth-child(4),
  th:nth-child(5) {
    width: 120px;
    text-align: center;
  }
`;

const TableBody = styled.tbody`
  tr {
    border-bottom: 1px solid var(--border-default);
    transition: background-color 0.12s ease;
  }

  tr:last-child {
    border-bottom: none;
  }

  tr:hover {
    background-color: var(--bg-hover);
  }

  td {
    padding: 12px 14px;
    vertical-align: middle;
  }

  td:first-child {
    text-align: center;
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 600;
    color: var(--text-secondary);
    font-variant-numeric: tabular-nums;
  }

  td:nth-child(4),
  td:nth-child(5) {
    text-align: center;
  }
`;

const ProblemTitleLink = styled(Link)`
  color: var(--text-primary);
  font-weight: 600;
  text-decoration: none;
  display: inline-block;
  line-height: 1.4;

  &:hover {
    color: var(--accent-text);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

const TagList = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`;

const TagButton = styled.button`
  padding: 2px 8px;
  border-radius: 6px;
  border: 1px solid var(--border-default);
  background-color: var(--bg-subtle);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    border-color: var(--accent);
    color: var(--accent-text);
    background-color: var(--accent-soft);
  }
`;

const MoreTagText = styled.span`
  font-size: 12px;
  color: var(--text-muted);
`;

const MobileCardList = styled.div`
  display: none;

  @media (max-width: 640px) {
    display: flex;
    flex-direction: column;
    divide-y: 1px solid var(--border-default);
  }
`;

const MobileProblemCard = styled.article`
  padding: 14px 16px;
  border-bottom: 1px solid var(--border-default);
  display: flex;
  flex-direction: column;
  gap: 10px;

  &:last-child {
    border-bottom: none;
  }
`;

const MobileTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const ProblemNumberMono = styled.span`
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
`;

const MobileBadgeGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`;

interface ProblemDataInterface {
  problemNumber: number;
  title: string;
  difficulty: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

interface ProblemFilterInterface {
  tags: string[];
  searchTerm: string | null;
  ascSortFields: string[];
  descSortFields: string[];
}

interface FilterBtnState {
  PNumU: boolean;
  PNumD: boolean;
  DU: boolean;
  DD: boolean;
  PNameU: boolean;
  PNameD: boolean;
}

const INITIAL_BTN_STATE: FilterBtnState = {
  PNumU: false,
  PNumD: false,
  DU: false,
  DD: false,
  PNameU: false,
  PNameD: false,
};

const SORT_MAPPER: Record<string, 'PName' | 'D' | 'PNum'> = {
  problemName: 'PName',
  difficulty: 'D',
  problemNumber: 'PNum',
};

const ProblemListScreen = () => {
  const [problemData, setProblemData] = useState<ProblemDataInterface[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [buttonState, setButtonState] = useState<FilterBtnState>(INITIAL_BTN_STATE);
  const [filter, setFilter] = useState<ProblemFilterInterface>({
    tags: [],
    searchTerm: null,
    ascSortFields: [],
    descSortFields: [],
  });

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const tagsRaw = searchParams.get('tags');
  const tagsList = tagsRaw ? tagsRaw.split(',').filter(Boolean) : [];

  const ascRaw = searchParams.get('asc');
  const ascList = ascRaw ? ascRaw.split(',').filter(Boolean) : [];

  const descRaw = searchParams.get('desc');
  const descList = descRaw ? descRaw.split(',').filter(Boolean) : [];

  const [totalPage, setTotalPage] = useState<number>(1);
  const page = searchParams.get('page') || '1';
  const problemName = searchParams.get('problemName');

  const buildSearchUrl = (
    targetPage: string = '1',
    finalAsc: string[] = ascList,
    finalDesc: string[] = descList,
    finalTags: string[] = filter.tags,
    nextSearchTerm: string = searchTerm
  ) => {
    const params = new URLSearchParams();
    params.set('page', targetPage);
    if (nextSearchTerm.trim()) params.set('problemName', nextSearchTerm.trim());
    if (finalAsc.length > 0) params.set('asc', finalAsc.join(','));
    if (finalDesc.length > 0) params.set('desc', finalDesc.join(','));
    if (finalTags.length > 0) params.set('tags', finalTags.join(','));
    return `/problems?${params.toString()}`;
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ['problemList', page, problemName, tagsRaw, ascRaw, descRaw],
    queryFn: () => getProblemList(parseInt(page, 10), problemName, tagsRaw, ascRaw, descRaw),
    staleTime: 300000,
  });

  useEffect(() => {
    if (data && data.page && Array.isArray(data.content)) {
      setTotalPage(data.page.totalPages);
      setProblemData(data.content);
    }
  }, [data]);

  useEffect(() => {
    const nextState: FilterBtnState = { ...INITIAL_BTN_STATE };
    const asc = searchParams.get('asc')?.split(',').filter(Boolean) ?? [];
    const desc = searchParams.get('desc')?.split(',').filter(Boolean) ?? [];

    asc.forEach((each) => {
      const prefix = SORT_MAPPER[each];
      if (prefix) {
        const key = `${prefix}U` as keyof FilterBtnState;
        nextState[key] = true;
      }
    });

    desc.forEach((each) => {
      const prefix = SORT_MAPPER[each];
      if (prefix) {
        const key = `${prefix}D` as keyof FilterBtnState;
        nextState[key] = true;
      }
    });

    setButtonState(nextState);
    setSearchTerm(problemName ?? '');
    setFilter({
      tags: tagsRaw ? tagsRaw.split(',').filter(Boolean) : [],
      ascSortFields: asc,
      descSortFields: desc,
      searchTerm: problemName,
    });
  }, [searchParams, problemName, tagsRaw]);

  const handleBtnClk = (
    buttonName: 'problemNumber' | 'difficulty' | 'problemName',
    strategy: 'asc' | 'desc',
    nextState: boolean
  ) => {
    const stateKey = (SORT_MAPPER[buttonName] +
      (strategy === 'asc' ? 'U' : 'D')) as keyof FilterBtnState;
    setButtonState((prev) => ({ ...prev, [stateKey]: nextState }));

    if (nextState) {
      if (strategy === 'asc') {
        const temp = [...ascList.filter((item) => item !== buttonName), buttonName];
        setFilter((prev) => ({ ...prev, ascSortFields: temp }));
        navigate(buildSearchUrl('1', temp, filter.descSortFields));
      } else {
        const temp = [...descList.filter((item) => item !== buttonName), buttonName];
        setFilter((prev) => ({ ...prev, descSortFields: temp }));
        navigate(buildSearchUrl('1', filter.ascSortFields, temp));
      }
    } else if (strategy === 'asc') {
      const temp = ascList.filter((each) => each !== buttonName);
      setFilter((prev) => ({ ...prev, ascSortFields: temp }));
      navigate(buildSearchUrl('1', temp, filter.descSortFields));
    } else {
      const temp = descList.filter((each) => each !== buttonName);
      setFilter((prev) => ({ ...prev, descSortFields: temp }));
      navigate(buildSearchUrl('1', filter.ascSortFields, temp));
    }
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate(buildSearchUrl('1'));
  };

  const handleTagClick = (tag: string) => {
    if (filter.tags.includes(tag)) return;
    const nextTags = [...filter.tags, tag];
    navigate(buildSearchUrl('1', ascList, descList, nextTags));
  };

  const handleRemoveTag = (tag: string) => {
    const nextTags = filter.tags.filter((t) => t !== tag);
    navigate(buildSearchUrl('1', ascList, descList, nextTags));
  };

  const hasActiveFilters =
    Boolean(problemName) || filter.tags.length > 0 || ascList.length > 0 || descList.length > 0;

  return (
    <Layout>
      <PageContainer>
        <PageHeader>
          <div>
            <PageTitle>문제 목록</PageTitle>
            <PageSubtitle>AI가 생성한 알고리즘 문제를 탐색하고 풀이해보세요.</PageSubtitle>
          </div>
        </PageHeader>

        <ToolbarCard aria-label="문제 검색 및 정렬">
          <SearchForm onSubmit={handleSearchSubmit}>
            <label htmlFor="problem-search-input" className="sr-only">
              문제 이름 검색
            </label>
            <SearchInputWrap>
              <SearchIconWrap aria-hidden="true">
                <Search size={16} />
              </SearchIconWrap>
              <SearchInput
                id="problem-search-input"
                type="search"
                placeholder="문제 이름으로 검색..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <ClearInputButton
                  type="button"
                  aria-label="검색어 지우기"
                  onClick={() => {
                    setSearchTerm('');
                    if (problemName) {
                      navigate(buildSearchUrl('1', ascList, descList, filter.tags, ''));
                    }
                  }}
                >
                  <X size={14} aria-hidden="true" />
                </ClearInputButton>
              )}
            </SearchInputWrap>
            <SearchButton type="submit">검색</SearchButton>
          </SearchForm>

          <ControlsRow>
            <SortGroup role="group" aria-label="정렬 기준">
              <SortLabel>정렬</SortLabel>
              <SortButton
                type="button"
                $active={buttonState.PNumU}
                aria-pressed={buttonState.PNumU}
                onClick={() => handleBtnClk('problemNumber', 'asc', !buttonState.PNumU)}
              >
                번호 <ArrowUp size={13} aria-hidden="true" />
              </SortButton>
              <SortButton
                type="button"
                $active={buttonState.PNumD}
                aria-pressed={buttonState.PNumD}
                onClick={() => handleBtnClk('problemNumber', 'desc', !buttonState.PNumD)}
              >
                번호 <ArrowDown size={13} aria-hidden="true" />
              </SortButton>
              <SortButton
                type="button"
                $active={buttonState.DU}
                aria-pressed={buttonState.DU}
                onClick={() => handleBtnClk('difficulty', 'asc', !buttonState.DU)}
              >
                난이도 <ArrowUp size={13} aria-hidden="true" />
              </SortButton>
              <SortButton
                type="button"
                $active={buttonState.DD}
                aria-pressed={buttonState.DD}
                onClick={() => handleBtnClk('difficulty', 'desc', !buttonState.DD)}
              >
                난이도 <ArrowDown size={13} aria-hidden="true" />
              </SortButton>
              <SortButton
                type="button"
                $active={buttonState.PNameU}
                aria-pressed={buttonState.PNameU}
                onClick={() => handleBtnClk('problemName', 'asc', !buttonState.PNameU)}
              >
                문제명 <ArrowUp size={13} aria-hidden="true" />
              </SortButton>
              <SortButton
                type="button"
                $active={buttonState.PNameD}
                aria-pressed={buttonState.PNameD}
                onClick={() => handleBtnClk('problemName', 'desc', !buttonState.PNameD)}
              >
                문제명 <ArrowDown size={13} aria-hidden="true" />
              </SortButton>
            </SortGroup>

            {hasActiveFilters && (
              <ResetButton type="button" onClick={() => navigate('/problems?page=1')}>
                <RotateCcw size={13} aria-hidden="true" />
                필터 초기화
              </ResetButton>
            )}
          </ControlsRow>

          {filter.tags.length > 0 && (
            <ActiveTagsRow aria-label="선택된 태그 필터">
              <SortLabel>태그</SortLabel>
              {filter.tags.map((tag) => (
                <ActiveTagChip
                  key={tag}
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  aria-label={`${tag} 태그 필터 제거`}
                >
                  <Tag size={12} aria-hidden="true" />
                  <span>{tag}</span>
                  <X size={12} aria-hidden="true" />
                </ActiveTagChip>
              ))}
            </ActiveTagsRow>
          )}
        </ToolbarCard>

        <TableCard>
          {isLoading ? (
            <LoadingState message="문제 목록을 불러오는 중..." />
          ) : error ? (
            <ErrorState message={`문제 목록을 불러오지 못했습니다: ${error.message}`} />
          ) : problemData.length === 0 ? (
            <EmptyState
              title="조건에 맞는 문제가 없습니다."
              description="검색어나 태그 필터를 변경해보세요."
            />
          ) : (
            <>
              <DesktopTableWrap>
                <StyledTable>
                  <caption className="sr-only">알고리즘 문제 목록</caption>
                  <TableHead>
                    <tr>
                      <th scope="col">번호</th>
                      <th scope="col">제목</th>
                      <th scope="col">태그</th>
                      <th scope="col">난이도</th>
                      <th scope="col">상태</th>
                    </tr>
                  </TableHead>
                  <TableBody>
                    {problemData.map((each) => {
                      const tags = Array.isArray(each.tags) ? each.tags.filter(Boolean) : [];
                      const visibleTags = tags.slice(0, 3);
                      const hiddenCount = tags.length - visibleTags.length;

                      return (
                        <tr key={each.problemNumber}>
                          <td>#{each.problemNumber}</td>
                          <td>
                            <ProblemTitleLink to={`/problems/${each.problemNumber}`}>
                              {each.title}
                            </ProblemTitleLink>
                          </td>
                          <td>
                            <TagList>
                              {visibleTags.map((tag) => (
                                <TagButton
                                  key={tag}
                                  type="button"
                                  onClick={() => handleTagClick(tag)}
                                  title={`${tag} 태그로 필터링`}
                                >
                                  {tag}
                                </TagButton>
                              ))}
                              {hiddenCount > 0 && <MoreTagText>+{hiddenCount}</MoreTagText>}
                            </TagList>
                          </td>
                          <td>
                            <DifficultyBadge difficulty={each.difficulty} />
                          </td>
                          <td>
                            <StatusBadge
                              status={each.status}
                              labelOverride={each.status === 'PENDING' ? '검수 중' : '검수 완료'}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </TableBody>
                </StyledTable>
              </DesktopTableWrap>

              <MobileCardList aria-label="모바일 문제 목록">
                {problemData.map((each) => {
                  const tags = Array.isArray(each.tags) ? each.tags.filter(Boolean) : [];
                  return (
                    <MobileProblemCard key={each.problemNumber}>
                      <MobileTopRow>
                        <ProblemNumberMono>#{each.problemNumber}</ProblemNumberMono>
                        <MobileBadgeGroup>
                          <DifficultyBadge difficulty={each.difficulty} />
                          <StatusBadge
                            status={each.status}
                            labelOverride={each.status === 'PENDING' ? '검수 중' : '검수 완료'}
                          />
                        </MobileBadgeGroup>
                      </MobileTopRow>
                      <ProblemTitleLink to={`/problems/${each.problemNumber}`}>
                        {each.title}
                      </ProblemTitleLink>
                      {tags.length > 0 && (
                        <TagList>
                          {tags.slice(0, 3).map((tag) => (
                            <TagButton
                              key={tag}
                              type="button"
                              onClick={() => handleTagClick(tag)}
                            >
                              {tag}
                            </TagButton>
                          ))}
                        </TagList>
                      )}
                    </MobileProblemCard>
                  );
                })}
              </MobileCardList>
            </>
          )}
        </TableCard>

        <PaginationComponent
          totalPage={totalPage}
          nowPageNumber={parseInt(page, 10)}
          handlePageFunc={(targetPage: number) => {
            navigate(buildSearchUrl(targetPage.toString()));
          }}
        />
      </PageContainer>
    </Layout>
  );
};

export default ProblemListScreen;