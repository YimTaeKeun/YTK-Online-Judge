import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import Editor from '@monaco-editor/react';
import {
  ArrowLeft,
  Check,
  Clock,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  Lightbulb,
  Send,
} from 'lucide-react';
import Layout from '../Layout';
import DifficultyBadge from '../common/DifficultyBadge';
import StatusBadge from '../common/StatusBadge';
import MarkdownRenderer from '../common/MarkdownRenderer';
import { ErrorState, LoadingState } from '../common/StateFeedback';
import { submitSolution } from '../../apis/Apis';
import { useUser } from '../../contexts/UserContext';
import { useTheme } from '../../hooks/useTheme';
import { useToast } from '../../hooks/useToast';

export interface ProblemLimits {
  time: string;
  memory: string;
  etcLimit?: string | null;
}

export interface ProblemExampleData {
  inputEx: string;
  outputEx: string;
}

export interface ProblemDetailData {
  title: string;
  difficulty: number;
  tags: string[];
  content: string;
  inputDescription: string;
  outputDescription: string;
  exampleData: ProblemExampleData[];
  limits: ProblemLimits;
  status: string;
}

interface ProblemWorkspaceProps {
  problemId: string | undefined;
  problemData: ProblemDetailData | null;
  isLoading: boolean;
  errorMessage?: string | null;
  defaultMobileTab?: 'description' | 'editor';
  mode: 'detail' | 'submit';
}

const LANGUAGES = [
  { value: 'java', label: 'Java' },
  { value: 'python', label: 'Python' },
] as const;

const WorkspaceWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1600px;
  margin: 0 auto;
  padding: 16px 20px 24px;
  gap: 12px;

  @media (min-width: 901px) {
    height: calc(100vh - 56px);
    overflow: hidden;
  }

  @media (max-width: 640px) {
    padding: 12px 12px 24px;
  }
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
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

const ModeLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--accent-text);
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 8px;
  background-color: var(--accent-soft);

  &:hover {
    opacity: 0.9;
  }
`;

const MobileTabBar = styled.div`
  display: none;

  @media (max-width: 900px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    padding: 4px;
    border-radius: 10px;
    background-color: var(--bg-subtle);
    border: 1px solid var(--border-default);
  }
`;

const MobileTabButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 38px;
  border-radius: 8px;
  border: none;
  background-color: ${({ $active }) => ($active ? 'var(--bg-surface)' : 'transparent')};
  color: ${({ $active }) => ($active ? 'var(--text-primary)' : 'var(--text-secondary)')};
  font-size: 13px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  box-shadow: ${({ $active }) => ($active ? 'var(--shadow-sm)' : 'none')};
  cursor: pointer;
`;

const SplitGrid = styled.div`
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 16px;

  @media (max-width: 900px) {
    display: block;
  }
`;

const PanelCard = styled.section<{ $hiddenOnMobile?: boolean }>`
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;

  @media (max-width: 900px) {
    display: ${({ $hiddenOnMobile }) => ($hiddenOnMobile ? 'none' : 'flex')};
  }
`;

const ProblemScrollArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 24px;

  @media (max-width: 640px) {
    padding: 18px 16px;
  }
`;

const ProblemNumberRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
`;

const NumberBadge = styled.span`
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 6px;
  background-color: var(--bg-subtle);
  color: var(--text-secondary);
  border: 1px solid var(--border-default);
`;

const ProblemTitle = styled.h1`
  margin: 0 0 14px;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.35;
  color: var(--text-primary);
  letter-spacing: -0.02em;
`;

const MetaChipRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding-bottom: 18px;
  margin-bottom: 18px;
  border-bottom: 1px solid var(--border-default);
`;

const MetaChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 6px;
  background-color: var(--bg-subtle);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 600;
  font-family: var(--font-mono);
`;

const SectionBlock = styled.section`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const SectionHeading = styled.h2`
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: '';
    width: 3px;
    height: 14px;
    border-radius: 2px;
    background-color: var(--accent);
  }
`;

const ExampleGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 14px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const ExampleBox = styled.div`
  border: 1px solid var(--border-default);
  border-radius: 8px;
  overflow: hidden;
  background-color: var(--bg-canvas);
`;

const ExampleHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 10px;
  background-color: var(--bg-subtle);
  border-bottom: 1px solid var(--border-default);
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
`;

const CopyButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--text-secondary);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background-color: var(--bg-hover);
    color: var(--text-primary);
  }
`;

const ExamplePre = styled.pre`
  margin: 0;
  padding: 10px 12px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.55;
  color: var(--text-primary);
  white-space: pre-wrap;
  word-break: break-word;
  overflow-x: auto;
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const TagLink = styled(Link)`
  padding: 4px 10px;
  border-radius: 9999px;
  border: 1px solid var(--border-default);
  background-color: var(--bg-subtle);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;

  &:hover {
    border-color: var(--accent);
    color: var(--accent-text);
    background-color: var(--accent-soft);
  }
`;

const EditorHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-default);
  background-color: var(--bg-subtle);
  flex-wrap: wrap;
