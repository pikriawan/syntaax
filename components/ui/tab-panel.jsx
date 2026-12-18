"use client";

import { cn } from "cn";
import useTab from "@/hooks/use-tab";

export default function TabPanel({
    children,
    className,
    index,
    ...props
}) {
    const { openIndex } = useTab();

    return (
        <div className={cn(index !== openIndex && "hidden", className)} {...props}>
            {children}
        </div>
    );
}
