export interface CsvRow {
  experiment_id: string;
  metric_name: string;
  step: string;
  value: string;
}

export interface ExperimentSelectorProps {
  experimentIds: string[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}
