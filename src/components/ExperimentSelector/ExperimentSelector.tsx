import type { ExperimentSelectorProps } from '../../../types';
import "./ExperimentSelector.css"

export const ExperimentSelector = (props: ExperimentSelectorProps) => {
  return (
    <div className="experiment-checkboxes-block checkboxes-block">
    <ul className='checkboxes-block__list'>
      {props.experimentIds.map((id: string) => (
        <li key={id} className='checkboxes-block__item'>
          <label>
            <input
              type="checkbox"
              checked={props.selectedIds.includes(id)}
              onChange={() => props.onToggle(id)}
            />
            {id}
          </label>
        </li>
      ))}
    </ul>
    </div>
  );
};
