"use client";

import { useState, useRef, useEffect, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ChevronDown, Check, Search, X } from "lucide-react";

// ============================================
// BUTTON
// ============================================
type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "danger"
  | "outline"
  | "accent";
type ButtonSize = "sm" | "md" | "lg";

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  leftIcon,
  rightIcon,
  loading = false,
  fullWidth = false,
  ...props
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-[#1E3A8A] text-white hover:bg-[#1E40AF] active:bg-[#1E3A8A] shadow-[0_1px_0_rgba(255,255,255,0.1)_inset]",
    secondary:
      "bg-white text-[#111827] border border-[#E5E7EB] hover:bg-slate-50 active:bg-slate-100",
    ghost: "text-[#374151] hover:bg-slate-100 active:bg-slate-200",
    danger:
      "bg-[#DC2626] text-white hover:bg-[#B91C1C] active:bg-[#991B1B]",
    outline:
      "border border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#EEF2FF] active:bg-[#E0E7FF] bg-transparent",
    accent:
      "bg-[#F59E0B] text-white hover:bg-[#D97706] active:bg-[#B45309]",
  };
  const sizes: Record<ButtonSize, string> = {
    sm: "h-8 px-3 text-xs gap-1.5 rounded-md",
    md: "h-9 px-4 text-sm gap-2 rounded-md",
    lg: "h-11 px-5 text-sm gap-2 rounded-md",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-medium transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2 focus-visible:ring-offset-white",
        "disabled:opacity-50 disabled:pointer-events-none",
        "active:scale-[0.98]",
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className
      )}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <span className="inline-block w-3.5 h-3.5 border-2 border-current border-r-transparent rounded-full animate-spin" />
      ) : (
        leftIcon
      )}
      {children}
      {!loading && rightIcon}
    </button>
  );
}

// ============================================
// CARD
// ============================================
export function Card({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "bg-white border border-[#E5E7EB] rounded-lg",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  title,
  description,
  action,
}: {
  className?: string;
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex items-start justify-between px-5 py-4 border-b border-[#E5E7EB]",
        className
      )}
    >
      <div>
        {title && (
          <h3 className="text-sm font-semibold text-[#111827]">{title}</h3>
        )}
        {description && (
          <p className="text-xs text-[#6B7280] mt-0.5">{description}</p>
        )}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  );
}

export function CardBody({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("p-5", className)}>{children}</div>;
}

// ============================================
// BADGE
// ============================================
export function Badge({
  className,
  children,
  variant = "default",
}: {
  className?: string;
  children: ReactNode;
  variant?:
    | "default"
    | "primary"
    | "success"
    | "warning"
    | "danger"
    | "neutral"
    | "accent";
}) {
  const variants: Record<string, string> = {
    default: "bg-slate-100 text-slate-700 border-slate-200",
    primary: "bg-[#EEF2FF] text-[#1E3A8A] border-[#C7D2FE]",
    success: "bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]",
    warning: "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]",
    danger: "bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]",
    neutral: "bg-slate-100 text-slate-700 border-slate-200",
    accent: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

// ============================================
// INPUT
// ============================================
export function Input({
  className,
  leftIcon,
  rightIcon,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}) {
  if (leftIcon || rightIcon) {
    return (
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none">
            {leftIcon}
          </div>
        )}
        <input
          className={cn(
            "w-full h-9 bg-white border border-[#E5E7EB] rounded-md text-sm text-[#111827] placeholder:text-[#9CA3AF]",
            "focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent",
            "transition-all duration-150",
            leftIcon ? "pl-9" : "pl-3",
            rightIcon ? "pr-9" : "pr-3",
            className
          )}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
            {rightIcon}
          </div>
        )}
      </div>
    );
  }
  return (
    <input
      className={cn(
        "w-full h-9 px-3 bg-white border border-[#E5E7EB] rounded-md text-sm text-[#111827] placeholder:text-[#9CA3AF]",
        "focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent",
        "transition-all duration-150",
        className
      )}
      {...props}
    />
  );
}

