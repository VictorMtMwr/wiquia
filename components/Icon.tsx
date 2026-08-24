type IconProps = {
  name: string;
  fill?: 0 | 1;
  className?: string;
};

export function Icon({ name, fill = 0, className = "" }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{ fontVariationSettings: `'FILL' ${fill}` }}
    >
      {name}
    </span>
  );
}