`;

const LangField = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const LangLabel = styled.label`
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
`;

const LangSelect = styled.select`
  height: 34px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background-color: var(--bg-surface);
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: var(--accent);
  }
`;

const TipBanner = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 14px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--text-secondary);
  background-color: var(--bg-canvas);
  border-bottom: 1px solid var(--border-default);

  svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: var(--accent-text);
  }
`;

const EditorArea = styled.div`
  flex: 1;
  min-height: 380px;
  position: relative;

  @media (max-width: 900px) {
    height: 440px;
    flex: none;
  }
`;

const EditorFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-top: 1px solid var(--border-default);
  background-color: var(--bg-surface);
`;

const FooterHint = styled.span`
  font-size: 12px;
  color: var(--text-muted);
`;

const SubmitButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 8px;
  background-color: var(--accent);
  color: var(--accent-fg);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover:not(:disabled) {
    background-color: var(--accent-hover);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ProblemWorkspace = ({
  problemId,
  problemData,
  isLoading,
  errorMessage,
  defaultMobileTab = 'description',
  mode,
}: ProblemWorkspaceProps) => {
  const navigate = useNavigate();
  const { isLoggedIn } = useUser();
  const { monacoTheme } = useTheme();
  const { showToast } = useToast();

  const [mobileTab, setMobileTab] = useState<'description' | 'editor'>(defaultMobileTab);
  const [userCode, setUserCode] = useState('');
  const [lang, setLang] = useState('java');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopyExample = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    } catch {
      showToast('클립보드 복사에 실패했습니다.', 'error');
    }
  };

  const handleSubmitCode = async () => {
    if (!isLoggedIn) {
      showToast('로그인이 필요합니다.', 'error');
      navigate('/login');
      return;
    }

    if (!userCode.trim()) {
      showToast('코드를 입력해주세요.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitSolution(Number(problemId), userCode, lang);
      showToast('코드가 제출되었습니다.', 'success');
      navigate('/submissions');
    } catch {
      showToast('제출 중 오류가 발생했습니다.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const tags = Array.isArray(problemData?.tags) ? problemData.tags.filter(Boolean) : [];
  const examples = Array.isArray(problemData?.exampleData) ? problemData.exampleData : [];

  return (
    <Layout fullHeight>
      <WorkspaceWrapper>
        <TopBar>
          <BackLink to="/problems">
            <ArrowLeft size={14} aria-hidden="true" />
            문제 목록
          </BackLink>

          {mode === 'detail' ? (
            <ModeLink to={`/problems/submit/${problemId}`}>
              제출 전용 URL로 열기
              <ExternalLink size={13} aria-hidden="true" />
            </ModeLink>
          ) : (
            <ModeLink to={`/problems/${problemId}`}>
              문제 상세 URL로 열기
              <ExternalLink size={13} aria-hidden="true" />
            </ModeLink>
          )}
        </TopBar>

        {isLoading ? (
          <PanelCard>
            <LoadingState message="문제 정보를 불러오는 중..." />
          </PanelCard>
        ) : errorMessage ? (
          <PanelCard>
            <ErrorState message={errorMessage} />
          </PanelCard>
        ) : !problemData ? (
          <PanelCard>
            <ErrorState message="문제 정보를 찾을 수 없습니다." />
          </PanelCard>
        ) : (
          <>
            <MobileTabBar role="tablist" aria-label="문제 화면 전환">
              <MobileTabButton
                type="button"
                role="tab"
                aria-selected={mobileTab === 'description'}
                $active={mobileTab === 'description'}
                onClick={() => setMobileTab('description')}
              >
                <FileText size={15} aria-hidden="true" />
                문제 설명
              </MobileTabButton>
              <MobileTabButton
                type="button"
                role="tab"
                aria-selected={mobileTab === 'editor'}
                $active={mobileTab === 'editor'}
                onClick={() => setMobileTab('editor')}
              >
                <Code2 size={15} aria-hidden="true" />
                코드 제출
              </MobileTabButton>
            </MobileTabBar>

            <SplitGrid>
              <PanelCard
                aria-label="문제 설명"
                $hiddenOnMobile={mobileTab !== 'description'}
              >
                <ProblemScrollArea>
                  <ProblemNumberRow>
                    <NumberBadge>#{problemId}</NumberBadge>
                    <DifficultyBadge difficulty={problemData.difficulty} />
                    <StatusBadge
                      status={problemData.status}
                      labelOverride={
                        problemData.status === 'PENDING' ? '검수 중' : '검수 완료'
                      }
                    />
                  </ProblemNumberRow>

                  <ProblemTitle>{problemData.title}</ProblemTitle>

                  <MetaChipRow>
                    <MetaChip>
                      <Clock size={13} aria-hidden="true" />
                      {problemData.limits?.time || '-'}초
                    </MetaChip>
                    <MetaChip>
                      <Cpu size={13} aria-hidden="true" />
                      {problemData.limits?.memory || '-'} MB
                    </MetaChip>
                  </MetaChipRow>

                  <SectionBlock>
                    <SectionHeading>문제</SectionHeading>
                    <MarkdownRenderer content={problemData.content || ''} />
                  </SectionBlock>

                  {problemData.limits?.etcLimit && problemData.limits.etcLimit.trim() !== '' && (
                    <SectionBlock>
                      <SectionHeading>기타 제한</SectionHeading>
                      <MarkdownRenderer content={problemData.limits.etcLimit} />
                    </SectionBlock>
                  )}

                  <SectionBlock>
                    <SectionHeading>입력</SectionHeading>
                    <MarkdownRenderer content={problemData.inputDescription || ''} />
                  </SectionBlock>

                  <SectionBlock>
                    <SectionHeading>출력</SectionHeading>
                    <MarkdownRenderer content={problemData.outputDescription || ''} />
                  </SectionBlock>

                  {examples.length > 0 && (
                    <SectionBlock>
                      <SectionHeading>입출력 예제</SectionHeading>
                      {examples.map((ex, index) => {
                        const inKey = `in-${index}`;
                        const outKey = `out-${index}`;
                        return (
                          <ExampleGrid key={index}>
                            <ExampleBox>
                              <ExampleHeader>
                                <span>예제 입력 {index + 1}</span>
                                <CopyButton
                                  type="button"
                                  onClick={() => handleCopyExample(inKey, ex.inputEx)}
                                  aria-label={`예제 입력 ${index + 1} 복사`}
                                >
                                  {copiedKey === inKey ? (
                                    <>
                                      <Check size={12} aria-hidden="true" /> 복사됨
                                    </>
                                  ) : (
                                    <>
                                      <Copy size={12} aria-hidden="true" /> 복사
                                    </>
                                  )}
                                </CopyButton>
                              </ExampleHeader>
                              <ExamplePre>{ex.inputEx}</ExamplePre>
                            </ExampleBox>

                            <ExampleBox>
                              <ExampleHeader>
                                <span>예제 출력 {index + 1}</span>
                                <CopyButton
                                  type="button"
                                  onClick={() => handleCopyExample(outKey, ex.outputEx)}
                                  aria-label={`예제 출력 ${index + 1} 복사`}
                                >
                                  {copiedKey === outKey ? (
                                    <>
                                      <Check size={12} aria-hidden="true" /> 복사됨
                                    </>
                                  ) : (
                                    <>
                                      <Copy size={12} aria-hidden="true" /> 복사
                                    </>
                                  )}
                                </CopyButton>
                              </ExampleHeader>
                              <ExamplePre>{ex.outputEx}</ExamplePre>
                            </ExampleBox>
                          </ExampleGrid>
                        );
                      })}
                    </SectionBlock>
                  )}

                  {tags.length > 0 && (
                    <SectionBlock>
                      <SectionHeading>문제 분류</SectionHeading>
                      <TagList>
                        {tags.map((tag) => (
                          <TagLink
                            key={tag}
                            to={`/problems?tags=${encodeURIComponent(tag)}`}
                          >
                            {tag}
                          </TagLink>
                        ))}
                      </TagList>
                    </SectionBlock>
                  )}
                </ProblemScrollArea>
              </PanelCard>

              <PanelCard
                aria-label="코드 에디터 및 제출"
                $hiddenOnMobile={mobileTab !== 'editor'}
              >
                <EditorHeader>
                  <LangField>
                    <LangLabel htmlFor="code-lang-select">언어 선택</LangLabel>
                    <LangSelect
                      id="code-lang-select"
                      value={lang}
                      onChange={(e) => setLang(e.target.value)}
                    >
                      {LANGUAGES.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </LangSelect>
                  </LangField>
                </EditorHeader>

                <TipBanner>
                  <Lightbulb size={15} aria-hidden="true" />
                  <span>
                    선택한 언어로 문제에 대한 풀이 코드를 작성 후 제출해주세요. IDE에서 작성 후
                    아래 제출란에 복사 붙여넣기 하는 것을 권장드립니다.
                  </span>
                </TipBanner>

                <EditorArea>
                  <Editor
                    height="100%"
                    language={lang}
                    theme={monacoTheme}
                    value={userCode}
                    onChange={(value) => setUserCode(value ?? '')}
                    options={{
                      minimap: { enabled: false },
                      fontSize: 14,
                      fontFamily: "'JetBrains Mono', monospace",
                      wordWrap: 'on',
                      scrollBeyondLastLine: false,
                      padding: { top: 14, bottom: 14 },
                    }}
                  />
                </EditorArea>

                <EditorFooter>
                  <FooterHint>
                    {isLoggedIn ? '제출 후 채점 현황 페이지로 이동합니다.' : '제출하려면 로그인이 필요합니다.'}
                  </FooterHint>
                  <SubmitButton
                    type="button"
                    onClick={handleSubmitCode}
                    disabled={isSubmitting}
                  >
                    <Send size={15} aria-hidden="true" />
                    {isSubmitting ? '제출중...' : '제출하기'}
                  </SubmitButton>
                </EditorFooter>
              </PanelCard>
            </SplitGrid>
          </>
        )}
      </WorkspaceWrapper>
    </Layout>
  );
};

export default ProblemWorkspace;