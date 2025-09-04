import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Brain } from "lucide-react";

export default function Buttons({
  disabled,
  isRounded,
}: {
  disabled: boolean;
  isRounded: boolean;
}) {
  return (
    <div>
      <Button
        variant={"destructive"}
        size={"lg"}
        className="rounded-l-3xl bg-custom-color"
      >
        <Brain />
        Click here
      </Button>
      <button
        className={cn(
          "rounded-l-3xl bg-custom-color",
          disabled ? "bg-gray-300" : isRounded && "rounded-full"
        )}
      >
        hi
      </button>
    </div>
  );
}
