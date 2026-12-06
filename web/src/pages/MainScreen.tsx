import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { ArrowRight, CheckCircle2, Code2, Sparkles, Terminal } from 'lucide-react';
import Layout from '../components/Layout';

const PageContainer = styled.div`
  flex: 1;
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  padding: 56px 20px 64px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 48px;

  @media (max-width: 640px) {
    padding: 32px 14px 48px;
    gap: 32px;
  }
`;

const HeroSection = styled.section`
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 16px;
  padding: 48px 40px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 20px;

  @media (max-width: 640px) {
    padding: 32px 20px;
  }
`;

const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 9999px;
  background-color: var(--accent-soft);
  color: var(--accent-text);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
`;

const SloganRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-secondary);
`;

const SloganDot = styled.span`
  color: var(--accent-text);
  font-weight: 700;
`;

const HeroTitle = styled.h1`
  margin: 0;
  font-family: var(--font-mono);
  font-size: clamp(2rem, 5vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  line-height: 1.15;
`;

const HeroDescription = styled.p`
  margin: 0;
  max-width: 560px;
  font-size: 16px;
  line-height: 1.65;
  color: var(--text-secondary);
`;

const CtaGroup = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 8px;
  width: 100%;
`;

const PrimaryCta = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 46px;
  padding: 0 24px;
  border-radius: 10px;
  background-color: var(--accent);
  color: var(--accent-fg);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: var(--accent-hover);
  }

  @media (max-width: 480px) {
    width: 100%;
  }
`;

const SecondaryCta = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 46px;
  padding: 0 22px;
  border-radius: 10px;
  border: 1px solid var(--border-strong);
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: var(--bg-hover);
  }

  @media (max-width: 480px) {
    width: 100%;
  }
`;

const FeatureGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureCard = styled.article`
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  padding: 22px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const FeatureIcon = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 9px;
  background-color: var(--accent-soft);
  color: var(--accent-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const FeatureTitle = styled.h2`
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
`;

const FeatureText = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-secondary);
`;

const MainScreen = () => {
  return (
    <Layout fullHeight>
      <PageContainer>
        <HeroSection aria-labelledby="hero-title">
          <Eyebrow>
            <Sparkles size={13} aria-hidden="true" />
            AI-Generated Algorithm Judge
          </Eyebrow>

          <SloganRow>
            <span>끝없는 문제</span>
            <SloganDot aria-hidden="true">·</SloganDot>
            <span>끝없는 도전</span>
            <SloganDot aria-hidden="true">·</SloganDot>
            <span>끝없는 성장</span>
          </SloganRow>

          <HeroTitle id="hero-title">YTK Online Judge</HeroTitle>

          <HeroDescription>
            AI가 생성한 다양한 난이도의 알고리즘 문제를 풀고, 실시간 채점 결과와 제출
            기록을 한눈에 확인하세요.
          </HeroDescription>

          <CtaGroup>
            <PrimaryCta to="/problems">
              문제 풀러 가기
              <ArrowRight size={16} aria-hidden="true" />
            </PrimaryCta>
            <SecondaryCta to="/submissions">채점 현황 보기</SecondaryCta>
          </CtaGroup>
        </HeroSection>

        <FeatureGrid aria-label="주요 특징">
          <FeatureCard>
            <FeatureIcon aria-hidden="true">
              <Terminal size={19} />
            </FeatureIcon>
            <FeatureTitle>AI 기반 문제 아카이브</FeatureTitle>
            <FeatureText>
              난이도 구간과 알고리즘 태그별로 정리된 문제를 검색하고 단계적으로
              도전할 수 있습니다.
            </FeatureText>
          </FeatureCard>

          <FeatureCard>
            <FeatureIcon aria-hidden="true">
              <Code2 size={19} />
            </FeatureIcon>
            <FeatureTitle>Java · Python 에디터</FeatureTitle>
            <FeatureText>
              문제 설명을 보면서 바로 코드를 작성하고 제출할 수 있는 분할 화면
              워크스페이스를 제공합니다.
            </FeatureText>
          </FeatureCard>

          <FeatureCard>
            <FeatureIcon aria-hidden="true">
              <CheckCircle2 size={19} />
            </FeatureIcon>
            <FeatureTitle>실시간 채점 현황</FeatureTitle>
            <FeatureText>
              정답, 오답, 런타임 에러 등 채점 상태와 제출 코드를 언제든 다시
              확인할 수 있습니다.
            </FeatureText>
          </FeatureCard>
        </FeatureGrid>
      </PageContainer>
    </Layout>
  );
};

export default MainScreen;