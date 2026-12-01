import { useRef } from 'react';

/* ============================================================
   TerminalInput — the prompt line.

   The caret here is the browser's OWN caret, not a decoration.
   `caret-shape: block` makes the browser draw it as a solid
   block instead of a thin bar, so it reads as a real terminal
   cursor — and because it is the native caret, it sits at the
   true insertion point, blinks natively, and behaves correctly
   for selection, IME composition, autofill, and password
   managers. Nothing is mirrored or hidden.

   Browsers without `caret-shape` support fall back to the
   normal bar caret, which is still the real cursor.
   ============================================================ */

type TerminalInputProps = {
  value: string;
  onChange: (value: string) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  ariaLabel?: string;
  /** Typography applied to the input. */
  textClassName?: string;
  /** Optional ref to the underlying <input>. */
  inputRef?: React.RefObject<HTMLInputElement>;
};

const TerminalInput: React.FC<TerminalInputProps> = ({
  value,
  onChange,
  onKeyDown,
  placeholder,
  disabled,
  id,
  ariaLabel,
  textClassName = 'font-mono text-[13px] leading-relaxed',
  inputRef,
}) => {
  const localRef = useRef<HTMLInputElement>(null);
  const ref = inputRef ?? localRef;

  return (
    <input
      ref={ref}
      id={id}
      type="text"
      value={value}
      disabled={disabled}
      spellCheck={false}
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="off"
      aria-label={ariaLabel}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={onKeyDown}
      className={`tty-prompt-input block w-full min-w-0 bg-transparent font-mono text-text caret-accent outline-none placeholder:text-textSubtle/60 disabled:opacity-40 ${textClassName}`}
    />
  );
};

export default TerminalInput;
