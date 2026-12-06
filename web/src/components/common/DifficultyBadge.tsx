import styled from 'styled-components';
import { getDifficultyTier } from '../../styles/theme';

const Badge = styled.span<{ $bg: string; $fg: string }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 9999px;
  background-color: ${({ $bg }) => $bg};
  color: ${({ $fg }) => $fg};
  font-size: 12px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
`;

const Dot = styled.span<{ $color: string }>`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: ${({ $color }) => $color};
  flex-shrink: 0;
`;

const NumericText = styled.span`
  font-family: var(--font-mono);
  font-weight: 700;
`;

interface DifficultyBadgeProps {
  difficulty: number;
  showTierLabel?: boolean;
}

const DifficultyBadge = ({ difficulty, showTierLabel = true }: DifficultyBadgeProps) => {
  const info = getDifficultyTier(difficulty);

  return (
    <Badge
      $bg={info.bgVar}
      $fg={info.fgVar}
      aria-label={`난이도 ${difficulty} (${info.label})`}
    >
      <Dot $color={info.fgVar} aria-hidden="true" />
      {showTierLabel && <span>{info.label}</span>}
      <NumericText>{difficulty}</NumericText>
    </Badge>
  );
};

export default DifficultyBadge;