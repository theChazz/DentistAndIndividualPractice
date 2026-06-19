export interface CheckboxProps {
  label?: string;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  style?: React.CSSProperties;
}
/** Checkbox with optional label & description. */
export function Checkbox(props: CheckboxProps): JSX.Element;
