import { Database, Leaf } from "lucide-react";

/* Small, dependency-free tech logos used in the "My Tech Stack" card.
   Each one is sized for a 40px slot. */

export function PythonIcon() {
    return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
            <path
                d="M24 4c-9 0-8.5 4-8.5 4v4.500H24V14H11.500S5 13.300 5 24s5.700 10.300 5.700 10.300H14v-5s-.3-5.700 5.600-5.700h9.800s5.500.1 5.500-5.300V9.500S35 4 24 4Zm-5.300 3.100a1.800 1.800 0 1 1 0 3.600 1.800 1.800 0 0 1 0-3.600Z"
                fill="#3776ab"
            />
            <path
                d="M24 44c9 0 8.500-4 8.500-4v-4.500H24V34h12.500S43 34.700 43 24s-5.700-10.300-5.700-10.300H34v5s.3 5.700-5.600 5.700h-9.800S13 24.300 13 29.700V38.500S13 44 24 44Zm5.300-3.100a1.800 1.800 0 1 1 0-3.600 1.800 1.800 0 0 1 0 3.600Z"
                fill="#ffd43b"
            />
        </svg>
    );
}

export function DjangoIcon() {
    return (
        <span
            aria-hidden="true"
            className="flex h-10 w-10 select-none items-center justify-center text-[2.1rem] font-extrabold leading-none tracking-tighter text-[#44b78b]"
        >
            dj
        </span>
    );
}

export function AngularIcon() {
    return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
            <path d="M24 3 5 10l3 25 16 10 16-10 3-25L24 3Z" fill="#dd0031" />
            <path d="M24 3v42l16-10 3-25L24 3Z" fill="#c3002f" />
            <path
                d="M24 10 13 34h4.100l2.200-5.500h9.400l2.200 5.500H35L24 10Zm3.300 15.500h-6.600L24 17.800l3.300 7.700Z"
                fill="#fff"
            />
        </svg>
    );
}

export function AwsIcon() {
    return (
        <svg viewBox="0 0 64 40" className="h-10 w-12" aria-hidden="true">
            <text
                x="32"
                y="20"
                textAnchor="middle"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="700"
                fontSize="22"
                fill="#f4f4f5"
            >
                aws
            </text>
            <path
                d="M10 28c14 7 30 7 44 0"
                stroke="#ff9900"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
            />
            <path
                d="m50 24 5 3-6 2"
                stroke="#ff9900"
                strokeWidth="2.500"
                fill="none"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function DockerIcon() {
    return (
        <svg viewBox="0 0 64 44" className="h-10 w-12" aria-hidden="true">
            <g fill="#2496ed">
                <rect x="10" y="16" width="6" height="5" />
                <rect x="17" y="16" width="6" height="5" />
                <rect x="24" y="16" width="6" height="5" />
                <rect x="31" y="16" width="6" height="5" />
                <rect x="17" y="10" width="6" height="5" />
                <rect x="24" y="10" width="6" height="5" />
                <rect x="31" y="10" width="6" height="5" />
                <rect x="24" y="4" width="6" height="5" />
                <path d="M4 23h46c3 0 5-2 6-5 3 0 5 1 6 3-2 1-3 2-3 2-2 10-10 18-26 18C10 41 4 33 4 23Z" />
            </g>
            <circle cx="40" cy="29" r="1.500" fill="#fff" />
        </svg>
    );
}

export function FastApiIcon() {
    return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
            <circle cx="24" cy="24" r="20" fill="#009688" />
            <path d="M26 9 14 26h8l-2 13 14-19h-8l0-11Z" fill="#fff" />
        </svg>
    );
}

export function PostgresIcon() {
    return <Database className="h-9 w-9 text-[#336791]" strokeWidth={1.6} aria-hidden="true" />;
}

export function MySqlIcon() {
    return <Database className="h-9 w-9 text-[#00758f]" strokeWidth={1.6} aria-hidden="true" />;
}

export function MongoIcon() {
    return <Leaf className="h-9 w-9 text-[#47a248]" strokeWidth={1.6} aria-hidden="true" />;
}