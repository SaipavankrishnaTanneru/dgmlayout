import React from "react";
import "./Applicationtab.css";

const tabs = [
  { key: "analytics", label: "Analytics", content: "Analytics Content" },
  { key: "distribute", label: "Distribute" },
  { key: "status", label: "Application Status", content: "Application Status Content" },
];

const ApplicationTabs = () => {
  return (
    <div className="application-tabs">
      {/* Tabs Navigation */}
      <ul className="nav nav-pills mb-3 application-tabs__nav" id="app-tabs" role="tablist">
        {tabs.map((tab, index) => (
          <li className="nav-item" role="presentation" key={tab.key}>
            <button
              className={`nav-link ${index === 1 ? "active" : ""}`} // default active: Distribute
              id={`tab-${tab.key}`}
              data-bs-toggle="pill"
              data-bs-target={`#tab-pane-${tab.key}`}
              type="button"
              role="tab"
              aria-controls={`tab-pane-${tab.key}`}
              aria-selected={index === 1 ? "true" : "false"}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Tabs Content */}
      <div className="tab-content application-tabs__content" id="app-tabs-content">
        {tabs.map((tab, index) => (
          <div
            key={tab.key}
            className={`tab-pane fade ${index === 1 ? "show active" : ""}`}
            id={`tab-pane-${tab.key}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.key}`}
          >
            {tab.key === "distribute" ? (
              <>
                <div className="top-section d-flex">
                  <section className="form-section flex-fill p-3 border">
                    <h3>Application Form Section</h3>
                  </section>
                  <aside className="graph-section flex-fill p-3 border ms-3">
                    <h3>Previous Year Graph</h3>
                  </aside>
                </div>
                <section className="table-section mt-3 p-3 border">
                  <h3>Distributed Applications Table</h3>
                </section>
              </>
            ) : (
              <h4>{tab.content}</h4>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApplicationTabs;
