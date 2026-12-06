"use client";

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export default function TeluguToggle({ checked, onChange }: Props) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3 text-sm font-semibold">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-cyan-500"
      />
      Include Telugu explanation (తెలుగు)
    </label>
  );
}
