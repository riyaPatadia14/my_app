import React from 'react';

export type LabelProps = {
  value: string;
  title?: string;
};

export const Label: React.FC<LabelProps> = ({ value, title }) => {

  return (
    <input
      title={title ?? value}
      value={value}
      readOnly={true}
      className="form-control"
    />
  );
}
