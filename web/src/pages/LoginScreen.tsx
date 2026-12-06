import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import kakaoLoginImg from '../assets/kakao_login_button_img.png';
import naverLoginImg from '../assets/naver_login_button_img.png';
import Layout from '../components/Layout';
import { useUser } from '../contexts/UserContext';

const PageContainer = styled.div`
  flex: 1;
  width: 100%;
  padding: 32px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const LoginCard = styled.section`
  width: 100%;
  max-width: 420px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 14px;
  padding: 36px 28px;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;

  @media (max-width: 480px) {
    padding: 28px 20px;
  }
`;

const HeaderBlock = styled.div`
  text-align: center;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.02em;
`;

const Subtitle = styled.p`
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--text-secondary);
`;

const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: var(--border-default);
`;

const ButtonGroup = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

const SocialLoginButton = styled.button`
  width: 100%;
  max-width: 300px;
  padding: 0;
  border: none;
  background: transparent;
  border-radius: 8px;
  cursor: pointer;
  overflow: hidden;
  display: flex;
  justify-content: center;
  transition: transform 0.15s ease, opacity 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    opacity: 0.95;
  }

  &:active {
    transform: translateY(0);
  }

  img {
    display: block;
    width: 100%;
    height: auto;
  }
`;

const navigateToKakaoLogin = () => {
  const kakaoRestApiKey = import.meta.env.VITE_KAKAO_API_KEY;
  const kakaoCallbackUrl = import.meta.env.VITE_KAKAO_REDIRECT_URI;
  const KAKAO_AUTH_URL = `https://kauth.kakao.com/oauth/authorize?client_id=${kakaoRestApiKey}&redirect_uri=${kakaoCallbackUrl}&response_type=code`;
  window.location.href = KAKAO_AUTH_URL;
};

const navigateToNaverLogin = () => {
  const naverApiKey = import.meta.env.VITE_NAVER_CLIENT_ID;
  const naverCallbackUrl = import.meta.env.VITE_NAVER_REDIRECT_URI;
  const NAVER_AUTH_URL = `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=${naverApiKey}&redirect_uri=${naverCallbackUrl}&state=ytkoj`;
  window.location.href = NAVER_AUTH_URL;
};

const LoginScreen = () => {
  const { isLoggedIn } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoggedIn) navigate('/');
  }, [isLoggedIn, navigate]);

  return (
    <Layout fullHeight>
      <PageContainer>
        <LoginCard aria-labelledby="login-title">
          <HeaderBlock>
            <Title id="login-title">로그인/회원가입</Title>
            <Subtitle>소셜 계정으로 간편하게 시작하세요.</Subtitle>
          </HeaderBlock>

          <Divider />

          <ButtonGroup>
            <SocialLoginButton type="button" onClick={navigateToKakaoLogin}>
              <img src={kakaoLoginImg} alt="카카오 로그인" />
            </SocialLoginButton>

            <SocialLoginButton type="button" onClick={navigateToNaverLogin}>
              <img src={naverLoginImg} alt="네이버 로그인" />
            </SocialLoginButton>
          </ButtonGroup>
        </LoginCard>
      </PageContainer>
    </Layout>
  );
};

export default LoginScreen;