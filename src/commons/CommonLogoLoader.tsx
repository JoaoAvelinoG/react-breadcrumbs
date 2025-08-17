type Props = {
  size?: number;
};

export const CommonLogoLoader = ({ size = 100 }: Props) => {
  const SITE_NAME = import.meta.env.VITE_SITE_NAME;

  return (
    <div className="relative pointer-events-none">
      <div
        className="animate-ping"
        style={{
          animation: "pulseAnim 4s ease-in-out 0s infinite reverse forwards",
        }}
      >
        <img
          loading="lazy"
          src="/assets/img/React-logo.png"
          alt={SITE_NAME}
          title={SITE_NAME}
          width={size}
          height={size}
        />
      </div>

      <style>{`
        @keyframes pulseAnim {
              0%,
              50%,
              100% {
                opacity: 1;
              }

              25%,
              75% {
                opacity: 0;
              }
        }
      `}</style>
    </div>
  );
};
