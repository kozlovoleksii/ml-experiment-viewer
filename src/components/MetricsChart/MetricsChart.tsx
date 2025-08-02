import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { CsvRow } from '../../../types';
import "./MetricsChart.css";

interface MetricsChartProps {
  data: CsvRow[];
  selectedIds: string[];
}

const getColorByExperiment = (id: string): string => {
  const colors: Record<string, string> = {
    exp_1: '#8884d8',
    exp_2: '#82ca9d',
    exp_3: '#ffc658',
    exp_4: '#ff7300',
    exp_5: '#a4de6c',
  };
  return colors[id] || '#ccc';
};

export const MetricsChart = ({ data, selectedIds }: MetricsChartProps) => {
  const filtered = data.filter((row) => selectedIds.includes(row.experiment_id));
  const metrics = Array.from(new Set(filtered.map((row) => row.metric_name)));

  return (
    <div className="charts-container">
      {metrics.map((metric) => {
        const stepMap = new Map<number, Record<string, any>>();

        filtered
          .filter((row) => row.metric_name === metric)
          .forEach((row) => {
            const step = +row.step;
            if (!stepMap.has(step)) {
              stepMap.set(step, { step });
            }
            stepMap.get(step)![row.experiment_id] = +row.value;
          });

        const chartData = Array.from(stepMap.values()).slice(0, 500);

        return (
          <div key={metric} className="chart-wrapper">
            <h4>{metric}</h4>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid stroke="#ccc" />
                <XAxis dataKey="step" />
                <YAxis />
                <Tooltip />
                <Legend />
                {selectedIds.map((id) => (
                  <Line
                    key={id}
                    type="monotone"
                    dataKey={id}
                    name={id}
                    stroke={getColorByExperiment(id)}
                    dot={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        );
      })}
    </div>
  );
};
