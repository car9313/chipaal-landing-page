// components/SectionWave.tsx

interface SectionWaveProps {
    className?: string;
}

export function SectionWave({className = ""}: SectionWaveProps) {
    return (
        <div
            className={`relative h-16 w-full overflow-hidden sm:h-20 ${className}`}
            aria-hidden="true"
        >
            <svg
                viewBox="0 0 1200 100"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
            >
                <path
                    d="
                        M0,0
                        L0,45
                        C120,95 280,5 450,45
                        C620,85 780,5 950,45
                        C1080,75 1150,20 1200,45
                        L1200,0
                        Z
                    "
                    fill="var(--chipaal-teal-soft)"
                />
            </svg>
        </div>
    );
}