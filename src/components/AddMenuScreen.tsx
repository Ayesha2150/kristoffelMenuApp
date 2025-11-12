import React, { useState } from "react";
import { MenuItem } from "../App";

interface AddMenuScreenProps {
  menuItems: MenuItem[];
  onAddItem: (item: Omit<MenuItem, "id">) => void;
  onRemoveItem: (id: string) => void;
  onBack: () => void;
}

const AddMenuScreen: React.FC<AddMenuScreenProps> = ({
  menuItems,
  onAddItem,
  onRemoveItem,
  onBack
}) => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    course: "Starters",
    price: ""
  });

  const [itemToDelete, setItemToDelete] = useState<MenuItem | null>(null);

  const courses = ["Starters", "Mains", "Desserts"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) return;

    onAddItem({
      name: form.name,
      description: form.description,
      course: form.course,
      price: parseFloat(form.price)
    });

    setForm({
      name: "",
      description: "",
      course: "Starters",
      price: ""
    });
  };

  const confirmDelete = (item: MenuItem) => {
    setItemToDelete(item);
  };

  const handleDelete = () => {
    if (itemToDelete) {
      onRemoveItem(itemToDelete.id);
      setItemToDelete(null);
    }
  };

  const cancelDelete = () => {
    setItemToDelete(null);
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <button onClick={onBack} style={styles.backButton}>
            ← Back
          </button>
          <h1 style={styles.title}>Menu Management</h1>
          <div style={styles.itemCountBadge}>
            {menuItems.length} {menuItems.length === 1 ? 'Item' : 'Items'}
          </div>
        </div>
      </div>

      <div style={styles.content}>
        {/* Add Form Section */}
        <div style={styles.formSection}>
          <div style={styles.formContainer}>
            <h2 style={styles.sectionTitle}>Add New Dish</h2>
            <p style={styles.sectionSubtitle}>Create exquisite menu items</p>
            
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Dish Name</label>
                <input
                  type="text"
                  placeholder="Enter dish name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Description</label>
                <textarea
                  placeholder="Describe the dish, ingredients, and preparation"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  style={styles.textarea}
                  rows={3}
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Course</label>
                <select
                  value={form.course}
                  onChange={(e) => setForm({ ...form, course: e.target.value })}
                  style={styles.select}
                >
                  {courses.map(course => (
                    <option key={course} value={course}>{course}</option>
                  ))}
                </select>
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Price (R)</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  style={styles.input}
                  step="0.01"
                  min="0"
                  required
                />
              </div>

              <button type="submit" style={styles.submitButton}>
                Add to Menu
              </button>
            </form>
          </div>
        </div>

        {/* Menu Items List */}
        <div style={styles.listSection}>
          <div style={styles.listContainer}>
            <div style={styles.listHeader}>
              <h2 style={styles.sectionTitle}>Current Menu</h2>
              <div style={styles.listStats}>
                {menuItems.length} {menuItems.length === 1 ? 'Item' : 'Items'} Total
              </div>
            </div>

            {menuItems.length === 0 ? (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>
                  <div style={styles.emptyIconCircle}>
                    <div style={styles.utensilIcon}>
                      <div style={styles.forkLine}></div>
                      <div style={styles.knifeLine}></div>
                    </div>
                  </div>
                </div>
                <h3 style={styles.emptyTitle}>No Menu Items</h3>
                <p style={styles.emptyText}>Start by adding your first dish</p>
              </div>
            ) : (
              <div style={styles.itemsList}>
                {menuItems.map(item => (
                  <div key={item.id} style={styles.itemCard}>
                    <div style={styles.itemHeader}>
                      <div style={styles.itemMainInfo}>
                        <h3 style={styles.itemName}>{item.name}</h3>
                        <span style={{
                          ...styles.courseBadge,
                          ...(item.course === "Starters" ? styles.startersBadge : 
                               item.course === "Mains" ? styles.mainsBadge : 
                               styles.dessertsBadge)
                        }}>
                          {item.course}
                        </span>
                      </div>
                      <div style={styles.itemActions}>
                        <span style={styles.itemPrice}>R{item.price.toFixed(2)}</span>
                        <button
                          onClick={() => confirmDelete(item)}
                          style={styles.deleteButton}
                          title="Remove item"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                    <p style={styles.itemDescription}>{item.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {itemToDelete && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>Confirm Delete</h3>
            <p style={styles.modalText}>Are you sure you want to delete "{itemToDelete.name}"?</p>
            <div style={styles.modalActions}>
              <button style={styles.cancelButton} onClick={cancelDelete}>
                Cancel
              </button>
              <button style={styles.confirmDeleteButton} onClick={handleDelete}>
                Delete Item
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f8f6ff",
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    width: "100%",
    overflowX: "hidden"
  },
  header: {
    background: "linear-gradient(135deg, #800000 0%, #600000 100%)",
    color: "white",
    padding: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100,
    width: "100%",
    boxSizing: "border-box"
  },
  headerContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "15px",
    textAlign: "center",
    width: "100%"
  },
  backButton: {
    background: "rgba(255,255,255,0.15)",
    border: "1px solid rgba(255,255,255,0.3)",
    color: "white",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.85rem",
    fontWeight: "500",
    transition: "all 0.3s ease",
    backdropFilter: "blur(10px)",
    alignSelf: "flex-start"
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: "300",
    margin: 0,
    letterSpacing: "0.5px"
  },
  itemCountBadge: {
    background: "rgba(255,255,255,0.2)",
    padding: "6px 12px",
    borderRadius: "15px",
    fontSize: "0.85rem",
    fontWeight: "500",
    backdropFilter: "blur(10px)"
  },
  content: {
    display: "flex",
    flexDirection: "column",
    minHeight: "calc(100vh - 120px)",
    width: "100%"
  },
  formSection: {
    background: "white",
    padding: "20px",
    borderBottom: "1px solid #f0f0f0",
    width: "100%",
    boxSizing: "border-box"
  },
  formContainer: {
    width: "100%",
    maxWidth: "100%"
  },
  listSection: {
    padding: "20px",
    background: "#fefefe",
    flex: 1,
    width: "100%",
    boxSizing: "border-box"
  },
  listContainer: {
    width: "100%",
    maxWidth: "100%"
  },
  sectionTitle: {
    fontSize: "1.3rem",
    fontWeight: "500",
    color: "#333",
    margin: "0 0 8px 0"
  },
  sectionSubtitle: {
    color: "#666",
    margin: "0 0 20px 0",
    fontSize: "0.9rem"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "100%"
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    width: "100%"
  },
  label: {
    fontSize: "0.85rem",
    fontWeight: "500",
    color: "#333",
    marginBottom: "4px"
  },
  input: {
    padding: "12px 15px",
    border: "1px solid #e0e0e0",
    borderRadius: "6px",
    fontSize: "1rem",
    transition: "all 0.3s ease",
    outline: "none",
    backgroundColor: "#fafafa",
    width: "100%",
    boxSizing: "border-box"
  },
  textarea: {
    padding: "12px 15px",
    border: "1px solid #e0e0e0",
    borderRadius: "6px",
    fontSize: "1rem",
    resize: "vertical",
    fontFamily: "inherit",
    outline: "none",
    backgroundColor: "#fafafa",
    minHeight: "80px",
    width: "100%",
    boxSizing: "border-box"
  },
  select: {
    padding: "12px 15px",
    border: "1px solid #e0e0e0",
    borderRadius: "6px",
    fontSize: "1rem",
    background: "#fafafa",
    cursor: "pointer",
    outline: "none",
    width: "100%",
    boxSizing: "border-box"
  },
  submitButton: {
    background: "linear-gradient(135deg, #800000, #a00000)",
    color: "white",
    border: "none",
    padding: "14px",
    borderRadius: "6px",
    fontSize: "1rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: "10px",
    width: "100%"
  },
  listHeader: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    alignItems: "center",
    marginBottom: "20px",
    paddingBottom: "15px",
    borderBottom: "1px solid #f0f0f0",
    textAlign: "center"
  },
  listStats: {
    background: "#800000",
    color: "white",
    padding: "6px 12px",
    borderRadius: "12px",
    fontSize: "0.8rem",
    fontWeight: "500"
  },
  emptyState: {
    textAlign: "center",
    padding: "40px 20px",
    color: "#666"
  },
  emptyIcon: {
    marginBottom: "15px",
    display: "flex",
    justifyContent: "center"
  },
  emptyIconCircle: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #f0f0f0, #e0e0e0)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  utensilIcon: {
    display: "flex",
    gap: "6px",
    alignItems: "flex-start"
  },
  forkLine: {
    width: "3px",
    height: "18px",
    background: "#999",
    borderRadius: "2px"
  },
  knifeLine: {
    width: "3px",
    height: "22px",
    background: "#999",
    borderRadius: "2px"
  },
  emptyTitle: {
    fontSize: "1.2rem",
    fontWeight: "500",
    marginBottom: "8px",
    color: "#333"
  },
  emptyText: {
    margin: 0,
    lineHeight: 1.6,
    fontSize: "0.9rem"
  },
  itemsList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "100%"
  },
  itemCard: {
    background: "white",
    border: "1px solid #f0f0f0",
    borderRadius: "8px",
    padding: "15px",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
    width: "100%",
    boxSizing: "border-box"
  },
  itemHeader: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "12px"
  },
  itemMainInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "8px"
  },
  itemName: {
    fontSize: "1.1rem",
    fontWeight: "500",
    color: "#333",
    margin: 0,
    wordWrap: "break-word"
  },
  courseBadge: {
    padding: "4px 10px",
    borderRadius: "10px",
    fontSize: "0.7rem",
    fontWeight: "600",
    letterSpacing: "0.5px",
    alignSelf: "flex-start"
  },
  startersBadge: {
    background: "linear-gradient(135deg, #e8f4ff, #d4eaff)",
    color: "#0066cc"
  },
  mainsBadge: {
    background: "linear-gradient(135deg, #ffe8e8, #ffd4d4)",
    color: "#cc0000"
  },
  dessertsBadge: {
    background: "linear-gradient(135deg, #f0e8ff, #e6d4ff)",
    color: "#6600cc"
  },
  itemActions: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  itemPrice: {
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "#800000"
  },
  deleteButton: {
    background: "none",
    border: "none",
    fontSize: "1.6rem",
    cursor: "pointer",
    padding: "6px",
    borderRadius: "4px",
    transition: "all 0.3s ease",
    color: "#cc0000",
    fontWeight: "300",
    lineHeight: 1,
    width: "35px",
    height: "35px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  itemDescription: {
    color: "#666",
    lineHeight: 1.5,
    margin: 0,
    fontSize: "0.9rem",
    wordWrap: "break-word"
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "20px"
  },
  modal: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    width: "100%",
    maxWidth: "300px",
    textAlign: "center"
  },
  modalTitle: {
    fontSize: "1.2rem",
    fontWeight: "500",
    margin: "0 0 12px 0",
    color: "#333"
  },
  modalText: {
    color: "#666",
    margin: "0 0 20px 0",
    lineHeight: 1.5,
    fontSize: "0.9rem"
  },
  modalActions: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  cancelButton: {
    background: "transparent",
    border: "1px solid #ccc",
    color: "#666",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: "500",
    transition: "all 0.3s ease",
    width: "100%"
  },
  confirmDeleteButton: {
    background: "#cc0000",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: "500",
    transition: "all 0.3s ease",
    width: "100%"
  }
};

export default AddMenuScreen;