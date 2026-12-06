import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import Layout from '../components/Layout';
import { checkHandleAvailable, setUserHandle } from '../apis/Apis';
import { useUser } from '../contexts/UserContext';
import { useToast } from '../hooks/useToast';

const PageContainer = styled.div`
  flex: 1;
  width: 100%;
  padding: 32px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const HandleCard = styled.section`
  width: 100%;
  max-width: 460px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 14px;
  padding: 32px 28px;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 480px) {
    padding: 24px 18px;
  }
`;

const HeaderBlock = styled.div`
  text-align: center;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
`;

const SubTitle = styled.p`
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--text-secondary);
`;

const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: var(--border-default);
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const FieldLabel = styled.label`
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
`;

const InputRow = styled.div`
  display: flex;
  gap: 8px;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const HandleInput = styled.input`
  flex: 1;
  height: 42px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 500;

  &::placeholder {
    color: var(--text-muted);
  }

  &:focus {
    outline: none;
    border-color: var(--accent);
  }
`;

const CheckButton = styled.button`
  height: 42px;
  padding: 0 16px;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background-color: var(--bg-subtle);
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    background-color: var(--bg-hover);
  }
`;

const FeedbackMessage = styled.div<{ $type: 'success' | 'error' }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  background-color: ${({ $type }) =>
    $type === 'success' ? 'var(--status-ac-bg)' : 'var(--status-wa-bg)'};
  color: ${({ $type }) =>
    $type === 'success' ? 'var(--status-ac-fg)' : 'var(--status-wa-fg)'};
  border: 1px solid
    ${({ $type }) =>
      $type === 'success' ? 'var(--status-ac-border)' : 'var(--status-wa-border)'};

  svg {
    flex-shrink: 0;
  }
`;

const SetButton = styled.button`
  width: 100%;
  height: 44px;
  border: none;
  border-radius: 8px;
  background-color: var(--accent);
  color: var(--accent-fg);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background-color: var(--accent-hover);
  }
`;

const SetHandleScreen = () => {
  const [handle, setHandle] = useState('');
  const [isHandleChecked, setIsHandleChecked] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const navigate = useNavigate();
  const { setHasHandle, setUserName, setIsLoggedIn } = useUser();
  const { showToast } = useToast();

  const checkHandle = () => {
    if (!handle.trim()) {
      setFeedback({ type: 'error', text: '닉네임을 입력해주세요.' });
      return;
    }

    checkHandleAvailable(handle).then((response) => {
      if (response.data === 'TRUE') {
        const msg = `닉네임 "${handle}"(은)는 사용 가능합니다!`;
        setFeedback({ type: 'success', text: msg });
        setIsHandleChecked(true);
      } else {
        const msg = `닉네임 "${handle}"(은)는 이미 사용 중입니다. 다른 닉네임을 입력해주세요.`;
        setFeedback({ type: 'error', text: msg });
        setIsHandleChecked(false);
      }
    });
  };

  const submitHandle = (e?: FormEvent) => {
    if (e) e.preventDefault();

    if (!isHandleChecked) {
      setFeedback({ type: 'error', text: '닉네임 중복 확인을 먼저 해주세요.' });
      return;
    }

    if (handle.trim() === '') {
      setFeedback({ type: 'error', text: '닉네임은 공백일 수 없습니다.' });
      return;
    }

    setUserHandle(handle)
      .then((response) => {
        showToast('닉네임이 성공적으로 설정되었습니다!', 'success');
        setUserHandle(response.data.handle);
        setHasHandle(true);
        setUserName(response.data.handle);
        setIsLoggedIn(true);
      })
      .catch((err) => {
        console.error('닉네임 설정 실패:', err.response?.data || err.message);
        showToast('닉네임 설정에 실패했습니다. 다시 시도해주세요.', 'error');
      })
      .finally(() => {
        navigate('/');
      });
  };

  return (
    <Layout fullHeight>
      <PageContainer>
        <HandleCard aria-labelledby="set-handle-title">
          <HeaderBlock>
            <Title id="set-handle-title">사용자 닉네임 설정</Title>
            <SubTitle>YTK Online Judge에서 사용할 닉네임을 설정해주세요</SubTitle>
          </HeaderBlock>

          <Divider />

          <Form onSubmit={submitHandle}>
            <FieldLabel htmlFor="handle-input">닉네임</FieldLabel>
            <InputRow>
              <HandleInput
                id="handle-input"
                type="text"
                value={handle}
                onChange={(e) => {
                  setHandle(e.target.value);
                  setIsHandleChecked(false);
                  setFeedback(null);
                }}
                placeholder="닉네임 입력"
              />
              <CheckButton type="button" onClick={checkHandle}>
                중복 확인
              </CheckButton>
            </InputRow>

            {feedback && (
              <FeedbackMessage
                $type={feedback.type}
                role={feedback.type === 'error' ? 'alert' : 'status'}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 size={16} aria-hidden="true" />
                ) : (
                  <AlertCircle size={16} aria-hidden="true" />
                )}
                <span>{feedback.text}</span>
              </FeedbackMessage>
            )}

            <SetButton type="submit">설정하기</SetButton>
          </Form>
        </HandleCard>
      </PageContainer>
    </Layout>
  );
};

export default SetHandleScreen;