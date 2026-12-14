function IconBase({ children, className = 'h-5 w-5', filled = false, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={filled ? undefined : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      {children}
    </svg>
  )
}

export function PawIcon(props) {
  return (
    <IconBase filled {...props}>
      <ellipse cx="7" cy="7.2" rx="2.2" ry="2.7" />
      <ellipse cx="12" cy="5.4" rx="2.2" ry="2.7" />
      <ellipse cx="17" cy="7.2" rx="2.2" ry="2.7" />
      <path d="M12 10.7c-2.9 0-5.2 2.2-5.2 4.9 0 1.7 1.2 2.9 2.9 2.9.9 0 1.6-.4 2.3-.4s1.4.4 2.3.4c1.7 0 2.9-1.2 2.9-2.9 0-2.7-2.3-4.9-5.2-4.9Z" />
    </IconBase>
  )
}

export function ArrowRightIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </IconBase>
  )
}

export function ArrowLeftIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </IconBase>
  )
}

export function ArrowUpRightIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </IconBase>
  )
}

export function ArrowUpIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 19V5" />
      <path d="m6 11 6-6 6 6" />
    </IconBase>
  )
}

export function ArrowDownIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 5v14" />
      <path d="m18 13-6 6-6-6" />
    </IconBase>
  )
}

export function MenuIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </IconBase>
  )
}

export function CloseIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </IconBase>
  )
}

export function ChevronDownIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m6 9 6 6 6-6" />
    </IconBase>
  )
}

export function ChevronRightIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m9 18 6-6-6-6" />
    </IconBase>
  )
}

export function CheckIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m5 12.5 4.4 4.4L19 6.5" />
    </IconBase>
  )
}

export function CheckCircleIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.2 2.4 2.4 4.8-5.2" />
    </IconBase>
  )
}

export function AlertCircleIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V13" />
      <path d="M12 16.5h.01" />
    </IconBase>
  )
}

export function AlertTriangleIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M10.3 3.7 2.4 17.4a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </IconBase>
  )
}

export function SearchIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.7-3.7" />
    </IconBase>
  )
}

export function CalendarIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
      <path d="M3.5 10h17" />
    </IconBase>
  )
}

export function ClockIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </IconBase>
  )
}

export function PhoneIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </IconBase>
  )
}

export function MailIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="m3 7 9 6 9-6" />
    </IconBase>
  )
}

export function MapPinIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M20 10c0 5.1-8 12-8 12S4 15.1 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </IconBase>
  )
}

export function HeartIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M20.8 5.9a5.2 5.2 0 0 0-7.4 0L12 7.3l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 22l8.8-8.7a5.2 5.2 0 0 0 0-7.4Z" />
    </IconBase>
  )
}

export function HeartPulseIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M20.8 5.9a5.2 5.2 0 0 0-7.4 0L12 7.3l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 22l8.8-8.7a5.2 5.2 0 0 0 0-7.4Z" />
      <path d="M4.2 11.2h3.1l1.4-2.3 2.3 4.6 1.4-2.3h7.4" />
    </IconBase>
  )
}

export function ShieldCheckIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 21s7-3.3 7-9V5.5L12 3 5 5.5V12c0 5.7 7 9 7 9Z" />
      <path d="m9 11.8 2 2 4-4.2" />
    </IconBase>
  )
}

export function StethoscopeIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M5 3v5a4 4 0 0 0 8 0V3" />
      <path d="M3.5 3h3" />
      <path d="M11.5 3h3" />
      <path d="M9 12v2.5a4.5 4.5 0 0 0 9 0V13" />
      <circle cx="18" cy="10.8" r="2.2" />
    </IconBase>
  )
}

export function SyringeIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m18 2 4 4" />
      <path d="m17 7 3-3" />
      <path d="M19 9 8.7 19.3a2.4 2.4 0 0 1-3.4 0l-.6-.6a2.4 2.4 0 0 1 0-3.4L15 5" />
      <path d="m9 11 4 4" />
      <path d="m5 19-3 3" />
      <path d="m14 4 6 6" />
    </IconBase>
  )
}

export function ScissorsIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="6" cy="6" r="3" />
      <path d="M8.12 8.12 12 12" />
      <path d="M20 4 8.12 15.88" />
      <circle cx="6" cy="18" r="3" />
      <path d="m14.8 14.8 5.2 5.2" />
    </IconBase>
  )
}

export function SparklesIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
      <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
    </IconBase>
  )
}

