export default function SemiCircularProgress({ score }: { score: number }) {
  // SVG dimensions and math
  const size = 120; // Increased slightly to keep it looking clean
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;

  // A full circle's circumference
  const fullCircumference = 2 * Math.PI * radius;

  // The actual visible gauge length is only half of the circle
  const halfCircumference = fullCircumference / 2;

  // Calculate the stroke dash offset based on a 0-100 scale
  // If score is 0, offset = halfCircumference (fully hidden)
  // If score is 100, offset = 0 (fully visible)
  const strokeDashoffset = halfCircumference - (score / 100) * halfCircumference;

  return (
    <div
      style={{
        width: size,
        height: size / 2 + 10, // Cut container height in half + padding for text
        position: 'relative',
        display: 'inline-block',
        overflow: 'hidden' // Cleanly crops any bottom overflow
      }}
    >
      <svg
        width={size}
        height={size}
        // Rotates the circle 180 degrees so the arc starts on the left and sweeps over the top to the right
        style={{ transform: 'rotate(180deg)' }}
      >
        {/* Background Track Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#e6e6e6"
          strokeWidth={strokeWidth}
          // Limits the background track to only fill the top half
          strokeDasharray={`${halfCircumference} ${fullCircumference}`}
        />
        {/* Active Progress Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#3b82f6" // Custom color (Tailwind blue-500)
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          // We provide the active segment length, and hide the rest of the circle
          strokeDasharray={`${halfCircumference} ${fullCircumference}`}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: 'stroke-dashoffset 0.3s ease-in-out' }}
        />
      </svg>

      {/* Centered Text Overlay at the bottom center of the half circle */}
      <div
        style={{
          position: 'absolute',
          bottom: '0',
          left: 0,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          fontFamily: 'sans-serif',
          fontWeight: 'bold',
          fontSize: '18px',
          color: '#000',
        }}
      >
        {score}%
      </div>
    </div>
  );
}
