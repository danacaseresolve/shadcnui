import Link from "next/link";
import Theme from "./subtasks/Theme";
import AvatarDropDown from "./subtasks/AvatarDropDown";
import ScreenReaders from "./subtasks/ScreenReaders";
import { SidebarTrigger } from "../ui/sidebar";
import ButtunTrigger from "./subtasks/ButtonTriger";

export default function Navbar() {
  return (
    <nav className="p-4 flex items-center justify-between">
      <SidebarTrigger />
      {/* <ButtunTrigger /> */}
      <div className="flex items-center gap-4">
        <Link href={"/"}>Dashboard</Link>

        <Theme />
        <AvatarDropDown />
        <ScreenReaders />
      </div>
    </nav>
  );
}
