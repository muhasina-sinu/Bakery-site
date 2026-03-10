import Link from "next/link";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-brown-dark mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-warm-gray text-lg max-w-2xl mx-auto">{subtitle}</p>
      )}
      <div className="w-16 h-1 bg-pink mx-auto mt-4 rounded-full" />
    </div>
  );
}

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  const base =
    "inline-block px-8 py-3 rounded-full font-semibold transition-all duration-300 text-center";

  const variants = {
    primary: "bg-pink text-white hover:bg-pink-dark hover:text-white shadow-md hover:shadow-lg",
    secondary: "bg-brown text-white hover:bg-brown-dark shadow-md hover:shadow-lg",
    outline: "border-2 border-brown text-brown hover:bg-brown hover:text-white",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
