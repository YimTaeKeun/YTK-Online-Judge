import type { ReactNode } from 'react';
import styled from 'styled-components';
import Header from './Header';

const PageShell = styled.div`
  min-height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-canvas);
  color: var(--text-primary);
`;

const SkipLink = styled.a`
  position: absolute;
  left: -9999px;
  top: 0;
  z-index: 200;
  padding: 10px 16px;
  background-color: var(--accent);
  color: var(--accent-fg);
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
  border-radius: 0 0 8px 0;

  &:focus {
    left: 12px;
    top: 12px;
    border-radius: 8px;
  }
`;

const MainContent = styled.main<{ $fullHeight?: boolean }>`
  flex: 1;
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  ${({ $fullHeight }) => ($fullHeight ? 'min-height: calc(100vh - 56px);' : '')}
`;

interface LayoutProps {
  children: ReactNode;
  fullHeight?: boolean;
}

const Layout = ({ children, fullHeight = false }: LayoutProps) => {
  return (
    <PageShell>
      <SkipLink href="#main-content">본문으로 바로가기</SkipLink>
      <Header />
      <MainContent id="main-content" $fullHeight={fullHeight}>
        {children}
      </MainContent>
    </PageShell>
  );
};

export default Layout;