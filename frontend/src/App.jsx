import { useEffect, useState } from "react";
import {
  LayoutDashboard, Pill, Package, Users, Truck,
  ShoppingCart, Receipt, ChartNoAxesCombined,
  Menu, Search, Bell, Plus, TrendingUp,
  AlertTriangle, IndianRupee, ChevronRight, Trash2,
  RefreshCw, X
} from "lucide-react";

import { medicineAPI } from "./services/api";
import "./App.css";
import Management from "./Management";

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Medicines", icon: Pill },
  { label: "Categories", icon: Package },
  { label: "Suppliers", icon: Truck },
  { label: "Customers", icon: Users },
  { label: "Purchases", icon: ShoppingCart },
  { label: "Sales & Billing", icon: Receipt },
  { label: "Reports", icon: ChartNoAxesCombined },
];

const emptyForm = {
  medicineName: "",
  genericName: "",
  manufacturer: "",
  batchNumber: "",
  expiryDate: "",
  purchasePrice: "",
  sellingPrice: "",
  quantity: "0",
  reorderLevel: "10",
};

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  async function loadMedicines() {
    setLoading(true);
    setError("");

    try {
      const response = await medicineAPI.getAll();
      setMedicines(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not load medicines. Check that Spring Boot is running on port 8080."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMedicines();
  }, []);

  const lowStock = medicines.filter(
    (m) => Number(m.quantity) > 0 &&
      Number(m.quantity) <= Number(m.reorderLevel ?? 10)
  ).length;

  const outOfStock = medicines.filter(
    (m) => Number(m.quantity) === 0
  ).length;

  const inventoryValue = medicines.reduce(
    (total, m) =>
      total + Number(m.quantity || 0) * Number(m.purchasePrice || 0),
    0
  );

  const filteredMedicines = medicines.filter((m) =>
    [
      m.medicineName,
      m.genericName,
      m.manufacturer,
      m.batchNumber,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  async function addMedicine(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    const payload = {
      ...form,
      purchasePrice: Number(form.purchasePrice),
      sellingPrice: Number(form.sellingPrice),
      quantity: Number(form.quantity),
      reorderLevel: Number(form.reorderLevel),
    };

    try {
      await medicineAPI.create(payload);
      setForm(emptyForm);
      setShowForm(false);
      setSuccess("Medicine added successfully.");
      await loadMedicines();
    } catch (err) {
      setError(
        typeof err.response?.data === "string"
          ? err.response.data
          : err.response?.data?.error ||
            Object.values(err.response?.data || {}).join(", ") ||
            "Failed to add medicine. Check the required fields."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteMedicine(medicine) {
    const confirmed = window.confirm(
      `Delete ${medicine.medicineName}?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await medicineAPI.delete(medicine.id);
      setSuccess("Medicine deleted successfully.");
      await loadMedicines();
    } catch (err) {
      setError(
        err.response?.data?.error ||
        "Could not delete medicine."
      );
    }
  }

  function money(value) {
    return "₹" + Number(value || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function statusFor(medicine) {
    const quantity = Number(medicine.quantity || 0);
    const reorderLevel = Number(medicine.reorderLevel ?? 10);

    if (quantity === 0) return "Out of Stock";
    if (quantity <= reorderLevel) return "Low Stock";
    return "In Stock";
  }

  function renderMedicineTable(rows) {
    return (
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Medicine</th>
              <th>Batch No.</th>
              <th>Expiry Date</th>
              <th>Stock</th>
              <th>Selling Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((medicine) => (
              <tr key={medicine.id}>
                <td>
                  <strong>{medicine.medicineName}</strong>
                  <span className="cell-subtitle">
                    {medicine.genericName || medicine.manufacturer || "Medicine"}
                  </span>
                </td>
                <td>{medicine.batchNumber || "—"}</td>
                <td>{medicine.expiryDate || "—"}</td>
                <td>{medicine.quantity ?? 0} units</td>
                <td>{money(medicine.sellingPrice)}</td>
                <td><StatusBadge status={statusFor(medicine)} /></td>
                <td>
                  <button
                    className="delete-button"
                    title="Delete medicine"
                    onClick={() => deleteMedicine(medicine)}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}

            {rows.length === 0 && (
              <tr>
                <td colSpan="7" className="empty-state">
                  {search ? "No matching medicines found." : "No medicines in the database."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }

  function renderAddMedicineForm() {
    return (
      <form className="panel medicine-form" onSubmit={addMedicine}>
        <div className="panel-heading form-heading">
          <div>
            <h3>Add New Medicine</h3>
            <p>Enter the medicine details below.</p>
          </div>
          <button
            type="button"
            className="icon-button"
            onClick={() => setShowForm(false)}
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        </div>

        <div className="form-grid">
          <label>
            Medicine Name
            <input
              required
              value={form.medicineName}
              onChange={(e) => setForm({ ...form, medicineName: e.target.value })}
            />
          </label>

          <label>
            Generic Name
            <input
              required
              value={form.genericName}
              onChange={(e) => setForm({ ...form, genericName: e.target.value })}
            />
          </label>

          <label>
            Manufacturer
            <input
              required
              value={form.manufacturer}
              onChange={(e) => setForm({ ...form, manufacturer: e.target.value })}
            />
          </label>

          <label>
            Batch Number
            <input
              required
              value={form.batchNumber}
              onChange={(e) => setForm({ ...form, batchNumber: e.target.value })}
            />
          </label>

          <label>
            Expiry Date
            <input
              required
              type="date"
              min={new Date().toLocaleDateString("en-CA")}
              value={form.expiryDate}
              onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
            />
          </label>

          <label>
            Purchase Price (₹)
            <input
              required
              type="number"
              min="0.01"
              step="0.01"
              value={form.purchasePrice}
              onChange={(e) => setForm({ ...form, purchasePrice: e.target.value })}
            />
          </label>

          <label>
            Selling Price (₹)
            <input
              required
              type="number"
              min="0.01"
              step="0.01"
              value={form.sellingPrice}
              onChange={(e) => setForm({ ...form, sellingPrice: e.target.value })}
            />
          </label>

          <label>
            Initial Quantity
            <input
              required
              type="number"
              min="0"
              step="1"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            />
          </label>

          <label>
            Reorder Level
            <input
              required
              type="number"
              min="0"
              step="1"
              value={form.reorderLevel}
              onChange={(e) => setForm({ ...form, reorderLevel: e.target.value })}
            />
          </label>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={() => setShowForm(false)}
          >
            Cancel
          </button>

          <button type="submit" className="primary-button" disabled={saving}>
            {saving ? "Saving..." : "Save Medicine"}
          </button>
        </div>
      </form>
    );
  }

  function renderDashboard() {
    return (
      <>
        <div className="welcome">
          <div>
            <h2>Pharmacy Dashboard</h2>
            <p>Your live medicine inventory at a glance.</p>
          </div>
          <button
            className="primary-button"
            onClick={() => {
              setActivePage("Medicines");
              setShowForm(true);
            }}
          >
            <Plus size={18} /> Add Medicine
          </button>
        </div>

        <div className="stats-grid">
          <StatCard
            title="Total Medicines"
            value={medicines.length}
            icon={Pill}
            color="blue"
            note="Database records"
          />
          <StatCard
            title="Low Stock Items"
            value={lowStock}
            icon={AlertTriangle}
            color="orange"
            note="Need restocking"
          />
          <StatCard
            title="Out of Stock"
            value={outOfStock}
            icon={Package}
            color="red"
            note="Unavailable items"
          />
          <StatCard
            title="Inventory Value"
            value={money(inventoryValue)}
            icon={IndianRupee}
            color="green"
            note="Purchase-price valuation"
          />
        </div>

        <section className="panel inventory-panel">
          <div className="panel-heading">
            <div>
              <h3>Medicine Inventory</h3>
              <p>Latest records from your database</p>
            </div>
            <button
              className="text-button"
              onClick={() => setActivePage("Medicines")}
            >
              View all <ChevronRight size={16} />
            </button>
          </div>

          {loading ? (
            <p className="empty-state">Loading medicines...</p>
          ) : (
            renderMedicineTable(medicines.slice(0, 5))
          )}
        </section>

        <section className="panel alert-panel">
          <div className="panel-heading">
            <div>
              <h3>Stock Alerts</h3>
              <p>Medicines at or below their reorder level</p>
            </div>
            <AlertTriangle className="alert-icon" size={20} />
          </div>

          {medicines.filter((m) => Number(m.quantity || 0) <= Number(m.reorderLevel ?? 10)).length === 0 ? (
            <p className="empty-state">No stock alerts.</p>
          ) : (
            medicines
              .filter((m) => Number(m.quantity || 0) <= Number(m.reorderLevel ?? 10))
              .map((m) => (
                <div className="alert-row" key={m.id}>
                  <div className="alert-medicine">
                    <span className="alert-dot" />
                    <div>
                      <strong>{m.medicineName}</strong>
                      <p>Batch: {m.batchNumber || "—"}</p>
                    </div>
                  </div>
                  <StatusBadge status={statusFor(m)} />
                </div>
              ))
          )}
        </section>
      </>
    );
  }

  function renderMedicines() {
    return (
      <>
        <div className="welcome">
          <div>
            <h2>Medicine Inventory</h2>
            <p>Add, search and remove medicines stored in MySQL.</p>
          </div>
          <button
            className="primary-button"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus size={18} /> Add Medicine
          </button>
        </div>

        {showForm && renderAddMedicineForm()}

        <section className="panel inventory-panel">
          <div className="table-toolbar">
            <div>
              <h3>All Medicines</h3>
              <p>{medicines.length} database records</p>
            </div>
            <div className="search-box">
              <Search size={17} />
              <input
                placeholder="Search medicines..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button
              className="secondary-button"
              onClick={loadMedicines}
              title="Refresh inventory"
            >
              <RefreshCw size={15} /> Refresh
            </button>
          </div>

          {loading ? (
            <p className="empty-state">Loading medicines...</p>
          ) : (
            renderMedicineTable(filteredMedicines)
          )}
        </section>
      </>
    );
  }

  function renderOtherPage() {
    const descriptions = {
      Categories: "Organize your medicines by category.",
      Suppliers: "Manage pharmaceutical suppliers.",
      Customers: "Maintain customer records.",
      Purchases: "Record purchases and incoming stock.",
      "Sales & Billing": "Create customer bills and record medicine sales.",
      Reports: "Review inventory and business reports.",
    };

    return (
      <section className="panel coming-soon">
        <div className="coming-icon"><Package size={30} /></div>
        <h3>{activePage}</h3>
        <p>{descriptions[activePage]}</p>
        <span>This module will be connected to its backend API next.</span>
      </section>
    );
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Pill size={25} /></div>
          <div>
            <h1>PharmaCare</h1>
            <span>Management System</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {navigation.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${activePage === label ? "active" : ""}`}
              onClick={() => {
                setActivePage(label);
                setSidebarOpen(false);
                setError("");
                setSuccess("");
              }}
            >
              <Icon size={19} />
              <span>{label}</span>
              {label === "Medicines" && <span className="nav-count">{medicines.length}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="avatar">PC</div>
          <div>
            <strong>Pharmacy Admin</strong>
            <span>Administrator</span>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle menu"
          >
            <Menu />
          </button>

          <div className="breadcrumb">
            Workspace <ChevronRight size={15} /> <strong>{activePage}</strong>
          </div>

          <div className="topbar-right">
            <div className="today">
              {new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </div>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>
            <div className="top-avatar">PA</div>
          </div>
        </header>

        <div className="page-content">
          {error && (
            <div className="message error-message">
              <span>{error}</span>
              <button onClick={() => setError("")} aria-label="Dismiss error"><X size={16} /></button>
            </div>
          )}

          {success && (
            <div className="message success-message">
              <span>{success}</span>
              <button onClick={() => setSuccess("")} aria-label="Dismiss message"><X size={16} /></button>
            </div>
          )}

          {activePage === "Dashboard" ? (
  renderDashboard()
) : activePage === "Medicines" ? (
  renderMedicines()
) : ["Categories", "Suppliers", "Customers"].includes(activePage) ? (
  <Management moduleName={activePage} />
) : (
  renderOtherPage()
)}

          <footer className="page-footer">
            PharmaCare Management System
            <span>Inventory · Billing · Operations</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color, note }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}><Icon size={22} /></div>
      <p>{title}</p>
      <div className="stat-value">{value}</div>
      <div className="stat-note"><TrendingUp size={14} /> {note}</div>
    </div>
  );
}

function StatusBadge({ status }) {
  const className =
    status === "In Stock"
      ? "status status-good"
      : status === "Low Stock"
        ? "status status-low"
        : "status status-out";

  return <span className={className}>{status}</span>;
}

export default App;