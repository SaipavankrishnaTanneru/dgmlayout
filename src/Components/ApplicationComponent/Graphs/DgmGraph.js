import React from "react";
import GraphWidget from "../../../widgets/GraphsWidgets/GraphWidget";
import AccordionWidget from "../../../widgets/AccordionWidget/AccordionWidget";
import dgmIcon from "../../../Asserts/Graphs/Paper.svg";
import "./DgmGraph.css";

const DgmGraph = () => {
  const dgmData = {
    labels: ["2017-2018", "2019-2020", "2021-2022","2023-2024"],
    issued: [140, 200, 160,180],
    sold: [220, 210, 180,210],
  };

  const formattedData = dgmData.labels.map((year, idx) => ({
    year,
    Issued: dgmData.issued[idx],
    Sold: dgmData.sold[idx],
  }));

  const bars = [
    { dataKey: "Issued", color: "#0000ff" },
    { dataKey: "Sold", color: "#ffa500" },
  ];

  return (
    <AccordionWidget
      id="dgm-graph"
      className="dgm-accordion"
      title={
        <div className="dgm-header">
          <img src={dgmIcon} alt="DGM Icon" className="dgm-header-icon" />
          <span className="dgm-header-title">DGM Graph</span>
        </div>
      }
    >
      <GraphWidget data={formattedData} bars={bars} />
    </AccordionWidget>
  );
};

export default DgmGraph;
