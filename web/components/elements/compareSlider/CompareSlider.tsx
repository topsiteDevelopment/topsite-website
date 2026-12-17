import type { CSSProperties } from 'react';
import { ReactCompareSlider, ReactCompareSliderDetailedProps, ReactCompareSliderImage } from 'react-compare-slider';

type CompareSliderProps = Omit<ReactCompareSliderDetailedProps, 'itemOne' | 'itemTwo' | 'handle'> & {
    image1: string;
    image2: string;
    alt1?: string;
    alt2?: string;
    label1?: string;
    label2?: string;
    fit?: 'cover' | 'contain';
    image1Style?: CSSProperties;
    image2Style?: CSSProperties;
};

function Handle() {
    return (
        <div className="relative flex h-full w-1 items-center justify-center bg-white">
            <div className="absolute flex size-12 items-center justify-center rounded-full bg-navy text-white shadow-lg">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 6l-5 6 5 6" />
                    <path d="M15 6l5 6-5 6" />
                </svg>
            </div>
        </div>
    );
}

export default function CompareSlider({
    image1,
    image2,
    alt1 = 'Before',
    alt2 = 'After',
    label1 = 'Before',
    label2 = 'After',
    className = '',
    fit = 'cover',
    image1Style,
    image2Style,
    ...props
}: CompareSliderProps) {
    return (
        <div className={`relative aspect-2/1 w-full overflow-hidden rounded-xl bg-mist ${className}`}>
            <ReactCompareSlider
                {...props}
                className="h-full w-full"
                handle={<Handle />}
                itemOne={
                    <div className="relative h-full w-full">
                        <ReactCompareSliderImage src={image1} alt={alt1} style={{ objectFit: fit, ...image1Style }} />
                        <span className="pointer-events-none absolute left-6 top-5 text-lg font-bold text-steel-dark">{label1}</span>
                    </div>
                }
                itemTwo={
                    <div className="relative h-full w-full">
                        <ReactCompareSliderImage src={image2} alt={alt2} style={{ objectFit: fit, ...image2Style }} />
                        <span className="pointer-events-none absolute right-6 top-5 text-lg font-bold text-steel-dark">{label2}</span>
                    </div>
                }
            />
        </div>
    );
}
