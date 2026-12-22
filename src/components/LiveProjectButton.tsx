interface LiveProjectButtonProps {
  onClick?: () => void;
  label?: string;
  className?: string;
}

export function LiveProjectButton({
  onClick,
  label = 'مشاهده پروژه',
  className = '',
}: LiveProjectButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer rounded-full border-2 border-[#1A0A2A] bg-transparent px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-semibold text-[#1A0A2A] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1A0A2A]/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A0A2A] ${className}`}
    >
      {label}
    </button>
  );
}
