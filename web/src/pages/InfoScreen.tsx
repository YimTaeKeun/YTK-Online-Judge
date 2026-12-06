import styled from 'styled-components';
import { Code2, ExternalLink, Mail } from 'lucide-react';
import Layout from '../components/Layout';

const PageContainer = styled.div`
  flex: 1;
  max-width: 760px;
  width: 100%;
  margin: 0 auto;
  padding: 48px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 640px) {
    padding: 28px 14px;
  }
`;

const InfoCard = styled.section`
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 14px;
  padding: 36px 32px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (max-width: 640px) {
    padding: 24px 18px;
  }
`;

const HeaderBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  padding: 4px 10px;
  border-radius: 9999px;
  background-color: var(--accent-soft);
  color: var(--accent-text);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
`;

const Description = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-secondary);
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid var(--border-default);
  margin: 0;
`;

const MetaList = styled.dl`
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

const MetaTerm = styled.dt`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 96px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-muted);
`;

const MetaValue = styled.dd`
  margin: 0;
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
`;

const ExternalAnchor = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--accent-text);
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

const Copyright = styled.p`
  margin: 0;
  font-size: 13px;
  color: var(--text-muted);
`;

const GitHubIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

const InfoScreen = () => {
  return (
    <Layout fullHeight>
      <PageContainer>
        <InfoCard aria-labelledby="info-title">
          <HeaderBlock>
            <Badge>
              <Code2 size={14} aria-hidden="true" />
              About ytkoj
            </Badge>
            <Title id="info-title">YTK Online Judge 소개</Title>
            <Description>
              AI가 생성한 알고리즘 문제들을 풀어보는 코딩 온라인 저지 사이트, YTK Online
              Judge입니다.
            </Description>
          </HeaderBlock>

          <Divider />

          <MetaList>
            <MetaRow>
              <MetaTerm>
                <GitHubIcon />
                GitHub
              </MetaTerm>
              <MetaValue>
                <ExternalAnchor
                  href="https://github.com/YimTaeKeun"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://github.com/YimTaeKeun
                  <ExternalLink size={13} aria-hidden="true" />
                </ExternalAnchor>
              </MetaValue>
            </MetaRow>

            <MetaRow>
              <MetaTerm>
                <Mail size={16} aria-hidden="true" />
                이메일
              </MetaTerm>
              <MetaValue>
                <ExternalAnchor href="mailto:ytk030305@naver.com">
                  ytk030305@naver.com
                </ExternalAnchor>
              </MetaValue>
            </MetaRow>
          </MetaList>

          <Divider />

          <Copyright>© 2026 임태근. All rights reserved.</Copyright>
        </InfoCard>
      </PageContainer>
    </Layout>
  );
};

export default InfoScreen;