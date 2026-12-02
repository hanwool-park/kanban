import { useState } from "react";
import { Plus } from "lucide-react";

export default function AddCardForm({ onAdd }: { onAdd: (title: string, details: string) => void }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  function close() {
    setOpen(false);
    setTitle("");
    setDetails("");
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium text-muted transition hover:bg-raised hover:text-silver"
      >
        <Plus size={16} />
        Add card
      </button>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onAdd(title.trim(), details.trim());
        close();
      }}
      onKeyDown={(e) => e.key === "Escape" && close()}
      className="space-y-2 rounded-xl bg-raised p-3 ring-1 ring-line"
    >
      <input
        autoFocus
        aria-label="Card title"
        placeholder="Card title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-md border border-line bg-canvas px-2.5 py-1.5 text-sm text-silver outline-none placeholder:text-muted focus:border-silver/60 focus:ring-2 focus:ring-silver/20"
      />
      <textarea
        aria-label="Card details"
        placeholder="Details"
        rows={3}
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        className="w-full resize-none rounded-md border border-line bg-canvas px-2.5 py-1.5 text-sm text-silver outline-none placeholder:text-muted focus:border-silver/60 focus:ring-2 focus:ring-silver/20"
      />
      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={!title.trim()}
          className="rounded-md bg-crimson px-3 py-1.5 text-sm font-medium text-white transition hover:bg-crimson/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Add card
        </button>
        <button
          type="button"
          onClick={close}
          className="rounded-md px-3 py-1.5 text-sm font-medium text-muted transition hover:text-silver"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
