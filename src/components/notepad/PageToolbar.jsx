import React from "react";
import { Eraser, PenLine, Trash2, Type, Undo2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { INK_COLORS, PAPER_TYPES } from "./paperStyles";

const SIZES = [
  { label: "Fine", value: 0.0025 },
  { label: "Medium", value: 0.005 },
  { label: "Bold", value: 0.009 },
];

export default function PageToolbar({
  mode,
  onModeChange,
  paper,
  onPaperChange,
  tool,
  onToolChange,
  color,
  onColorChange,
  size,
  onSizeChange,
  onUndo,
  onClear,
}) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2 border-b border-border/70 pb-3">
      <div className="flex overflow-hidden rounded-full border border-border">
        <button
          onClick={() => onModeChange("write")}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors ${
            mode === "write" ? "bg-journal-sage text-white" : "text-muted-foreground hover:bg-muted"
          }`}
        >
          <Type className="w-3.5 h-3.5" /> Write
        </button>
        <button
          onClick={() => onModeChange("doodle")}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors ${
            mode === "doodle" ? "bg-journal-sage text-white" : "text-muted-foreground hover:bg-muted"
          }`}
        >
          <PenLine className="w-3.5 h-3.5" /> Doodle
        </button>
      </div>

      <Select value={paper} onValueChange={onPaperChange}>
        <SelectTrigger className="h-9 w-[126px] rounded-full text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {PAPER_TYPES.map((type) => (
            <SelectItem key={type} value={type}>
              {type} page
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {mode === "doodle" && (
        <>
          <div className="flex items-center gap-1.5">
            {INK_COLORS.map((ink) => (
              <button
                key={ink.value}
                title={ink.name}
                onClick={() => {
                  onColorChange(ink.value);
                  onToolChange("pen");
                }}
                className={`h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 ${
                  color === ink.value && tool === "pen" ? "border-journal-charcoal" : "border-transparent"
                }`}
                style={{ backgroundColor: ink.value }}
              />
            ))}
          </div>

          <div className="flex items-center gap-1">
            {SIZES.map((option) => (
              <button
                key={option.value}
                onClick={() => onSizeChange(option.value)}
                className={`h-8 rounded-full border px-2.5 text-xs transition-colors ${
                  size === option.value
                    ? "border-journal-sage bg-journal-sage text-white"
                    : "border-border text-muted-foreground hover:border-journal-sage"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => onToolChange(tool === "eraser" ? "pen" : "eraser")}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${
              tool === "eraser"
                ? "border-journal-charcoal bg-journal-charcoal text-white"
                : "border-border text-muted-foreground hover:border-journal-sage"
            }`}
          >
            <Eraser className="w-3.5 h-3.5" /> {tool === "eraser" ? "Erasing" : "Eraser"}
          </button>

          <div className="ml-auto flex items-center gap-1">
            <button
              onClick={onUndo}
              className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-journal-charcoal"
            >
              <Undo2 className="w-3.5 h-3.5" /> Undo
            </button>
            <button
              onClick={onClear}
              className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear
            </button>
          </div>
        </>
      )}
    </div>
  );
}