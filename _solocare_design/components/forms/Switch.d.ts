export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  style?: React.CSSProperties;
}
/** On/off toggle switch (sage when on). */
export function Switch(props: SwitchProps): JSX.Element;
