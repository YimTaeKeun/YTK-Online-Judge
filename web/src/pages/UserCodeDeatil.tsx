import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { Editor } from '@monaco-editor/react';
import { AlertCircle, ArrowLeft, Check, Copy } from 'lucide-react';
import Layout from '../components/Layout';
import StatusBadge from '../components/common/StatusBadge';
import { ErrorState, LoadingState } from '../components/common/StateFeedback';
import { getSubmitDetail } from '../apis/Apis';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';

interface CodeInfo {
  userCode: string;
  createdAt: string | null;
  message: string | null;
  submissionId: string | null;
  problemId: number;
  status: string | null;
  userHandle: string | null;
  lang: string | null;
}

const PageContainer = styled.div`
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  padding: 24px 20px 48px;

  @media (max-width: 640px) {
    padding: 16px 14px 36px;
  }
`;

const TopNavRow = styled.div`
  margin-bottom: 14px;
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--border-default);
  background-color: var(--bg-surface);

  &:hover {
    color: var(--text-primary);
    background-color: var(--bg-hover);
  }
`;

const DetailCard = styled.section`
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 640px) {
    padding: 16px;
  }
`;

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-default);
`;

const Title = styled.h1`
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
`;

const MetaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const MetaItem = styled.div`
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-default);
  border-radius: 10px;
  padding: 12px 14px;
  min-width: 0;
`;

const MetaLabel = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 4px;
`;

const MetaValue = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const ProblemLink = styled(Link)`
  color: var(--accent-text);
  font-family: var(--font-mono);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

const MessageBox = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 14px 16px;
  border-radius: 10px;
  background-color: var(--status-re-bg);
  border: 1px solid var(--status-re-border);
  color: var(--status-re-fg);
  font-size: 14px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

const CodeSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const CodeHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const SectionTitle = styled.h2`
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
`;

const CopyButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid var(--border-default);
  background-color: var(--bg-canvas);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background-color: var(--bg-hover);
    color: var(--text-primary);
  }
`;

const EditorFrame = styled.div`
  border: 1px solid var(--border-default);
  border-radius: 10px;
  overflow: hidden;
`;

const UserCodeDetail = () => {
  const [searchParams] = useSearchParams();
  const [codeInfo, setCodeInfo] = useState<CodeInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const submitCode = searchParams.get('sid');
  const navigate = useNavigate();
  const { monacoTheme } = useTheme();
  const { showToast } = useToast();

  useEffect(() => {
    if (submitCode == null) {
      navigate('/');
      return;
    }

    let active = true;
    setIsLoading(true);
    setErrorMessage(null);

    getSubmitDetail(submitCode)
      .then((data) => {
        if (active) {
          setCodeInfo(data.data);
        }
      })
      .catch(() => {
        if (active) {
          setErrorMessage('제출 코드를 불러오는 중 오류가 발생했습니다.');
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [submitCode, navigate]);

  const handleCopyCode = async () => {
    if (!codeInfo?.userCode) return;
    try {
      await navigator.clipboard.writeText(codeInfo.userCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      showToast('코드 복사에 실패했습니다.', 'error');
    }
  };

  return (
    <Layout>
      <PageContainer>
        <TopNavRow>
          <BackLink to="/submissions">
            <ArrowLeft size={14} aria-hidden="true" />
            채점 현황으로 돌아가기
          </BackLink>
        </TopNavRow>

        <DetailCard>
          {isLoading ? (
            <LoadingState message="제출 코드를 불러오는 중..." />
          ) : errorMessage ? (
            <ErrorState message={errorMessage} />
          ) : (
            <>
              <HeaderRow>
                <Title>코드 정보</Title>
                <StatusBadge status={codeInfo?.status} />
              </HeaderRow>

              <MetaGrid>
                <MetaItem>
                  <MetaLabel>문제</MetaLabel>
                  <MetaValue>
                    {codeInfo?.problemId != null ? (
                      <ProblemLink to={`/problems/${codeInfo.problemId}`}>
                        #{codeInfo.problemId}
                      </ProblemLink>
                    ) : (
                      '-'
                    )}
                  </MetaValue>
                </MetaItem>

                <MetaItem>
                  <MetaLabel>제출일</MetaLabel>
                  <MetaValue title={codeInfo?.createdAt ?? undefined}>
                    {codeInfo?.createdAt ?? '-'}
                  </MetaValue>
                </MetaItem>

                <MetaItem>
                  <MetaLabel>작성자</MetaLabel>
                  <MetaValue title={codeInfo?.userHandle ?? undefined}>
                    {codeInfo?.userHandle ?? '-'}
                  </MetaValue>
                </MetaItem>

                <MetaItem>
                  <MetaLabel>제출 언어</MetaLabel>
                  <MetaValue>{codeInfo?.lang ?? '-'}</MetaValue>
                </MetaItem>
              </MetaGrid>

              {codeInfo?.message && (
                <MessageBox role="status">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>{codeInfo.message}</span>
                </MessageBox>
              )}

              <CodeSection>
                <CodeHeader>
                  <SectionTitle>제출 코드</SectionTitle>
                  <CopyButton type="button" onClick={handleCopyCode}>
                    {copied ? (
                      <>
                        <Check size={14} aria-hidden="true" /> 복사됨
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" /> 코드 복사
                      </>
                    )}
                  </CopyButton>
                </CodeHeader>
                <EditorFrame>
                  <Editor
                    height="500px"
                    language={(codeInfo?.lang ?? 'plaintext').toLowerCase()}
                    theme={monacoTheme}
                    value={codeInfo?.userCode ?? ''}
                    options={{
                      readOnly: true,
                      minimap: { enabled: false },
                      fontSize: 14,
                      fontFamily: "'JetBrains Mono', monospace",
                      wordWrap: 'on',
                      scrollBeyondLastLine: false,
                      padding: { top: 14, bottom: 14 },
                    }}
                  />
                </EditorFrame>
              </CodeSection>
            </>
          )}
        </DetailCard>
      </PageContainer>
    </Layout>
  );
};

export default UserCodeDetail;