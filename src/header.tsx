interface IHeaderProps {
  isDark: boolean;
  onToggle: () => void;
}

export default function Header({ isDark, onToggle }: IHeaderProps) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10 lg:px-0">
      <div className="grid h-10 w-10 place-items-start rounded-sm pl-1 bg-orange text-sm font-black text-white">
        TM
      </div>

      <div className="flex items-center gap-5">
        <button className="rounded-lg bg-light-blue px-4 py-5 text-sm font-bold uppercase tracking-wide text-navy transition hover:bg-navy hover:text-white md:px-6 dark:bg-white dark:text-[#0D1136] dark:hover:bg-orange">
          Pre-order now
        </button>

        <label
          htmlFor="theme-toggle"
          className="relative inline-flex h-7 w-14 cursor-pointer items-center"
          title="Toggle dark mode"
        >
          <input
            id="theme-toggle"
            type="checkbox"
            checked={isDark}
            onChange={onToggle}
            className="peer sr-only"
          />

          <span className="absolute inset-0 rounded-full bg-light-blue transition-colors duration-300 peer-checked:bg-orange dark:bg-slate-700" />

          <span className="absolute left-1 h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-300 peer-checked:translate-x-7" />
        </label>
      </div>
    </header>
  );
}
