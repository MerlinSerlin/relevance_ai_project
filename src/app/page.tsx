"use client"

import { useState } from "react";
import { DataTable } from "./home/table/data-table";
import { createColumns, Company } from "./home/table/columns";
import { tableData } from "@/table-data/table-data";

export default function Home() {
  const [data, setData] = useState<Company[]>(tableData);

  const getGradeFromScore = (score: number): "A" | "B" | "C" | "D" | "E" | "F" => {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    return "F";
  };

  const callRelevanceAPI = async (company: Company) => {
    try {
      const response = await fetch('/api/relevance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: { 
            role: "user", 
            content: `website_url: ${company.website_url}, website_linkedin_url: ${company.website_linkedin_url}` 
          },
          agent_id: "43671b1f-5d5e-4775-a07b-4efc9e58441a"
        }),
      });

      if (!response.ok) {
        console.error('Failed to call Relevance API');
      } else {
        console.log('Relevance API called successfully for company:', company.name);
      }
    } catch (error) {
      console.error('Error calling Relevance API:', error);
    }
  };

  const handleDataChange = (rowIndex: number, field: keyof Company, value: string | number) => {
    const newData = [...data];
    const originalRow = newData[rowIndex];
    const updatedRow = {
      ...originalRow,
      [field]: value,
    };

    // Auto-adjust grade when score changes
    if (field === "score" && typeof value === "number") {
      const newGrade = getGradeFromScore(value);
      updatedRow.grade = newGrade;

      // Call Relevance API if grade changed from non-A to A
      if (originalRow.grade !== "A" && newGrade === "A") {
        callRelevanceAPI(updatedRow);
      }
    }

    newData[rowIndex] = updatedRow;
    setData(newData);
  };

  const columns = createColumns(handleDataChange);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Company Ratings</h1>
      <DataTable
        columns={columns}
        data={data}
        onDataChange={setData}
      />
    </div>
  );
}
