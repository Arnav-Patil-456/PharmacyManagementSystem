import { useEffect, useState } from "react";
import { Plus, RefreshCw, Search, Trash2 } from "lucide-react";
import {
  categoryAPI,
  supplierAPI,
  customerAPI,
} from "./services/api";

const modules = {
  Categories: {
    api: categoryAPI,
    fields: [
      { name: "name", label: "Category Name", required: true },
      { name: "description", label: "Description" },
    ],
    columns: ["name", "description"],
  },
  Suppliers: {
    api: supplierAPI,
    fields: [
      { name: "name", label: "Supplier Name", required: true },
      { name: "contactPerson", label: "Contact Person" },
      { name: "phone", label: "Phone" },
      { name: "email", label: "Email", type: "email" },
      { name: "address", label: "Address" },
    ],
    columns: ["name", "contactPerson", "phone", "email", "address"],
  },
  Customers: {
    api: customerAPI,
    fields: [
      { name: "name", label: "Customer Name", required: true },
      { name: "phone", label: "Phone" },
      { name: "email", label: "Email", type: "email" },
      { name: "address", label: "Address" },
    ],
    columns: ["name", "phone", "email", "address"],
  },
};

export default function Management({ moduleName }) {
  const config = modules[moduleName];

  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadRecords() {
    setLoading(true);
    setError("");

    try {
      const response = await config.api.getAll();
      setRecords(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          `Unable to load ${moduleName.toLowerCase()}. Check that Spring Boot is running.`
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setRecords([]);
    setForm({});
    setSearch("");
    setShowForm(false);
    setSuccess("");
    loadRecords();
  }, [moduleName]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await config.api.create(form);
      setForm({});
      setShowForm(false);
      setSuccess(`${moduleName.slice(0, -1)} added successfully.`);
      await loadRecords();
    } catch (err) {
      setError(
        err.response?.data?.error ||
          Object.values(err.response?.data || {}).join(", ") ||
          `Unable to save ${moduleName.toLowerCase()}.`
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(record) {
    if (!window.confirm(`Delete this ${moduleName.slice(0, -1).toLowerCase()}?`)) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      await config.api.delete(record.id);
      setSuccess("Record deleted successfully.");
      await loadRecords();
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Could not delete this record. It may be linked to another record."
      );
    }
  }

  const filteredRecords = records.filter((record) =>
    config.columns
      .map((column) => record[column] ?? "")
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const labels = {
    name: "Name",
    description: "Description",
    contactPerson: "Contact Person",
    phone: "Phone",
    email: "Email",
    address: "Address",
  };

  return (
    <>
      <div className="welcome">
        <div>
          <h2>{moduleName}</h2>
          <p>Manage your pharmacy {moduleName.toLowerCase()} records.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setForm({});
            setShowForm(!showForm);
            setError("");
            setSuccess("");
          }}
        >
          <Plus size={18} />
          Add {moduleName.slice(0, -1)}
        </button>
      </div>

      {error && (
        <div className="message error-message">
          <span>{error}</span>
          <button onClick={() => setError("")}>×</button>
        </div>
      )}

      {success && (
        <div className="message success-message">
          <span>{success}</span>
          <button onClick={() => setSuccess("")}>×</button>
        </div>
      )}

      {showForm && (
        <form className="panel medicine-form" onSubmit={handleSubmit}>
          <h3>Add {moduleName.slice(0, -1)}</h3>

          <div className="form-grid">
            {config.fields.map((field) => (
              <label key={field.name}>
                {field.label}
                <input
                  type={field.type || "text"}
                  required={Boolean(field.required)}
                  value={form[field.name] || ""}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      [field.name]: event.target.value,
                    })
                  }
                />
              </label>
            ))}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Record"}
            </button>
          </div>
        </form>
      )}

      <section className="panel inventory-panel">
        <div className="table-toolbar">
          <div>
            <h3>All {moduleName}</h3>
            <p>{records.length} records</p>
          </div>

          <div className="search-box">
            <Search size={17} />
            <input
              placeholder={`Search ${moduleName.toLowerCase()}...`}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <button
            className="secondary-button"
            onClick={loadRecords}
          >
            <RefreshCw size={15} /> Refresh
          </button>
        </div>

        {loading ? (
          <p className="empty-state">Loading records...</p>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  {config.columns.map((column) => (
                    <th key={column}>{labels[column]}</th>
                  ))}
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id}>
                    <td>{record.id}</td>
                    {config.columns.map((column) => (
                      <td key={column}>{record[column] || "—"}</td>
                    ))}
                    <td>
                      <button
                        className="delete-button"
                        title="Delete record"
                        onClick={() => handleDelete(record)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredRecords.length === 0 && (
                  <tr>
                    <td
                      colSpan={config.columns.length + 2}
                      className="empty-state"
                    >
                      No records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}