import { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            width="60"
            height="60"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
        >
            <circle
                cx="50"
                cy="50"
                r="46"
                fill="white"
                stroke="black"
                stroke-width="3"
            />
            <path d="M30 70 L50 30 L70 70 Z" fill="black" />
            <rect x="42" y="55" width="16" height="4" fill="white" />
        </svg>
    );
}
