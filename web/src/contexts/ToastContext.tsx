import { createContext, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import styled from 'styled-components';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

export interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void;
}

type TimerMap = Map<number, number>;

export const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const ToastViewport = styled.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: min(380px, calc(100vw - 32px));
  pointer-events: none;

  @media (max-width: 640px) {
    bottom: 16px;
    right: 16px;
    left: 16px;
    max-width: none;
  }
`;

const ToastCard = styled.div<{ $variant: ToastVariant }>`
  pointer-events: auto;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 10px;
  background-color: var(--bg-surface-elevated);
  border: 1px solid
    ${({ $variant }) => {
      if ($variant === 'success') return 'var(--status-ac-border)';
      if ($variant === 'error') return 'var(--status-wa-border)';
      return 'var(--border-strong)';
    }};
  color: var(--text-primary);
  box-shadow: var(--shadow-md);
  font-size: 14px;
  line-height: 1.45;
`;

const IconWrap = styled.span<{ $variant: ToastVariant }>`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  margin-top: 1px;
  color: ${({ $variant }) => {
    if ($variant === 'success') return 'var(--status-ac-fg)';
    if ($variant === 'error') return 'var(--status-wa-fg)';
    return 'var(--accent-text)';
  }};
`;

const MessageText = styled.span`
  flex: 1;
  word-break: keep-all;
`;

const CloseButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    color: var(--text-primary);
    background-color: var(--bg-hover);
  }
`;

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<TimerMap | null>(null);

  if (!timersRef.current) {
    timersRef.current = new Map();
  }

  const dismissToast = useCallback((id: number) => {
    const timers = timersRef.current;
    if (timers) {
      const timer = timers.get(id);
      if (timer !== undefined) {
        window.clearTimeout(timer);
        timers.delete(id);
      }
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = 'info') => {
      const id = nextIdRef.current++;
      setToasts((prev) => [...prev.slice(-3), { id, message, variant }]);
      const timer = window.setTimeout(() => {
        dismissToast(id);
      }, 4000);
      timersRef.current?.set(id, timer);
    },
    [dismissToast]
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      if (!timers) return;
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastViewport aria-live="polite" aria-relevant="additions text">
        {toasts.map((toast) => (
          <ToastCard
            key={toast.id}
            $variant={toast.variant}
            role={toast.variant === 'error' ? 'alert' : 'status'}
          >
            <IconWrap $variant={toast.variant} aria-hidden="true">
              {toast.variant === 'success' ? (
                <CheckCircle2 size={18} />
              ) : toast.variant === 'error' ? (
                <AlertCircle size={18} />
              ) : (
                <Info size={18} />
              )}
            </IconWrap>
            <MessageText>{toast.message}</MessageText>
            <CloseButton
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="알림 닫기"
            >
              <X size={16} />
            </CloseButton>
          </ToastCard>
        ))}
      </ToastViewport>
    </ToastContext.Provider>
  );
};