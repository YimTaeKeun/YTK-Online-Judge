import type { ReactNode } from 'react';
import styled, { keyframes } from 'styled-components';
import { AlertCircle, Inbox, Loader2 } from 'lucide-react';

const spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const StateContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 48px 20px;
  text-align: center;
  color: var(--text-secondary);
`;

const SpinnerIcon = styled(Loader2)`
  color: var(--accent);
  animation: ${spin} 0.9s linear infinite;
`;

const StateTitle = styled.p`
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
`;

const StateDesc = styled.p`
  margin: 0;
  font-size: 13px;
  color: var(--text-muted);
  max-width: 360px;
`;

export const LoadingState = ({ message = '불러오는 중...' }: { message?: string }) => (
  <StateContainer role="status" aria-live="polite">
    <SpinnerIcon size={24} aria-hidden="true" />
    <StateTitle>{message}</StateTitle>
  </StateContainer>
);

export const EmptyState = ({
  title = '표시할 데이터가 없습니다.',
  description,
  action,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
}) => (
  <StateContainer>
    <Inbox size={28} color="var(--text-muted)" aria-hidden="true" />
    <StateTitle>{title}</StateTitle>
    {description && <StateDesc>{description}</StateDesc>}
    {action}
  </StateContainer>
);

export const ErrorState = ({
  message = '데이터를 불러오는 중 오류가 발생했습니다.',
  action,
}: {
  message?: string;
  action?: ReactNode;
}) => (
  <StateContainer role="alert">
    <AlertCircle size={28} color="var(--status-wa-fg)" aria-hidden="true" />
    <StateTitle>{message}</StateTitle>
    {action}
  </StateContainer>
);