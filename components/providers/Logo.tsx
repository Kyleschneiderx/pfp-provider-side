import Image from "next/image";

export function Logo({
  className = "",
  width = 168,
}: {
  className?: string;
  tone?: "dark" | "light";
  width?: number;
}) {
  const height = Math.round(width * (380 / 1230));
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/pfp-logo.png"
        alt="Pelvic Floor Pro"
        width={width}
        height={height}
        priority
        className="h-auto w-auto"
        style={{ width, height: "auto" }}
      />
    </span>
  );
}
