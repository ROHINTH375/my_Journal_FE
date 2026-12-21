import Image from "next/image";

// The brand mark — a diagonal facet motif in the iris/copper accent pair.
// Sized entirely by the wrapper's className (h-*, w-*); `fill` + the
// relatively-positioned wrapper means callers don't need to know the
// source file's intrinsic dimensions.
export default function LatticeMark({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      <Image src="/logo-mark.png" alt="" fill sizes="64px" className="object-contain" />
    </span>
  );
}
