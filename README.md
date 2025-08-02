# ML Experiment Viewer

A simple React + TypeScript project that allows you to upload a CSV file with multiple experiment logs and visualize the metrics using charts.

## Features

- Upload and parse CSV logs with experiment data
- View and select experiments using custom-styled checkboxes
- Display experiment metrics using Recharts
- Responsive design for desktop and mobile
- Organized folder structure for components and styles

## Technologies Used

- React + TypeScript
- Vite
- Recharts
- Custom CSS Modules

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

### Lint and format code

```bash
npm run lint
npm run format
```

## Project Structure

```
src/
├
├── components/                # Reusable UI components
│   ├── UploadCsv/             # Upload component and styles
│   ├── ExperimentSelector/    # Checkbox block component and styles
│   └── MetricsChart/          # Metrics chart component and styles
├── App.tsx                    # Main app entry point
├── index.css                  # Global styles
└── main.tsx                   # Vite entry point
```

## Notes

- CSV files must contain columns like `experiment`, `metric_1`, `metric_2`, etc.
- The chart area is responsive and adapts to screen size.
