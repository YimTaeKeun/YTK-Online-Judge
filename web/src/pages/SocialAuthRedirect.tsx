import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import Layout from '../components/Layout';
import { LoadingState } from '../components/common/StateFeedback';
import { getUserInfo, loginWithSocial } from '../apis/Apis';
import { useUser } from '../contexts/UserContext';

const CenterBox = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
`;

const StatusCard = styled.section`
  width: 100%;
  max-width: 380px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
`;

const SocialAuthRedirect = () => {
  const [searchParams] = useSearchParams();
  const service = searchParams.get('service');
  const code = searchParams.get('code');
  const navigate = useNavigate();
  const { setHasHandle, setUserName, setIsLoggedIn } = useUser();

  useEffect(() => {
    if (service && code) {
      loginWithSocial(service, code, import.meta.env.VITE_KAKAO_REDIRECT_URI)
        .then((response) => {
          console.log('소셜 로그인 성공:', response);
          if (response.accessToken) {
            localStorage.setItem('accessToken', response.accessToken);
          }
          if (response.refreshToken) {
            localStorage.setItem('refreshToken', response.refreshToken);
          }

          if (response.accessToken) {
            getUserInfo(response.accessToken)
              .then((userResponse) => {
                console.log('여기 들어옴');
                console.log('유저 정보 받아옴:', userResponse);
                if (userResponse.data.hasHandle == false) {
                  setIsLoggedIn(true);
                } else {
                  setHasHandle(true);
                  setUserName(userResponse.data.handle);
                  setIsLoggedIn(true);
                }
                navigate('/');
              })
              .catch((err) => {
                console.error(
                  '유저 정보를 받아오는 데 실패했습니다:',
                  err.response?.data || err.message
                );
                setIsLoggedIn(false);
                navigate('/');
              });
          }
        })
        .catch((err) => {
          console.error('소셜 로그인 실패:', err.response?.data || err.message);
          console.error('소셜 로그인 실패:', err);
        });
    }
  }, [service, code, navigate, setHasHandle, setIsLoggedIn, setUserName]);

  return (
    <Layout fullHeight>
      <CenterBox>
        <StatusCard>
          <LoadingState message="소셜 로그인 처리 중입니다..." />
        </StatusCard>
      </CenterBox>
    </Layout>
  );
};

export default SocialAuthRedirect;