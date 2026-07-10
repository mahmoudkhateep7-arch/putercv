// import React from 'react';



export default function CircularProgress({ score }: { score: number }) {

  // SVG dimensions and math
  const size = 100;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2; // 46px
  const circumference = 2 * Math.PI * radius; // ~289.03px

  // Calculate how much line to hide/show
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={`scale-70`}
      style={{ width: size, height: size, position: 'relative', display: 'inline-block' }}>
      <svg className={``} width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Background Track Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#e6e6e6"
          strokeWidth={strokeWidth}
        />
        {/* Animated Active Progress Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#3b82f6" // Custom color (Tailwind blue-500)
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.3s ease-in-out' }}
        />
      </svg>

      {/* Centered Text Overlay */}
      <div
        className={`scale-150`}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          fontWeight: 'bold',
          fontSize: '18px',
          color: '#000', // Custom dark gray text
        }}
      >
        {score}%
      </div>
    </div>
  );
};
