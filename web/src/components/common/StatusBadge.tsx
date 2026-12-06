import styled from 'styled-components';
import { AlertTriangle, CheckCircle2, Clock, Info, XCircle } from 'lucide-react';
import {
  getSubmissionStatusLabel,
  normalizeStatusKind,
  type SubmissionStatusKind,
} from '../../styles/theme';

const Badge = styled.span<{ $kind: SubmissionStatusKind }>`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  background-color: ${({ $kind }) => `var(--status-${$kind}-bg)`};
  color: ${({ $kind }) => `var(--status-${$kind}-fg)`};
  border: 1px solid ${({ $kind }) => `var(--status-${$kind}-border)`};
`;

interface StatusBadgeProps {
  status?: string | null;
  labelOverride?: string;
}

const StatusBadge = ({ status, labelOverride }: StatusBadgeProps) => {
  const kind = normalizeStatusKind(status);
  const text = labelOverride ?? getSubmissionStatusLabel(status);

  const renderIcon = () => {
    switch (kind) {
      case 'ac':
        return <CheckCircle2 size={13} aria-hidden="true" />;
      case 'wa':
        return <XCircle size={13} aria-hidden="true" />;
      case 're':
        return <AlertTriangle size={13} aria-hidden="true" />;
      case 'pending':
        return <Clock size={13} aria-hidden="true" />;
      default:
        return <Info size={13} aria-hidden="true" />;
    }
  };

  return (
    <Badge $kind={kind}>
      {renderIcon()}
      <span>{text}</span>
    </Badge>
  );
};

export default StatusBadge;