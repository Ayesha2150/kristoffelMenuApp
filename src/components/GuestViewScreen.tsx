import React, { useState } from "react";
import { MenuItem } from "../App";

interface GuestViewScreenProps {
  menuItems: MenuItem[];
  onBack: () => void;
}

const GuestViewScreen: React.FC<GuestViewScreenProps> = ({ menuItems, onBack }) => {
  const [selectedCourse, setSelectedCourse] = useState<string>("All");
  const courses = ["All", "Starters", "Mains", "Desserts"];

  const filteredItems = selectedCourse === "All" 
    ? menuItems 
    : menuItems.filter(item => item.course === selectedCourse);

  const getCourseColor = (course: string) => {
    switch (course) {
      case "Starters": return "#0066cc";
      case "Mains": return "#cc0000";
      case "Desserts": return "#6600cc";
      default: return "#800000";
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <button onClick={onBack} style={styles.backButton}>
            ← Back
          </button>
          <div style={styles.headerText}>
            <h1 style={styles.title}>Menu Preview</h1>
            <p style={styles.subtitle}>Guest View</p>
          </div>
          <div style={styles.filterInfo}>
            {filteredItems.length} {filteredItems.length === 1 ? 'Item' : 'Items'}
          </div>
        </div>
      </div>

      {/* Course Filter */}
      <div style={styles.filterSection}>
        <div style={styles.filterContainer}>
          <h2 style={styles.filterTitle}>Filter by Course</h2>
          <div style={styles.filterButtons}>
            {courses.map(course => (
              <button
                key={course}
                onClick={() => setSelectedCourse(course)}
                style={{
                  ...styles.filterButton,
                  ...(selectedCourse === course ? {
                    background: getCourseColor(course),
                    color: "white",
                    transform: "translateY(-2px)",
                    boxShadow: `0 4px 15px ${getCourseColor(course)}40`
                  } : {})
                }}
              >
                {course}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div style={styles.menuSection}>
        <div style={styles.menuContainer}>
          {filteredItems.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>🔍</div>
              <h3 style={styles.emptyTitle}>No Items Found</h3>
              <p style={styles.emptyText}>
                {selectedCourse === "All" 
                  ? "No menu items available" 
                  : `No ${selectedCourse.toLowerCase()} available`}
              </p>
            </div>
          ) : (
            <div style={styles.menuGrid}>
              {filteredItems.map(item => (
                <div key={item.id} style={styles.menuCard}>
                  <div style={styles.cardHeader}>
                    <span 
                      style={{
                        ...styles.courseTag,
                        background: getCourseColor(item.course)
                      }}
                    >
                      {item.course}
                    </span>
                    <span style={styles.price}>R{item.price.toFixed(2)}</span>
                  </div>
                  <h3 style={styles.dishName}>{item.name}</h3>
                  <p style={styles.description}>{item.description}</p>
                  <div style={styles.cardFooter}>
                    <div style={styles.courseInfo}>
                      {item.course === "Starters" ? "First Course" : 
                       item.course === "Mains" ? "Main Course" : "Dessert Course"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <p style={styles.footerText}>Bon Appétit</p>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#fefefe",
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    background: "linear-gradient(135deg, #fefefe 0%, #f8f6ff 100%)",
    overflowX: "hidden"
  },
  header: {
    background: "linear-gradient(135deg, #800000 0%, #600000 100%)",
    color: "white",
    padding: "20px 15px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },
  headerContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "15px",
    textAlign: "center"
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
  headerText: {
    textAlign: "center"
  },
  title: {
    fontSize: "clamp(1.5rem, 5vw, 1.8rem)",
    fontWeight: "300",
    margin: "0 0 5px 0",
    letterSpacing: "0.5px"
  },
  subtitle: {
    fontSize: "clamp(0.85rem, 3vw, 1rem)",
    opacity: 0.8,
    margin: 0,
    fontWeight: "300",
    letterSpacing: "1px"
  },
  filterInfo: {
    background: "rgba(255,255,255,0.2)",
    padding: "6px 12px",
    borderRadius: "15px",
    fontSize: "0.85rem",
    fontWeight: "500",
    backdropFilter: "blur(10px)"
  },
  filterSection: {
    padding: "25px 15px",
    background: "white"
  },
  filterContainer: {
    textAlign: "center",
    maxWidth: "800px",
    margin: "0 auto"
  },
  filterTitle: {
    fontSize: "clamp(1.1rem, 4vw, 1.3rem)",
    fontWeight: "500",
    color: "#333",
    marginBottom: "20px"
  },
  filterButtons: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "center"
  },
  filterButton: {
    padding: "10px 20px",
    border: "1px solid #e0e0e0",
    borderRadius: "20px",
    background: "white",
    color: "#666",
    fontSize: "0.9rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease",
    minWidth: "90px",
    flex: "1 0 auto",
    maxWidth: "120px"
  },
  menuSection: {
    padding: "30px 15px",
    background: "linear-gradient(180deg, #f8f6ff 0%, #fefefe 100%)"
  },
  menuContainer: {
    maxWidth: "1000px",
    margin: "0 auto"
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
    color: "#666"
  },
  emptyIcon: {
    fontSize: "2.5rem",
    marginBottom: "15px",
    opacity: 0.5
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
  menuGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px"
  },
  menuCard: {
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
    padding: "20px",
    transition: "all 0.3s ease",
    border: "1px solid #f5f5f5",
    position: "relative",
    overflow: "hidden"
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "15px",
    gap: "10px"
  },
  courseTag: {
    color: "white",
    padding: "5px 12px",
    borderRadius: "12px",
    fontSize: "0.75rem",
    fontWeight: "600",
    letterSpacing: "0.5px",
    whiteSpace: "nowrap"
  },
  price: {
    fontSize: "1.3rem",
    fontWeight: "bold",
    color: "#800000",
    whiteSpace: "nowrap"
  },
  dishName: {
    fontSize: "1.2rem",
    fontWeight: "500",
    margin: "0 0 12px 0",
    color: "#333",
    lineHeight: 1.3,
    wordWrap: "break-word"
  },
  description: {
    color: "#666",
    lineHeight: 1.6,
    margin: "0 0 15px 0",
    fontSize: "0.9rem",
    wordWrap: "break-word"
  },
  cardFooter: {
    borderTop: "1px solid #f0f0f0",
    paddingTop: "12px"
  },
  courseInfo: {
    fontSize: "0.8rem",
    color: "#888",
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  },
  footer: {
    background: "linear-gradient(135deg, #800000 0%, #600000 100%)",
    color: "white",
    padding: "15px",
    textAlign: "center"
  },
  footerText: {
    margin: 0,
    fontSize: "0.9rem",
    fontWeight: "300",
    letterSpacing: "1.5px",
    opacity: 0.8
  }
};

export default GuestViewScreen;