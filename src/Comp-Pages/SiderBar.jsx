import React, { useState } from 'react';
import { RiMenuFold4Line, RiMenuFoldLine } from 'react-icons/ri';

function SiderBar() {
  const [bar, setBar] = useState(false);

  return (
    <div
      className={`fixed top-0 left-0 h-screen bg-violet-500 text-white p-4
                  transition-all duration-300 ease-in-out
                  ${bar ? 'w-60' : 'w-16'} overflow-hidden`}
    >
      <button
        onClick={() => setBar(!bar)}
        className="mb-6 text-2xl focus:outline-none"
      
      >
        {bar ? <RiMenuFold4Line /> : <RiMenuFoldLine />}
      </button>

     
      {bar ? (
        <>
          <h2 className="text-lg font-semibold mb-4">Expense Tracker</h2>
          <ul className="space-y-2 list-none p-0 m-0">
            <li className="py-2">Home</li>
            <li className="py-2">Track Expense</li>
            <li className="py-2">Graph</li>
          </ul>
        </>
      ) : (
        /* optional small icons or compact items when collapsed */
       ''
      )}
    </div>
  );
}

export default SiderBar;
