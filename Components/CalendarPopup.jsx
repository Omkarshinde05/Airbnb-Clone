import React, { useState } from "react";
import "react-date-range/dist/styles.css"; // main css file
import "react-date-range/dist/theme/default.css"; // theme css file
import { DateRangePicker } from "react-date-range";

function CalendarPopup({ onClose, handledateData }) {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());

  // When date range is changed
  const handleSelect = (ranges) => {
    setStartDate(ranges.selection.startDate);
    setEndDate(ranges.selection.endDate);
  };

  // Selected range object
  const selectionRange = {
    startDate,
    endDate,
    key: "selection",
  };

  // When user clicks Apply
  const handleApply = () => {
   
      handledateData(startDate, endDate); // send dates to parent
    
    onClose(); // close popup
  };

  return (
    <div className="flex items-center justify-center bg-white min-h-screen mt-9">
      <div className="scale-110">
        <DateRangePicker
          ranges={[selectionRange]}
          onChange={handleSelect}
          minDate={new Date()}
          rangeColors={["#FD5B61"]}
        />
        <div className="flex justify-center mt-4 gap-4">
          <button
            className="bg-red-500 text-white px-6 py-2 rounded-full hover:bg-red-600 transition"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="bg-green-500 text-white px-6 py-2 rounded-full hover:bg-green-600 transition"
            onClick={handleApply}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}

export default CalendarPopup;
