import { useState, type ChangeEvent } from 'react';
import type { CsvRow } from '../../../types';
import Papa, { type ParseResult } from 'papaparse';
import { ExperimentSelector } from '../ExperimentSelector/ExperimentSelector';
import { MetricsChart } from '../MetricsChart/MetricsChart';

export const UploadCsv = () => {
  const [experimentIds, setExperimentIds] = useState<string[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [parsedData, setParsedData] = useState<CsvRow[]>([]);

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result: ParseResult<CsvRow>) => {
        const data = result.data;
        const allIds = data.map((row) => row.experiment_id);
        const uniqIds = [...new Set(allIds)];

        setParsedData(data);
        setExperimentIds(uniqIds);
      },
    });
  };

  const handleCheckboxChange = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="project-container">
      <div className="upload-block">
        <h2>Upload experiment CSV</h2>
        <input type="file" accept=".csv" onChange={handleFileUpload} />

        {experimentIds.length > 0 && (
          <div className="experiment-list-block">
            <h3>Experiments:</h3>
            <ul className="experiment-list">
              {experimentIds.map((id) => (
                <li key={id}>{id}</li>
              ))}
            </ul>
          </div>
        )}

        <ExperimentSelector
          experimentIds={experimentIds}
          selectedIds={selectedIds}
          onToggle={handleCheckboxChange}
        />

        {selectedIds.length > 0 && parsedData.length > 0 && (
          <div className="metricsChartBlock">
            <MetricsChart data={parsedData} selectedIds={selectedIds} />
          </div>
        )}
      </div>
    </div>
  );
};
