import type { ChangeEventHandler } from "react";
import { Check } from "lucide-react";

type CustomCheckboxProps = {
  label: string;
  name: string;
  checked: boolean;
  onChange: ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
};

const CustomCheckbox = ({
  label,
  name,
  checked,
  onChange,
  disabled = false,
}: CustomCheckboxProps) => {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-2 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60">
      <input
        type="checkbox"
        name={name}
        value={label}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="peer sr-only"
      />

      <span
        aria-hidden="true"
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 ${
          checked
            ? "border-primary bg-primary text-text-primary-dark"
            : "border-border-primary bg-background-primary"
        }`}
      >
        {checked && <Check size={14} strokeWidth={3} />}
      </span>

      <span className="body-text text-text-primary">{label}</span>
    </label>
  );
};

export default CustomCheckbox;