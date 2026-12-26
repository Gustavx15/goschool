import { useId } from 'react';

interface GoSchoolLogoProps {
 size?: number;
 className?: string;
}

export function GoSchoolLogo({ size = 44, className = '' }: GoSchoolLogoProps) {
 const uid = useId().replace(/:/g, '');
 const capGradId = `gs-cap-${uid}`;
 const bookGradId = `gs-book-${uid}`;
 const codeGradId = `gs-code-${uid}`;

 return (
 <svg
 xmlns="http://www.w3.org/2000/svg"
 viewBox="0 0 64 64"
 width={size}
 height={size}
 fill="none"
 aria-hidden="true"
 className={className}
 >
 <defs>
 <linearGradient id={capGradId} x1="8" y1="12" x2="38" y2="30" gradientUnits="userSpaceOnUse">
 <stop offset="0%" stopColor="#22C55E" />
 <stop offset="55%" stopColor="#10B981" />
 <stop offset="100%" stopColor="#0EA5E9" />
 </linearGradient>
 <linearGradient id={bookGradId} x1="12" y1="24" x2="54" y2="52" gradientUnits="userSpaceOnUse">
 <stop offset="0%" stopColor="#0EA5E9" />
 <stop offset="55%" stopColor="#0D9488" />
 <stop offset="100%" stopColor="#16A34A" />
 </linearGradient>
 <linearGradient id={codeGradId} x1="22" y1="24" x2="46" y2="46" gradientUnits="userSpaceOnUse">
 <stop offset="0%" stopColor="#0D9488" />
 <stop offset="50%" stopColor="#0284C7" />
 <stop offset="100%" stopColor="#10B981" />
 </linearGradient>
 </defs>

 <rect x="2" y="2" width="60" height="60" rx="16" fill="#FFFFFF" />
 <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="15.25" stroke="#E2E8F0" strokeWidth="1.5" />

 <path d="M8.5 23.5L26 13.5L40 21.2L22.5 31.2L8.5 23.5Z" fill={`url(#${capGradId})`} />
 <path d="M12.2 26V35.2" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" />
 <path
 d="M10.2 38.8C10.2 36.8 11.4 35.1 12.2 34.4C13 35.1 14.2 36.8 14.2 38.8L14.8 41.2H9.6L10.2 38.8Z"
 fill="#16A34A"
 />
 <path
 d="M16.5 29.8L22.2 33C25.2 34.7 28 38.5 28.8 45.2C28.9 46.1 28.2 46.9 27.3 46.6C23.5 45.4 19.6 42.8 16.5 39.8V29.8Z"
 fill={`url(#${bookGradId})`}
 />
 <path
 d="M28.8 47.4C34.2 41.8 42.4 39.6 52.2 41V22.8C44.5 21.4 37.8 22.8 31.8 27.2L30.2 24.4C37.2 19.2 45.2 17.6 55.2 19.4V44.4C44.8 42.8 36.2 44.8 28.8 51C24.2 47 19.4 44.4 14.8 42.8L16.2 39.6C20.5 41.1 24.9 43.7 28.8 47.4Z"
 fill={`url(#${bookGradId})`}
 />
 <path
 d="M29.4 43.6C35 38.6 42.2 36.8 50.2 37.8V22.4C42.6 21.4 35.8 23.2 29.4 28.4V43.6Z"
 fill="#FFFFFF"
 />
 <path
 d="M28.4 29.2L22.2 33.4L28.4 37.6"
 stroke={`url(#${codeGradId})`}
 strokeWidth="3.6"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 <path
 d="M42.2 29.2L48.4 33.4L42.2 37.6"
 stroke={`url(#${codeGradId})`}
 strokeWidth="3.6"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 <path
 d="M37.4 25.4L31.4 34.4H35.6L33.2 41.8L39.6 32.4H35.2L37.4 25.4Z"
 fill={`url(#${codeGradId})`}
 />
 </svg>
 );
}
