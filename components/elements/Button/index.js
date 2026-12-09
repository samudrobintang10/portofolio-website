const variants = {
  primary: "bg-primary-brown text-black hover:bg-primary-main hover:text-primary-light",
  outline: "bg-transparent text-black hover:bg-primary-brown",
  light: "bg-primary-light text-black hover:bg-primary-brown",
};

export default function Button({
  placeholder,
  href,
  variant = "primary",
  external = false,
}) {
  const className = `inline-block rounded-lg border border-black px-6 py-2 w-fit font-nunito text-sm lg:text-base font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#000] active:translate-y-0 active:shadow-none ${variants[variant]}`;

  if (href) {
    return (
      <a
        href={href}
        className={className}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {placeholder}
      </a>
    );
  }

  return (
    <button type="button" className={className}>
      {placeholder}
    </button>
  );
}
