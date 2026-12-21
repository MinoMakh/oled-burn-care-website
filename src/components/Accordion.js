import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

// One question with an answer that opens below it. The answer stays in the page while closed
// (collapsed to zero height), so search engines and in-page search still find it.
const Accordion = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="border-b border-line">
      <h3 className="m-0">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={`${id}-answer`}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-medium text-white"
        >
          {question}
          <ChevronDown
            aria-hidden="true"
            className={`h-5 w-5 flex-none text-faint transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </h3>
      <div
        id={`${id}-answer`}
        className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <p className="max-w-[65ch] pb-6 text-dim">{answer}</p>
        </div>
      </div>
    </div>
  );
};

export default Accordion;
