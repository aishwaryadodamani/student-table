import React from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const ExcelDownload = ({ students }) => {

  const downloadExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(students);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const blob = new Blob([excelBuffer]);

    saveAs(blob, "students.xlsx");
  };

  return (
    <button
      onClick={downloadExcel}
      className="bg-green-500 text-white px-4 py-2 rounded mb-6"
    >
      Download Excel
    </button>
  );
};

export default ExcelDownload;