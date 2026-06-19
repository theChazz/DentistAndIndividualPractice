export type AppointmentStatus = 'confirmed' | 'pending' | 'walkin' | 'arrived' | 'inchair' | 'completed' | 'cancelled' | 'noshow';
export interface StatusPillProps {
  status?: AppointmentStatus;
  style?: React.CSSProperties;
}
/** Appointment / queue status pill (SoloCare workflow states). */
export function StatusPill(props: StatusPillProps): JSX.Element;
