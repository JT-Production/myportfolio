"use client";

export function ProjectPreviewField({
  previewUrl,
  disabled,
  onChange,
}: {
  previewUrl: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <section
      aria-label="Live project preview"
      className="mb-5 rounded-xl border border-white/10 bg-[#080a0f] p-4 sm:p-5"
    >
      <label className="block text-sm font-medium text-white/85">
        Live preview URL
        <input
          type="url"
          value={previewUrl}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          placeholder="https://example.com"
          className="mt-2 min-h-11 w-full rounded-lg border border-white/10 bg-black/20 px-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-blue-200/50 disabled:cursor-not-allowed disabled:opacity-50"
        />
      </label>
      <p className="mt-2 text-xs leading-5 text-white/45">
        Optional. Add a full HTTPS URL to show a Live preview button on the
        dedicated design portfolio. Leave it empty to hide the button.
      </p>
    </section>
  );
}
