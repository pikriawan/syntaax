"use client";

import { SquareArrowOutUpRight } from "lucide-react";
import Link from "next/link";
import { usePlaygroundEditor } from "./playground-editor";

export default function PlaygroundLink({ className }) {
    const { playground } = usePlaygroundEditor();

    return (
        <Link href={`/playground/${playground.id}/files/index.html`} target="_blank" className={className} title="Preview">
            <SquareArrowOutUpRight size={20} />
        </Link>
    );
}
