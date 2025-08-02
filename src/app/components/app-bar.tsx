import { ModeToggle } from "./mode-toggle";

export default function AppBar() {
  return (
    <header className="bg-background sticky top-0 z-50 w-full">
      <div className=" flex justify-end items-center gap-2 p-2">
        <ModeToggle />
      </div>
    </header>
  );
}
