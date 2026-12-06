import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { LogOut, Menu, Moon, Sun, User, X } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useTheme } from '../hooks/useTheme';

const HeaderBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  height: 56px;
  width: 100%;
  background-color: var(--bg-surface-elevated);
  border-bottom: 1px solid var(--border-default);
  backdrop-filter: blur(8px);
`;

const HeaderInner = styled.div`
  max-width: 1400px;
  height: 100%;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 640px) {
    padding: 0 14px;
  }
`;

const LeftGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 28px;
  min-width: 0;
`;

const LogoLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  padding: 4px 6px;
  border-radius: 6px;
  flex-shrink: 0;

  &:hover {
    color: var(--accent-text);
  }
`;

const LogoMark = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  background-color: var(--accent);
  color: var(--accent-fg);
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
`;

const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)<{ $active: boolean }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 56px;
  padding: 0 12px;
  font-size: 14px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  color: ${({ $active }) => ($active ? 'var(--text-primary)' : 'var(--text-secondary)')};
  text-decoration: none;
  transition: color 0.15s ease;

  &:hover {
    color: var(--text-primary);
  }

  &::after {
    content: '';
    position: absolute;
    left: 10px;
    right: 10px;
    bottom: 0;
    height: 2px;
    border-radius: 2px 2px 0 0;
    background-color: ${({ $active }) => ($active ? 'var(--accent)' : 'transparent')};
  }
`;

const RightGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const IconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--border-default);
  background-color: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;

  &:hover {
    background-color: var(--bg-hover);
    color: var(--text-primary);
    border-color: var(--border-strong);
  }
`;

const DesktopAuth = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const UserBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 8px;
  background-color: var(--bg-subtle);
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 600;
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const LoginLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 14px;
  border-radius: 8px;
  background-color: var(--accent);
  color: var(--accent-fg);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: var(--accent-hover);
  }
`;

const LogoutButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid var(--border-default);
  background-color: transparent;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover {
    background-color: var(--bg-hover);
    color: var(--text-primary);
  }
`;

const MobileMenuButton = styled(IconButton)`
  display: none;

  @media (max-width: 768px) {
    display: inline-flex;
  }
`;

const MobileDrawer = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px 16px 16px;
    background-color: var(--bg-surface-elevated);
    border-bottom: 1px solid var(--border-default);
    box-shadow: var(--shadow-md);
  }
`;

const MobileNavLink = styled(Link)<{ $active: boolean }>`
  display: flex;
  align-items: center;
  padding: 10px 12px;
  border-radius: 8px;
  text-decoration: none;
  font-size: 15px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  color: ${({ $active }) => ($active ? 'var(--accent-text)' : 'var(--text-primary)')};
  background-color: ${({ $active }) => ($active ? 'var(--accent-soft)' : 'transparent')};

  &:hover {
    background-color: var(--bg-hover);
  }
`;

const MobileDivider = styled.div`
  height: 1px;
  background-color: var(--border-default);
  margin: 4px 0;
`;

const MobileAuthRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 4px;
`;

const NAV_ITEMS = [
  { to: '/info', label: '소개' },
  { to: '/problems', label: '문제' },
  { to: '/submissions', label: '채점 현황' },
] as const;

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { userName, isLoggedIn, hasHandle, logout } = useUser();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isLoggedIn && !hasHandle) navigate('/set-handle');
  }, [isLoggedIn, hasHandle, navigate]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const isRouteActive = (path: string) => {
    if (path === '/problems') {
      return location.pathname.startsWith('/problems');
    }
    if (path === '/submissions') {
      return location.pathname.startsWith('/submissions');
    }
    return location.pathname === path;
  };

  return (
    <HeaderBar>
      <HeaderInner>
        <LeftGroup>
          <LogoLink to="/" aria-label="ytkoj 홈으로 이동">
            <LogoMark aria-hidden="true">_</LogoMark>
            <span>ytkoj</span>
          </LogoLink>

          <DesktopNav aria-label="주 메뉴">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  $active={active}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </DesktopNav>
        </LeftGroup>

        <RightGroup>
          <IconButton
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
            title={theme === 'dark' ? '라이트 모드' : '다크 모드'}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </IconButton>

          <DesktopAuth>
            {isLoggedIn ? (
              <>
                <UserBadge title={userName ?? undefined}>
                  <User size={14} aria-hidden="true" />
                  <span>{userName ?? '사용자'}</span>
                </UserBadge>
                <LogoutButton type="button" onClick={logout}>
                  <LogOut size={14} aria-hidden="true" />
                  <span>로그아웃</span>
                </LogoutButton>
              </>
            ) : (
              <LoginLink to="/login">로그인/회원가입</LoginLink>
            )}
          </DesktopAuth>

          <MobileMenuButton
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
          >
            {mobileMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </MobileMenuButton>
        </RightGroup>
      </HeaderInner>

      {mobileMenuOpen && (
        <MobileDrawer id="mobile-nav-drawer" aria-label="모바일 메뉴">
          <nav aria-label="모바일 주 메뉴">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.to);
              return (
                <MobileNavLink
                  key={item.to}
                  to={item.to}
                  $active={active}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </MobileNavLink>
              );
            })}
          </nav>
          <MobileDivider />
          <MobileAuthRow>
            {isLoggedIn ? (
              <>
                <UserBadge>
                  <User size={14} aria-hidden="true" />
                  <span>{userName ?? '사용자'}</span>
                </UserBadge>
                <LogoutButton type="button" onClick={logout}>
                  <LogOut size={14} aria-hidden="true" />
                  <span>로그아웃</span>
                </LogoutButton>
              </>
            ) : (
              <LoginLink to="/login" style={{ width: '100%' }}>
                로그인/회원가입
              </LoginLink>
            )}
          </MobileAuthRow>
        </MobileDrawer>
      )}
    </HeaderBar>
  );
};

export default Header;