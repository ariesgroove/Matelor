type ArrowIconProps = {
  direction?: "right" | "down";
};

export function ArrowIcon({ direction = "right" }: ArrowIconProps) {
  if (direction === "down") {
    return (
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
        <path d="M10 3v13m0 0 5-5m-5 5-5-5" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3 10h13m0 0-5-5m5 5-5 5" />
    </svg>
  );
}
