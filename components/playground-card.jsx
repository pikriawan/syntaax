import Link from "next/link";
import PlaygroundOption from "./playground-option";

function timeAgo(date) {
    const now = new Date();
    const seconds = Math.floor((now - new Date(date)) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 30) {
        return "more than 30d ago";
    } else if (days >= 1) {
        return `${days}d ago`;
    } else if (hours >= 1) {
        return `${hours}h ago`;
    } else if (minutes >= 1) {
        return `${minutes}m ago`;
    } else {
        return "just now";
    }
}

export default function PlaygroundCard({ playground }) {
    return (
        <div className="bg-zinc-950 shadow-[0_0_0_0.0625rem_#27272A_inset] rounded-lg relative hover:bg-zinc-900">
            <Link href={`/playground/${playground.id}/edit`} className="p-4 grid grid-rows[auto_auto] gap-4">
                <h2 className="w-[calc(100%-2.25rem)] text-2xl font-bold truncate">{playground.name}</h2>
                <p className="text-sm">{timeAgo(playground.updated_at)}</p>
            </Link>
            <PlaygroundOption className="absolute top-4 right-4" playground={playground} />
        </div>
    );
}
