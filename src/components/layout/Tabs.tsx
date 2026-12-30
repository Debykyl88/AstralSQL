import { useEffect, useRef } from "react";
import { BookOpen, Plus, SquareTerminal, X } from "lucide-react";
export interface QueryTab {
  id: string;
  name: string;
  sql: string;
}
export function Tabs({
  tabs,
  activeId,
  onSelect,
  onAdd,
  onClose,
  onExamples,
}: {
  tabs: QueryTab[];
  activeId: string;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onClose: (id: string) => void;
  onExamples?: () => void;
}) {
  const activeTab = useRef<HTMLDivElement>(null);
  useEffect(() => {
    activeTab.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [activeId]);

  return (
    <div className="query-tabs" role="tablist" aria-label="Query editors">
      {tabs.map((tab) => (
        <div
          className={`query-tab ${tab.id === activeId ? "active" : ""}`}
          key={tab.id}
          ref={tab.id === activeId ? activeTab : undefined}
        >
          <button
            role="tab"
            aria-selected={tab.id === activeId}
            onClick={() => onSelect(tab.id)}
          >
            <SquareTerminal size={15} />
            {tab.name}
            <span className="tab-dot" />
          </button>
          <button
            className="tab-close"
            aria-label={`Close ${tab.name}`}
            onClick={() => onClose(tab.id)}
          >
            <X size={12} />
          </button>
        </div>
      ))}
      <button className="icon-button" onClick={onAdd} aria-label="New query">
        <Plus size={16} />
      </button>
      <span className="tab-spacer" />
      {onExamples && (
        <button
          className="query-examples"
          onClick={onExamples}
          aria-haspopup="dialog"
        >
          <BookOpen size={14} aria-hidden="true" />
          Examples
        </button>
      )}
    </div>
  );
}
