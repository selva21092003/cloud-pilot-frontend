"use client";
import { ModeToggle } from "./theme-switcher";
import { Button } from "./ui/button";

export default function Header() {

    return (
        <header
            className="
        fixed top-0 w-full z-50
        flex justify-between items-center px-6 py-4

        backdrop-blur-md
        bg-white/30 dark:bg-[#020617]/40

        border-b border-white/20 dark:border-white/10
      "
        >
            <div>
                <h1 className="font-bold size-4 text-2xl text-primary">CloudPilot</h1>
            </div>
            <div className="flex gap-4 items-center">
                <ModeToggle />
                <Button variant="outline" className="dark:text-[#94A3B8] text-[#475569]">Sign In</Button>
                <Button size="default">Get Started</Button>
            </div>
        </header>
    )
}