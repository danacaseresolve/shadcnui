"use client"
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";

export default function ButtunTrigger() {
    const {toggleSidebar} = useSidebar()

    return (
        <Button variant={"outline"} onClick={toggleSidebar}>
            custom
        </Button>
    );
}