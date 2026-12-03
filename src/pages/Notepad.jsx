import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { base44 } from "@/api/base44Client";
import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import NotebookSidebar from "@/components/notepad/NotebookSidebar";
import NotebookFormDialog from "@/components/notepad/NotebookFormDialog";
import PageTabs from "@/components/notepad/PageTabs";
import PageToolbar from "@/components/notepad/PageToolbar";
import DoodleCanvas from "@/components/notepad/DoodleCanvas";
import { INK_COLORS, PAPER_CLASS } from "@/components/notepad/paperStyles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { NotebookPen, Plus } from "lucide-react";

export default function Notepad() {
  const [notebooks, setNotebooks] = useState([]);
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [folder, setFolder] = useState("All");
  const [activeNotebookId, setActiveNotebookId] = useState(null);
  const [activePageId, setActivePageId] = useState(null);
  const [dialog, setDialog] = useState({ open: false, notebook: null });
  const [notebookToDelete, setNotebookToDelete] = useState(null);
  const [pageToDelete, setPageToDelete] = useState(null);
  const [mode, setMode] = useState("write");
  const [tool, setTool] = useState("pen");
  const [inkColor, setInkColor] = useState(INK_COLORS[0].value);
  const [inkSize, setInkSize] = useState(0.005);
  const pending = useRef({});
  const timers = useRef({});
  const { toast } = useToast();

  useEffect(() => {
    let alive = true;
    const load = async () => {
      const [nb, pg] = await Promise.all([
        base44.entities.Notebook.list("-updated_date"),
        base44.entities.NotebookPage.list("position"),
      ]);
      if (!alive) return;
      setNotebooks(nb);
      setPages(pg);
      setActiveNotebookId((cur) => (cur && nb.some((n) => n.id === cur) ? cur : nb[0]?.id ?? null));
      setLoading(false);
    };
    load();
    return () => {
      alive = false;
    };
  }, []);

  const flush = useCallback((id) => {
    const patch = pending.current[id];
    if (!patch) return;
    delete pending.current[id];
    base44.entities.NotebookPage.update(id, patch);
  }, []);

  const folders = useMemo(
    () => Array.from(new Set(notebooks.map((n) => (n.folder || "").trim() || "Unsorted"))),
    [notebooks]
  );

  const notebookPages = useMemo(
    () =>
      pages
        .filter((p) => p.notebook_id === activeNotebookId)
        .sort((a, b) => (a.position ?? 0) - (b.position ?? 0)),
    [pages, activeNotebookId]
  );

  const activeNotebook = notebooks.find((n) => n.id === activeNotebookId) || null;
  const activePage = notebookPages.find((p) => p.id === activePageId) || notebookPages[0] || null;

  useEffect(() => {
    const id = activePage?.id;
    return () => {
      if (id) flush(id);
    };
  }, [activePage?.id, flush]);

  useEffect(() => {
    if (!activePage) return;
    const hasDoodles = (activePage.strokes || []).length > 0;
    setMode(hasDoodles && !activePage.text ? "doodle" : "write");
  }, [activePage?.id]);

  const patchPage = (patch, options = {}) => {
    if (!activePage) return;
    const id = activePage.id;
    setPages((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    pending.current[id] = { ...(pending.current[id] || {}), ...patch };
    const slot = `${id}:${options.key || Object.keys(patch).join(",")}`;
    clearTimeout(timers.current[slot]);
    if (options.immediate) {
      flush(id);
      return;
    }
    timers.current[slot] = setTimeout(() => flush(id), 600);
  };

  const addPage = async (notebookId, paper = "Lined") => {
    const siblings = pages.filter((p) => p.notebook_id === notebookId);
    const nextPosition = siblings.reduce((max, p) => Math.max(max, p.position ?? 0), -1) + 1;
    const created = await base44.entities.NotebookPage.create({
      notebook_id: notebookId,
      title: `Page ${nextPosition + 1}`,
      paper_type: paper,
      text: "",
      strokes: [],
      position: nextPosition,
    });
    setPages((prev) => [...prev, created]);
    setActivePageId(created.id);
  };

  const saveNotebook = async (data) => {
    if (dialog.notebook) {
      const updated = await base44.entities.Notebook.update(dialog.notebook.id, data);
      setNotebooks((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
      toast({ title: "Notepad updated" });
    } else {
      const created = await base44.entities.Notebook.create(data);
      setNotebooks((prev) => [created, ...prev]);
      setActiveNotebookId(created.id);
      setActivePageId(null);
      await addPage(created.id, "Lined");
      toast({ title: "Notepad created" });
    }
    setDialog({ open: false, notebook: null });
  };

  const removeNotebook = async () => {
    const target = notebookToDelete;
    await base44.entities.NotebookPage.deleteMany({ notebook_id: target.id });
    await base44.entities.Notebook.delete(target.id);
    const remaining = notebooks.filter((n) => n.id !== target.id);
    setNotebooks(remaining);
    setPages((prev) => prev.filter((p) => p.notebook_id !== target.id));
    if (activeNotebookId === target.id) {
      setActiveNotebookId(remaining[0]?.id ?? null);
      setActivePageId(null);
    }
    setNotebookToDelete(null);
    toast({ title: "Notepad deleted" });
  };

  const removePage = async () => {
    const target = pageToDelete;
    await base44.entities.NotebookPage.delete(target.id);
    setPages((prev) => prev.filter((p) => p.id !== target.id));
    if (activePageId === target.id) setActivePageId(null);
    setPageToDelete(null);
    toast({ title: "Page removed" });
  };

  const undoStroke = () => {
    if (!activePage) return;
    patchPage({ strokes: (activePage.strokes || []).slice(0, -1) }, { immediate: true, key: "strokes" });
  };

  const clearPage = () => {
    patchPage({ strokes: [] }, { immediate: true, key: "strokes" });
    toast({ title: "Page cleared" });
  };

  return (
    <div>
      <PageHeader
        title="Notepad"
        subtitle="A scratchpad for wild ideas and half-finished doodles."
        action={
          <Button
            onClick={() => setDialog({ open: true, notebook: null })}
            className="rounded-full bg-journal-sage text-white hover:bg-journal-herb"
          >
            <Plus className="w-4 h-4 mr-1.5" /> New Notepad
          </Button>
        }
      />

      <div className="grid items-start gap-5 lg:grid-cols-[268px_minmax(0,1fr)]">
        <NotebookSidebar
          notebooks={notebooks}
          pages={pages}
          folders={folders}
          selectedFolder={folder}
          onSelectFolder={setFolder}
          activeId={activeNotebookId}
          onSelect={(id) => {
            setActiveNotebookId(id);
            setActivePageId(null);
          }}
          onNew={() => setDialog({ open: true, notebook: null })}
          onEdit={(notebook) => setDialog({ open: true, notebook })}
          onDelete={setNotebookToDelete}
        />

        <div className="paper-card min-w-0 p-3 sm:p-4">
          {loading ? (
            <p className="py-24 text-center text-muted-foreground">Opening your notepads…</p>
          ) : activeNotebook && activePage ? (
            <>
              <div className="mb-2 flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-heading text-xl text-journal-charcoal">{activeNotebook.name}</h2>
                  <p className="text-xs text-muted-foreground">
                    {activeNotebook.folder || "Unsorted"} · {notebookPages.length}{" "}
                    {notebookPages.length === 1 ? "page" : "pages"}
                  </p>
                </div>
                <button
                  onClick={() => setDialog({ open: true, notebook: activeNotebook })}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-journal-sage"
                >
                  Edit notepad
                </button>
              </div>

              <PageTabs
                pages={notebookPages}
                activeId={activePage.id}
                onSelect={setActivePageId}
                onAdd={() => addPage(activeNotebookId, activePage.paper_type || "Lined")}
                onDelete={setPageToDelete}
              />

              <div className="rounded-b-2xl rounded-tr-2xl border border-border/70 bg-card px-3 pb-4 pt-3 sm:px-4">
                <div className="mb-1 flex items-center gap-2">
                  <Input
                    value={activePage.title || ""}
                    onChange={(e) => patchPage({ title: e.target.value }, { key: "title" })}
                    placeholder="Untitled page"
                    className="h-10 border-none bg-transparent px-1 font-heading text-xl shadow-none focus-visible:ring-0"
                  />
                  <span className="hidden whitespace-nowrap text-[11px] uppercase tracking-wide text-muted-foreground sm:block">
                    Auto-saved
                  </span>
                </div>

                <PageToolbar
                  mode={mode}
                  onModeChange={setMode}
                  paper={activePage.paper_type || "Lined"}
                  onPaperChange={(value) => patchPage({ paper_type: value }, { immediate: true, key: "paper" })}
                  tool={tool}
                  onToolChange={setTool}
                  color={inkColor}
                  onColorChange={setInkColor}
                  size={inkSize}
                  onSizeChange={setInkSize}
                  onUndo={undoStroke}
                  onClear={clearPage}
                />

                <div className="relative h-[440px] overflow-hidden rounded-xl border border-border/70 bg-journal-cream sm:h-[560px]">
                  {mode === "doodle" ? (
                    <DoodleCanvas
                      strokes={activePage.strokes || []}
                      onChange={(strokes) => patchPage({ strokes }, { immediate: true, key: "strokes" })}
                      tool={tool}
                      color={inkColor}
                      size={inkSize}
                      paperClass={PAPER_CLASS[activePage.paper_type] || ""}
                    />
                  ) : (
                    <>
                      <div className={`absolute inset-0 ${PAPER_CLASS[activePage.paper_type] || ""}`} />
                      <textarea
                        value={activePage.text || ""}
                        onChange={(e) => patchPage({ text: e.target.value }, { key: "text" })}
                        placeholder="Start writing, or switch to Doodle to sketch it out."
                        className="relative h-full w-full resize-none bg-transparent p-5 font-body text-[15px] leading-8 text-journal-charcoal outline-none placeholder:text-muted-foreground/60"
                      />
                    </>
                  )}
                </div>
              </div>
            </>
          ) : activeNotebook ? (
            <EmptyState
              icon={NotebookPen}
              title="This notepad is empty"
              description="Add a page to start brainstorming."
              action={
                <Button
                  onClick={() => addPage(activeNotebook.id)}
                  className="rounded-full bg-journal-sage text-white hover:bg-journal-herb"
                >
                  Add a page
                </Button>
              }
            />
          ) : (
            <EmptyState
              icon={NotebookPen}
              title="Your notepad is waiting"
              description="Start a notepad for brainstorms, doodles, or half-formed ideas, and sort them into folders to keep things tidy."
              action={
                <Button
                  onClick={() => setDialog({ open: true, notebook: null })}
                  className="rounded-full bg-journal-sage text-white hover:bg-journal-herb"
                >
                  Create a notepad
                </Button>
              }
            />
          )}
        </div>
      </div>

      <NotebookFormDialog
        open={dialog.open}
        onClose={() => setDialog({ open: false, notebook: null })}
        onSave={saveNotebook}
        notebook={dialog.notebook}
        folders={folders}
        defaultFolder={folder === "All" ? "Brainstorms" : folder}
      />

      <ConfirmDialog
        open={!!notebookToDelete}
        onClose={() => setNotebookToDelete(null)}
        onConfirm={removeNotebook}
        title="Delete this notepad?"
        description="The notepad and all of its pages will be gone for good."
      />

      <ConfirmDialog
        open={!!pageToDelete}
        onClose={() => setPageToDelete(null)}
        onConfirm={removePage}
        title="Delete this page?"
        description="This page and everything on it will be removed."
      />
    </div>
  );
}