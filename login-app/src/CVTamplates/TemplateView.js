import React, { useRef } from "react";
import CVTemplate2 from "./CVTemplate2";
import CVTemplate1 from "./CVTemplate1";
import CVTemplate3 from "./CVTemplate3";
import CVTemplate4 from "./CVTemplate4";
import CVTemplate5 from "./CVSectionSelector";
import CVTemplate6 from "./CVTemplate";
import "./styles/TemplateView.css";
import html2pdf from "html2pdf.js";

const TemplateView = ({ openTemplate, setOpenTemplate, cvData }) => {
  const templateRef = useRef();

  const renderForms = () => {
    if (openTemplate === "template0") {
      return <CVTemplate1 cvData={cvData} />;
    } else if (openTemplate === "template1") {
      return <CVTemplate2 cvData={cvData} />;
    } else if (openTemplate === "template2") {
      return <CVTemplate3 cvData={cvData} />;
    } else if (openTemplate === "template3") {
      return <CVTemplate4 cvData={cvData} />;
    } else if (openTemplate === "template4") {
      return <CVTemplate5 cvData={cvData} />;
    } else if (openTemplate === "template5") {
      return <CVTemplate6 cvData={cvData} />;
    }
  };

  const handleDownload = () => {
    const element = templateRef.current;

    const options = {
      margin: [0, 0, 0, 0], // no extra margins
      filename: "My_CV.pdf",
      image: { type: "jpeg", quality: 1 },
      html2canvas: { scale: 2, useCORS: true, scrollY: 0 }, // capture full element
      jsPDF: { unit: "pt", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(options).from(element).save();
  };

  return (
    <>
      {openTemplate && (
        <div className="tf-form-popup-overlay">
          <div className="tf-form-popup">
            <div className="tf-form-popup-header">
              <button
                className="tfm-close-button"
                onClick={() => setOpenTemplate(null)}
              >
                X
              </button>
            </div>

            {/* ✅ Keep scroll for UI, but also keep hidden full template for PDF */}
            <div className="tf-form-popup-form">
              <div ref={templateRef} id="resume-to-download">
                {renderForms()}
              </div>
            </div>

            <button
              className="tf-form-popup-download-button"
              onClick={handleDownload}
            >
              Download
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default TemplateView;
