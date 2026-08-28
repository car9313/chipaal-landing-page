// components/EyebrowSquiggle.tsx
export function EyebrowSquiggle() {
    return (
        <svg viewBox="0 0 60 8" className="mt-1.5 h-2 w-14 text-teal" aria-hidden="true">
            <path
                d="M1 5 Q 8 1, 15 5 T 29 5 T 43 5 T 57 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
            />
        </svg>
    );
}