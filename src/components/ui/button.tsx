import { cn } from "@/lib/utils";

 

type ButtonProps = {
  children: React.ReactNode;
  variant?: "default" | "outline";
  size?: "sm" | "md" | "lg";
};

export function Button({
  children,
  variant = "default",
  size = "md",
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition",
        variant === "default" && "bg-primary text-white hover:bg-primary/90",
        variant === "outline" &&
          "border border-input bg-transparent hover:bg-muted",
        size === "sm" && "h-9 px-3",
        size === "md" && "h-10 px-4",
        size === "lg" && "h-12 px-6"
      )}
    >
      {children}
    </button>
  );
}
