import Image from "next/image";

export default function LinkedInIcon() {
  return (
    <Image
      src="/linkd.png"   // 👈 MUST start with /
      alt="LinkedIn"
      width={24}
      height={24}
      className="rounded-md transition-all duration-200"
    />
  );
}
