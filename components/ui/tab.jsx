"use client";

import { cn } from "cn";
import { createContext, useContext, useState } from "react";
import { Button } from "./button";

const TabContext = createContext(null);

export function Tab({ children, defaultOpenIndex = 0 }) {
    const [openIndex, setOpenIndex] = useState(defaultOpenIndex);

    return (
        <TabContext.Provider value={{ openIndex, setOpenIndex }}>
            {children}
        </TabContext.Provider>
    );
}

export function TabPanel({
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

export function TabContent({
    children,
    className,
    index,
    ...props
}) {
    const { openIndex, setOpenIndex } = useTab();
    const active = index === openIndex;

    return (
        <Button
            className={cn(active ? "hover:bg-zinc-50" : "hover:bg-zinc-900", className)}
            color={active ? "primary" : "secondary"}
            onClick={() => setOpenIndex(index)}
            {...props}
        >
            {children}
        </Button>
    );
}

export function useTab() {
    return useContext(TabContext);
}
