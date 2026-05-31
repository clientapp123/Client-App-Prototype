export function PhoneFrame({
  src,
  label,
  width = 390,
  height = 844,
}: {
  src: string;
  label?: string;
  width?: number;
  height?: number;
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative rounded-[44px] bg-neutral-900 p-3 shadow-2xl"
        style={{ width: width + 24, height: height + 24 }}
      >
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-7 bg-neutral-900 rounded-b-2xl z-10" />
        <iframe
          src={src}
          title={label ?? "Phone preview"}
          className="w-full h-full rounded-[32px] bg-white border-0"
          style={{ width, height }}
        />
      </div>
      {label ? <p className="text-xs text-neutral-500 font-medium">{label}</p> : null}
    </div>
  );
}
