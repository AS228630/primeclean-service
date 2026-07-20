export function Logo({ dark = false, size = 40 }: { dark?: boolean; size?: number }) {
  const textColor = dark ? "text-white" : "text-navy";
  return (
    <div className="flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M14 8h12c6.6 0 12 5.4 12 12s-5.4 12-12 12h-6v8h-6V8zm6 6v12h6c3.3 0 6-2.7 6-6s-2.7-6-6-6h-6z"
          fill={dark ? "white" : "#001A35"}
        />
        <path d="M35 10l1.6 3.4L40 15l-3.4 1.6L35 20l-1.6-3.4L30 15l3.4-1.6L35 10z" fill="#4B8A2F" />
        <path
          d="M6 34c6-1 12-5 14-9 3 5 10 8 18 7"
          stroke="#4B8A2F"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <div className="leading-[1.05]">
        <p className={`font-display text-lg font-extrabold ${textColor}`}>
          Prime<span className="text-green">Clean</span>
        </p>
        <p className={`text-[9px] font-semibold tracking-[0.3em] ${dark ? "text-white/70" : "text-text-faint"}`}>
          SERVICE
        </p>
      </div>
    </div>
  );
}
