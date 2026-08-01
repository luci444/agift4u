import Link from "next/link";

type PinkButtonProps = {
  href: string;
  children: React.ReactNode;
};

export default function PinkButton({
  href,
  children,
}: PinkButtonProps) {
  return (
    <Link
      href={href}
      className="
        inline-flex
        items-center
        justify-center
        rounded-full
        bg-pink-500
        px-8
        py-4
        text-lg
        font-semibold
        text-white
        shadow-xl
        transition-all
        duration-300
        hover:scale-105
        hover:bg-pink-600
        active:scale-95
      "
    >
      {children}
    </Link>
  );
}