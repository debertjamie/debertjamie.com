export function Monogram({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  function getInitials(str: string = "") {
    return str
      .trim()
      .split(" ")
      .map((word) => word[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase();
  }

  function getBgColor(str: string = "") {
    const colors = [
      "bg-red-700",
      "bg-green-700",
      "bg-amber-700",
      "bg-purple-700",
      "bg-pink-700",
      "bg-indigo-700",
    ];
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % colors.length;
    return colors[index];
  }

  return (
    <div
      className={`flex items-center justify-center text-white font-semibold ${getBgColor(name)} ${className}`}
    >
      {getInitials(name)}
    </div>
  );
}