export function FlaskIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M9 3h6" />
      <path d="M10 3v5.2L4.7 18a2.4 2.4 0 0 0 2.1 3.6h10.4a2.4 2.4 0 0 0 2.1-3.6L14 8.2V3" />
      <path d="M7.5 15h9" />
    </IconBase>
  )
}

export function StarIcon({ className = 'h-5 w-5', ...props }) {
  return (
    <IconBase filled className={className} {...props}>
      <path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z" />
    </IconBase>
  )
}

export function LockIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="4" y="10" width="16" height="11" rx="2.5" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <path d="M12 14.5v2" />
    </IconBase>
  )
}

export function EyeIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </IconBase>
  )
}

export function EyeOffIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M3 3l18 18" />
      <path d="M10.6 6.2A9.9 9.9 0 0 1 12 6c6 0 9.5 6 9.5 6a16.4 16.4 0 0 1-3.2 3.8" />
      <path d="M6.2 7.7A16 16 0 0 0 2.5 12S6 18 12 18a9.7 9.7 0 0 0 4.1-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </IconBase>
  )
}

export function LogOutIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </IconBase>
  )
}

export function LayoutDashboardIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.8" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.8" />
    </IconBase>
  )
}

export function ClipboardIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="5" y="4" width="14" height="18" rx="2.5" />
      <path d="M9 4a3 3 0 0 1 6 0" />
      <path d="M9 10h6" />
      <path d="M9 14h6" />
      <path d="M9 18h4" />
    </IconBase>
  )
}

export function UsersIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </IconBase>
  )
}

export function UserIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
    </IconBase>
  )
}

export function PackageIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m21 8-9-5-9 5v8l9 5 9-5V8Z" />
      <path d="m3.3 7.8 8.7 4.9 8.7-4.9" />
      <path d="M12 12.7V22" />
    </IconBase>
  )
}

export function TrendingUpIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m3 17 6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </IconBase>
  )
}

export function WalletIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M20 7V5.5A2.5 2.5 0 0 0 17.5 3H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5" />
      <path d="M16 13h2" />
    </IconBase>
  )
}

export function CreditCardIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="M2.5 10h19" />
      <path d="M7 15h2" />
    </IconBase>
  )
}

export function ActivityIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M3 12h4l2.5-6 5 12 2.5-6h4" />
    </IconBase>
  )
}

export function UserPlusIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M15 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="8" cy="7" r="4" />
      <path d="M19 8v6" />
      <path d="M16 11h6" />
    </IconBase>
  )
}

export function DogIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M7 4.5 4.5 3a1 1 0 0 0-1.4 1.1l.7 4.2A8 8 0 0 0 3 12v3a5 5 0 0 0 5 5h8a5 5 0 0 0 5-5v-3a8 8 0 0 0-.8-3.7l.7-4.2A1 1 0 0 0 19.5 3L17 4.5" />
      <path d="M8.5 14h.01" />
      <path d="M15.5 14h.01" />
      <path d="M10 18h4" />
      <path d="M12 16v2" />
    </IconBase>
  )
}

export function CatIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M4 4.5 7.5 7a8 8 0 0 1 9 0L20 4.5V10a9 9 0 0 1-1 4l-3 5a5 5 0 0 1-8 0l-3-5a9 9 0 0 1-1-4V4.5Z" />
      <path d="M9 11h.01" />
      <path d="M15 11h.01" />
      <path d="m12 13-1 1h2l-1-1Z" />
      <path d="M8 15.5c1 1 1.8 1.5 4 1.5s3-.5 4-1.5" />
    </IconBase>
  )
}

export function QuoteIcon({ className = 'h-8 w-8', ...props }) {
  return (
    <IconBase filled className={className} {...props}>
      <path d="M7.2 6C4.3 7.7 3 10.3 3 13.8V18h6v-6H5.8c.2-2 1-3.3 2.6-4L7.2 6Zm10 0C14.3 7.7 13 10.3 13 13.8V18h6v-6h-3.2c.2-2 1-3.3 2.6-4L17.2 6Z" />
    </IconBase>
  )
}

export function InfoIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </IconBase>
  )
}

export function ChatBubbleIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.3 9.3 0 0 1-3.8-.8L3 21l1.8-4.8A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8.5 11.5h.01" />
      <path d="M12 11.5h.01" />
      <path d="M15.5 11.5h.01" />
    </IconBase>
  )
}
