import { cn } from "@/lib/utils";
import type { Tool } from "@/types/tool";
import Image from "next/image";

interface ToolGridProps {
  tools: readonly Tool[];
}

export default function ToolGrid({ tools }: ToolGridProps) {
  return (
    <div className="grid grid-cols-3 border-t border-l border-gray-300 text-center md:grid-cols-5">
      {tools.map((tool) => (
        <div key={tool.name} className="group">
          <a
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-visible:ring-ring flex min-h-25 flex-col items-center gap-2 border-r border-b border-gray-300 px-4 py-5 focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
          >
            <div className="relative size-8">
              <Image
                src={tool.icon}
                alt={`${tool.name} Image`}
                fill
                sizes="32px"
                draggable={false}
                className={cn(
                  "pointer-events-none scale-95 object-contain drop-shadow-[0_0_5.5px_rgba(0,0,0,0.19)] transition-transform duration-400 ease-out select-none group-hover:scale-103 group-hover:rotate-3 motion-reduce:transition-none motion-reduce:group-hover:scale-95 motion-reduce:group-hover:rotate-0",
                  tool.className,
                )}
              />
            </div>
            <div>
              <h3 className="border-b-2 border-dotted text-xs font-semibold capitalize transition-colors duration-400 group-hover:border-solid group-hover:border-black md:text-sm">
                {tool.name}
              </h3>
            </div>
          </a>
        </div>
      ))}
    </div>
  );
}
