'use client';

interface HeroWaveProps {
    className?: string;
    fill?: string;        // color de la onda
    invert?: boolean;     // si es true, la onda se da la vuelta (para usar en parte superior)
}

export function HeroWave({
                             className = '',
                             fill = 'var(--chipaal-teal-soft)',
                             invert = false,
                         }: HeroWaveProps) {
    return (
        <div
            className={`
                pointer-events-none
                absolute
                bottom-0
                left-0
                z-0
                h-24
                w-full
                overflow-hidden
                sm:h-28
                ${invert ? 'top-0 bottom-auto' : 'bottom-0 top-auto'}
                ${className}
            `}
            aria-hidden="true"
        >
            <svg
                viewBox="0 0 1440 160"
                preserveAspectRatio="none"
                className={`
                    absolute h-full w-full
                    ${invert ? 'top-0 scale-y-[-1]' : 'bottom-0'}
                `}
            >
                <path
                    d="
                        M0,105
                        C180,145 330,65 520,92
                        C710,120 810,150 1000,105
                        C1160,70 1300,75 1440,105
                        L1440,160
                        L0,160
                        Z
                    "
                    fill={fill}
                />
            </svg>
        </div>
    );
}