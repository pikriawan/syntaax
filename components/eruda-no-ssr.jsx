"use client";

import dynamic from "next/dynamic";

export const ErudaNoSSR = dynamic(() => import("./eruda").then((mod) => mod.Eruda), { ssr: false });