// ============================================
// PROGRESS BAR
// ============================================
export function ProgressBar({
  value,
  max = 100,
  className,
  color = "#1E3A8A",
  showLabel = false,
  size = "md",
}: {
  value: number;
  max?: number;
  className?: string;
  color?: string;
  showLabel?: boolean;
  size?: "sm" | "md";
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "w-full bg-slate-100 rounded-full overflow-hidden",
          size === "sm" ? "h-1.5" : "h-2"
        )}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1 text-[10px] text-[#6B7280] num">
          <span>{Math.round(pct)}%</span>
        </div>
      )}
    </div>
  );
}

// ============================================
// DROPDOWN
// ============================================
export function Dropdown({
  trigger,
  children,
  align = "right",
  className,
}: {
  trigger: ReactNode;
  children: ReactNode;
  align?: "left" | "right";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative inline-block" ref={ref}>
      <div onClick={() => setOpen(!open)}>{trigger}</div>
      {open && (
        <div
          className={cn(
            "absolute top-full mt-1 z-50 min-w-[200px] bg-white border border-[#E5E7EB] rounded-md shadow-[0_4px_12px_rgba(0,0,0,0.08)] anim-fade py-1",
            align === "right" ? "right-0" : "left-0",
            className
          )}
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function DropdownItem({
  children,
  icon,
  onClick,
  danger = false,
  className,
}: {
  children: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
  danger?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-2 px-3 py-1.5 text-sm text-left transition-colors",
        danger
          ? "text-[#DC2626] hover:bg-[#FEF2F2]"
          : "text-[#374151] hover:bg-slate-50",
        className
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="flex-1">{children}</span>
    </button>
  );
}

export function DropdownSeparator() {
  return <div className="h-px bg-[#E5E7EB] my-1" />;
}

// ============================================
// TABS
// ============================================
export function Tabs({
  tabs,
  value,
  onChange,
  className,
}: {
  tabs: { value: string; label: string; count?: number }[];
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-1 border-b border-[#E5E7EB]",
        className
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={cn(
            "px-3 h-9 text-sm font-medium border-b-2 -mb-px transition-colors",
            value === tab.value
              ? "border-[#1E3A8A] text-[#1E3A8A]"
              : "border-transparent text-[#6B7280] hover:text-[#374151]"
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span
              className={cn(
                "ml-1.5 px-1.5 py-0.5 rounded text-[10px] num",
                value === tab.value
                  ? "bg-[#EEF2FF] text-[#1E3A8A]"
                  : "bg-slate-100 text-[#6B7280]"
              )}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

// ============================================
// TOAST
// ============================================
export interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  type?: "success" | "error" | "info";
}

export function ToastContainer({ toasts, onDismiss }: { toasts: ToastMessage[]; onDismiss: (id: number) => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="bg-white border border-[#E5E7EB] rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-4 anim-slide flex items-start gap-3 min-w-[320px]"
        >
          <div
            className={cn(
              "w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5",
              t.type === "success" && "bg-[#F0FDF4] text-[#22C55E]",
              t.type === "error" && "bg-[#FEF2F2] text-[#DC2626]",
              (!t.type || t.type === "info") && "bg-[#EEF2FF] text-[#1E3A8A]"
            )}
          >
            {t.type === "success" ? (
              <Check size={12} strokeWidth={3} />
            ) : t.type === "error" ? (
              <X size={12} strokeWidth={3} />
            ) : (
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-[#111827]">{t.title}</div>
            {t.description && (
              <div className="text-xs text-[#6B7280] mt-0.5">{t.description}</div>
            )}
          </div>
          <button
            onClick={() => onDismiss(t.id)}
            className="text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

// ============================================
// AVATAR
// ============================================
export function Avatar({
  name,
  size = 32,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
  const colors = [
    "bg-[#1E3A8A] text-white",
    "bg-[#F59E0B] text-white",
    "bg-[#22C55E] text-white",
    "bg-[#3B5BDB] text-white",
    "bg-[#7C3AED] text-white",
    "bg-[#0EA5E9] text-white",
    "bg-[#EC4899] text-white",
  ];
  const idx = name.charCodeAt(0) % colors.length;
  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center font-semibold shrink-0",
        colors[idx],
        className
      )}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(10, size * 0.38),
      }}
    >
      {initials}
    </div>
  );
}

// ============================================
// STAT CARD
// ============================================
export function StatCard({
  label,
  value,
  change,
  changeType = "neutral",
  icon,
  hint,
  onClick,
}: {
  label: string;
  value: string | number;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon?: ReactNode;
  hint?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-white border border-[#E5E7EB] rounded-lg p-5 transition-all duration-150",
        onClick && "cursor-pointer hover:border-[#C7D2FE] hover:shadow-[0_2px_8px_rgba(30,58,138,0.06)]"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="text-xs font-medium text-[#6B7280] uppercase tracking-wide">
          {label}
        </div>
        {icon && (
          <div className="w-8 h-8 rounded-md bg-[#EEF2FF] text-[#1E3A8A] flex items-center justify-center">
            {icon}
          </div>
        )}
      </div>
      <div className="mt-2 num text-[28px] leading-none font-semibold text-[#111827]">
        {value}
      </div>
      <div className="mt-2 flex items-center gap-2">
        {change && (
          <span
            className={cn(
              "text-[11px] font-medium num",
              changeType === "up" && "text-[#22C55E]",
              changeType === "down" && "text-[#DC2626]",
              changeType === "neutral" && "text-[#6B7280]"
            )}
          >
            {change}
          </span>
        )}
        {hint && (
          <span className="text-[11px] text-[#6B7280]">{hint}</span>
        )}
      </div>
    </div>
  );
}

// ============================================
// MODAL
// ============================================
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  if (!open) return null;
  const sizes = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };
  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 anim-fade"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[#0F172A]/40" />
      <div
        className={cn(
          "relative w-full bg-white rounded-lg shadow-[0_24px_48px_rgba(0,0,0,0.12)] anim-pop max-h-[90vh] flex flex-col",
          sizes[size]
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || description) && (
          <div className="px-6 py-4 border-b border-[#E5E7EB]">
            <div className="flex items-start justify-between">
              <div>
                {title && (
                  <h2 className="text-base font-semibold text-[#111827]">
                    {title}
                  </h2>
                )}
                {description && (
                  <p className="text-xs text-[#6B7280] mt-1">{description}</p>
                )}
              </div>
              <button
                onClick={onClose}
                className="text-[#9CA3AF] hover:text-[#6B7280] transition-colors -mr-1 -mt-1 p-1"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        )}
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && (
          <div className="px-6 py-3 border-t border-[#E5E7EB] flex items-center justify-end gap-2 bg-slate-50/50 rounded-b-lg">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================
// BREADCRUMBS
// ============================================
export function Breadcrumbs({
  items,
  className,
}: {
  items: { label: string; href?: string; onClick?: () => void }[];
  className?: string;
}) {
  return (
    <nav
      className={cn("flex items-center gap-1.5 text-xs", className)}
      aria-label="Breadcrumb"
    >
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <div key={i} className="flex items-center gap-1.5">
            {i > 0 && (
              <span className="text-[#D1D5DB] select-none">/</span>
            )}
            {isLast ? (
              <span className="text-[#111827] font-medium">{item.label}</span>
            ) : (
              <button
                onClick={item.onClick}
                className="text-[#6B7280] hover:text-[#1E3A8A] transition-colors"
              >
                {item.label}
              </button>
            )}
          </div>
        );
      })}
    </nav>
  );
}

// ============================================
// EMPTY STATE
// ============================================
export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6">
      {icon && (
        <div className="w-12 h-12 rounded-lg bg-slate-50 text-[#6B7280] flex items-center justify-center mb-3">
          {icon}
        </div>
      )}
      <h3 className="text-sm font-semibold text-[#111827]">{title}</h3>
      {description && (
        <p className="text-xs text-[#6B7280] mt-1 max-w-sm">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

// ============================================
// DIVIDER
// ============================================
export function Divider({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-[#E5E7EB]", className)} />;
}

// ============================================
// SELECT
// ============================================
export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        className={cn(
          "h-9 pl-3 pr-8 bg-white border border-[#E5E7EB] rounded-md text-sm text-[#111827]",
          "focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent appearance-none cursor-pointer",
          "transition-all duration-150",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        size={14}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] pointer-events-none"
      />
    </div>
  );
}
