import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { Code2, RotateCcw, Search, X } from 'lucide-react';
import Layout from '../components/Layout';
import PaginationComponent from '../components/PaginationComponent';
import StatusBadge from '../components/common/StatusBadge';
import { EmptyState, ErrorState, LoadingState } from '../components/common/StateFeedback';
import { getSubmissionList } from '../apis/Apis';
import { useUser } from '../contexts/UserContext';
import { useToast } from '../hooks/useToast';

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
  margin-bottom: 20px;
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

const FilterCard = styled.section`
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: var(--shadow-sm);
`;

const SearchForm = styled.form`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

const FieldLabel = styled.label`
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  white-space: nowrap;
`;

const InputWrap = styled.div`
  position: relative;
  flex: 1 1 240px;
  display: flex;
  align-items: center;
`;

const IconWrap = styled.span`
  position: absolute;
  left: 12px;
  display: inline-flex;
  color: var(--text-muted);
  pointer-events: none;
`;

const SearchInput = styled.input`
  width: 100%;
  height: 40px;
  padding: 0 34px 0 36px;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  font-size: 14px;

  &::placeholder {
    color: var(--text-muted);
  }

  &:focus {
    outline: none;
    border-color: var(--accent);
  }
`;

const ClearButton = styled.button`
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

const SubmitButton = styled.button`
  height: 40px;
  padding: 0 18px;
  border: none;
  border-radius: 8px;
  background-color: var(--accent);
  color: var(--accent-fg);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background-color: var(--accent-hover);
  }
`;

const ResetButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 40px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid var(--border-default);
  background-color: transparent;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background-color: var(--bg-hover);
    color: var(--text-primary);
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
`;

const SubmissionIdText = styled.span`
  display: inline-block;
  max-width: 110px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
  vertical-align: middle;
`;

const ProblemLink = styled(Link)`
  color: var(--accent-text);
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

const ProblemNumLink = styled(ProblemLink)`
  font-family: var(--font-mono);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
`;

const HandleText = styled.span`
  display: inline-block;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: middle;
  color: var(--text-primary);
  font-weight: 500;
`;

const LangDetailButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--border-default);
  background-color: var(--bg-subtle);
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    border-color: var(--accent);
    color: var(--accent-text);
    background-color: var(--accent-soft);
  }
`;

const TimeText = styled.span`
  font-size: 13px;
  color: var(--text-secondary);
  white-space: nowrap;
`;

const MobileCardList = styled.div`
  display: none;

  @media (max-width: 640px) {
    display: flex;
    flex-direction: column;
  }
`;

const MobileCard = styled.article`
  padding: 14px 16px;
  border-bottom: 1px solid var(--border-default);
  display: flex;
  flex-direction: column;
  gap: 8px;

  &:last-child {
    border-bottom: none;
  }
`;

const MobileRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`;

const MobileMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: var(--text-muted);
  flex-wrap: wrap;
