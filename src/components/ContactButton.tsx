interface ContactButtonProps {
  onClick?: () => void;
  label?: string;
  className?: string;
  type?: 'button' | 'submit';
}

export function ContactButton({
  onClick,
  label = 'تماس با من',
  className = '',
  type = 'button',
}: ContactButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`contact-pill cursor-pointer rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8814D6] ${className}`}
    >
      {label}
    </button>
  );
}
