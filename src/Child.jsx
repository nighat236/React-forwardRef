import React, { forwardRef } from 'react';

const Child = forwardRef((props, ref) => {
  return (
    <div>
      <input type="text" ref={ref} placeholder="Enter year" />
    </div>
  );
});

export default Child;

