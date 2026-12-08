import Link from "next/link";

const variants = {
  primary: "bg-ink text-cream hover:bg-ink/90 border border-ink",
  gold: "bg-gold text-ink hover:bg-gold-light border border-gold font-semibold",
  outline: "bg-transparent text-ink border border-ink/30 hover:border-ink hover:bg-cream-dark",
  lightOutline: "bg-transparent text-cream border border-cream/40 hover:bg-cream/10",
};

const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-sm sm:text-base",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
