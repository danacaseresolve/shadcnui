import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function TodoList() {
  return (
    <div>
      <ScrollArea className="max-h-[400px] mt-4 overflow-y-auto">
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox id="item1" />
            <label htmlFor="item1" className="text-sm text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </label>
          </div>
        </Card>
      </ScrollArea>
    </div>
  );
}