`;

interface SubmissionDataInterface {
  submissionId: string;
  problemId: number;
  problemTitle: string;
  lang: string;
  userHandle: string;
  status: string;
  message: string;
  createdAt: string;
}

const CodeSubmitStatusScreen = () => {
  const [searchParams] = useSearchParams();
  const [submissionData, setSubmissionData] = useState<SubmissionDataInterface[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [totalPage, setTotalPage] = useState(1);
  const { isLoggedIn } = useUser();
  const { showToast } = useToast();

  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();

  const nowPage = searchParams.get('page') || '1';
  const handle = searchParams.get('handle');

  useEffect(() => {
    let active = true;
    setSearchText(handle ?? '');
    setIsLoading(true);
    setErrorMessage(null);

    getSubmissionList(Number(nowPage), handle)
      .then((data) => {
        if (!active) return;
        if (data && Array.isArray(data.content) && data.page) {
          setSubmissionData(data.content);
          setTotalPage(data.page.totalPages);
        } else {
          setSubmissionData([]);
        }
      })
      .catch(() => {
        if (active) {
          setErrorMessage('채점 현황을 불러오는 중 오류가 발생했습니다.');
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [nowPage, handle]);

  const buildSearchUrl = (page: string) => {
    const params = new URLSearchParams();
    if (handle && handle !== '') params.set('handle', handle);
    params.set('page', page);
    return `/submissions?${params.toString()}`;
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchText.trim() !== '') {
      navigate(`/submissions?handle=${encodeURIComponent(searchText.trim())}`);
    } else if (handle) {
      navigate('/submissions');
    }
  };

  const handleOpenCodeDetail = (submissionId: string) => {
    if (!isLoggedIn) {
      showToast('로그인 후 이용 가능합니다.', 'error');
      return;
    }
    navigate(`/submissions/detail?sid=${submissionId}`);
  };

  return (
    <Layout>
      <PageContainer>
        <PageHeader>
          <PageTitle>채점 현황</PageTitle>
          <PageSubtitle>실시간 제출 기록과 채점 결과를 확인할 수 있습니다.</PageSubtitle>
        </PageHeader>

        <FilterCard aria-label="제출자 검색">
          <SearchForm onSubmit={handleSearchSubmit}>
            <FieldLabel htmlFor="handle-search-input">사용자 검색</FieldLabel>
            <InputWrap>
              <IconWrap aria-hidden="true">
                <Search size={16} />
              </IconWrap>
              <SearchInput
                id="handle-search-input"
                type="search"
                placeholder="사용자 닉네임 입력..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              {searchText && (
                <ClearButton
                  type="button"
                  aria-label="검색어 지우기"
                  onClick={() => {
                    setSearchText('');
                    if (handle) navigate('/submissions');
                  }}
                >
                  <X size={14} aria-hidden="true" />
                </ClearButton>
              )}
            </InputWrap>
            <SubmitButton type="submit">검색</SubmitButton>
            {handle && (
              <ResetButton type="button" onClick={() => navigate('/submissions')}>
                <RotateCcw size={14} aria-hidden="true" />
                전체 보기
              </ResetButton>
            )}
          </SearchForm>
        </FilterCard>

        <TableCard>
          {isLoading ? (
            <LoadingState message="채점 현황을 불러오는 중..." />
          ) : errorMessage ? (
            <ErrorState message={errorMessage} />
          ) : submissionData == null || submissionData.length === 0 ? (
            <EmptyState
              title="채점 데이터가 없습니다."
              description={handle ? `'${handle}' 사용자의 제출 기록이 없습니다.` : undefined}
            />
          ) : (
            <>
              <DesktopTableWrap>
                <StyledTable>
                  <caption className="sr-only">코드 채점 현황 목록</caption>
                  <TableHead>
                    <tr>
                      <th scope="col">제출 번호</th>
                      <th scope="col">문제 번호</th>
                      <th scope="col">문제 제목</th>
                      <th scope="col">제출자</th>
                      <th scope="col">결과</th>
                      <th scope="col">언어</th>
                      <th scope="col">제출 시간</th>
                    </tr>
                  </TableHead>
                  <TableBody>
                    {submissionData.map((each) => (
                      <tr key={each.submissionId}>
                        <td>
                          <SubmissionIdText title={each.submissionId}>
                            {each.submissionId}
                          </SubmissionIdText>
                        </td>
                        <td>
                          <ProblemNumLink to={`/problems/${each.problemId}`}>
                            #{each.problemId}
                          </ProblemNumLink>
                        </td>
                        <td>
                          <ProblemLink to={`/problems/${each.problemId}`}>
                            {each.problemTitle}
                          </ProblemLink>
                        </td>
                        <td>
                          <HandleText title={each.userHandle}>{each.userHandle}</HandleText>
                        </td>
                        <td>
                          <StatusBadge status={each.status} />
                        </td>
                        <td>
                          <LangDetailButton
                            type="button"
                            onClick={() => handleOpenCodeDetail(each.submissionId)}
                            title="제출 코드 상세 보기"
                          >
                            <Code2 size={13} aria-hidden="true" />
                            {each.lang}
                          </LangDetailButton>
                        </td>
                        <td>
                          <TimeText>{each.createdAt}</TimeText>
                        </td>
                      </tr>
                    ))}
                  </TableBody>
                </StyledTable>
              </DesktopTableWrap>

              <MobileCardList aria-label="모바일 채점 현황 목록">
                {submissionData.map((each) => (
                  <MobileCard key={each.submissionId}>
                    <MobileRow>
                      <ProblemLink to={`/problems/${each.problemId}`}>
                        #{each.problemId} {each.problemTitle}
                      </ProblemLink>
                      <StatusBadge status={each.status} />
                    </MobileRow>
                    <MobileRow>
                      <HandleText title={each.userHandle}>{each.userHandle}</HandleText>
                      <LangDetailButton
                        type="button"
                        onClick={() => handleOpenCodeDetail(each.submissionId)}
                      >
                        <Code2 size={13} aria-hidden="true" />
                        {each.lang} 코드 보기
                      </LangDetailButton>
                    </MobileRow>
                    <MobileMeta>
                      <span>{each.createdAt}</span>
                      <SubmissionIdText title={each.submissionId}>
                        ID: {each.submissionId}
                      </SubmissionIdText>
                    </MobileMeta>
                  </MobileCard>
                ))}
              </MobileCardList>
            </>
          )}
        </TableCard>

        <PaginationComponent
          totalPage={totalPage}
          nowPageNumber={Number(nowPage)}
          handlePageFunc={(targetPage: number) => {
            navigate(buildSearchUrl(targetPage.toString()));
          }}
        />
      </PageContainer>
    </Layout>
  );
};

export default CodeSubmitStatusScreen;