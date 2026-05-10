export interface PeriodicElement {
  key: string;
  label: string;
  type?: string;
  transform?: (row: any) => any;
}
export interface action {
  name: string;
  icon: string;
}
