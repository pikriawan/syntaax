import { cn } from "cn";
import { Modal } from "./modal";

export function OptionButton({ children, className, ...props }) {
    return (
        <button className={cn("w-full py-2 text-sm first:rounded-t-[0.4375rem] last:rounded-b-[0.4375rem] hover:bg-zinc-900", className)} {...props}>
            {children}
        </button>
    );
}

export function OptionModal({ children, className, ...props }) {
    return (
        <Modal className={cn("p-[0.0625rem] top-1/2 -translate-y-1/2", className)} {...props}>
            {children}
        </Modal>
    );
}
