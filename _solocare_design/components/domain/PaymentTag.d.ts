export type PaymentMethod = 'medicalaid' | 'cash' | 'card' | 'eft' | 'snapscan';
export interface PaymentTagProps {
  method?: PaymentMethod;
  label?: string;
  style?: React.CSSProperties;
}
/** Payment-method tag for the SA payment mix. */
export function PaymentTag(props: PaymentTagProps): JSX.Element;
