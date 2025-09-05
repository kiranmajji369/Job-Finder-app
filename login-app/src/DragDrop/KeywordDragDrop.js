import React, { useState } from "react";
import "./KeywordDragDrop.css";

const KeywordDragDrop = () => {
  const [unmatched, setUnmatched] = useState([
    "JavaScript",
    "React",
    "Node.js",
    "SQL",
    "CSS",
  ]);
  const [matched, setMatched] = useState([]);

  const handleDragStart = (e, keyword) => {
    e.dataTransfer.setData("keyword", keyword);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const keyword = e.dataTransfer.getData("keyword");

    if (keyword && unmatched.includes(keyword)) {
      setUnmatched(unmatched.filter((item) => item !== keyword));
      setMatched([...matched, keyword]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="container">
      <div className="box unmatched">
        <h3>Unmatched Keywords</h3>
        {unmatched.map((keyword, index) => (
          <div
            key={index}
            className="keyword"
            draggable
            onDragStart={(e) => handleDragStart(e, keyword)}
          >
            {keyword}
          </div>
        ))}
      </div>

      <div
        className="box matched"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <h3>Matched Keywords</h3>
        {matched.map((keyword, index) => (
          <div key={index} className="keyword matched-item">
            {keyword}
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeywordDragDrop;
