import React from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

import data from "../data/assessment_data.json";

//  Register modules AFTER all imports
ModuleRegistry.registerModules([AllCommunityModule]);

const EmployeeGrid = () => {
  const columnDefs = [
    { field: "id", width: 80 },
    { field: "firstName" },
    { field: "lastName" },
    { field: "department" },
    { field: "position" },
    {
      field: "salary",
      valueFormatter: p => `$${p.value.toLocaleString()}`
    },
    { field: "location" },
    {
      field: "isActive",
      headerName: "Status",
      cellRenderer: p => (p.value ? "Active" : "Inactive")
    }
  ];

  return (
    <div
      className="ag-theme-alpine"
      style={{ height: "500px", width: "100%" }}
    >
      <AgGridReact
        rowData={data.employees}
        columnDefs={columnDefs}
        defaultColDef={{
          sortable: true,
          filter: true,
          resizable: true
        }}
        pagination={true}
        paginationPageSize={10}
      />
    </div>
  );
};

export default EmployeeGrid;
