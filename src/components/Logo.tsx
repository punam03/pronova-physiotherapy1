import logoImage from "@/assets/logo-pronova.png";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const Logo = ({ className = "", size = "md" }: LogoProps) => {
  const sizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
  };

  return (
    <img
      src={logoImage}
      alt="Pro Nova Physiotherapy Logo"
      className={`${sizes[size]} object-contain ${className}`}
    />
  );
};

export default Logo;
