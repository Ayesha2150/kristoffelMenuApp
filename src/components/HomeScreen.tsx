import React from "react";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  course: string;
  price: number;
}

interface HomeScreenProps {
  menuItems: MenuItem[];
  onNavigate: (screen: "add" | "guest") => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ menuItems, onNavigate }) => {
  const courses = ["Starters", "Mains", "Desserts"];
  
  const getItemsByCourse = (course: string) => {
    return menuItems.filter(item => item.course === course);
  };

  const getAveragePrice = (course: string) => {
    const courseItems = getItemsByCourse(course);
    if (courseItems.length === 0) return 0;
    const total = courseItems.reduce((sum, item) => sum + item.price, 0);
    return total / courseItems.length;
  };

  const totalItems = menuItems.length;

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.title}>Chef's Menu</h1>
          <p style={styles.subtitle}>Culinary Excellence</p>
        </div>
      </div>

      {/* Stats Overview */}
      <div style={styles.statsSection}>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>📊</div>
          <div style={styles.statContent}>
            <div style={styles.statNumber}>{totalItems}</div>
            <div style={styles.statLabel}>Total Menu Items</div>
          </div>
        </div>
      </div>

      {/* Average Prices */}
      <div style={styles.averageSection}>
        <h2 style={styles.sectionTitle}>Average Prices by Course</h2>
        <div style={styles.averageGrid}>
          {courses.map(course => (
            <div key={course} style={styles.averageCard}>
              <div style={styles.courseIcon}>
                {course === "Starters" ? "🥄" : course === "Mains" ? "🍽️" : "🎂"}
              </div>
              <div style={styles.courseInfo}>
                <div style={styles.courseName}>{course}</div>
                <div style={styles.averagePrice}>
                  R{getAveragePrice(course).toFixed(2)}
                </div>
                <div style={styles.itemCount}>
                  {getItemsByCourse(course).length} items
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Complete Menu */}
      <div style={styles.menuSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Complete Menu</h2>
          <div style={styles.menuStats}>
            {totalItems} {totalItems === 1 ? 'Item' : 'Items'}
          </div>
        </div>
        
        {menuItems.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📝</div>
            <h3 style={styles.emptyTitle}>Menu Empty</h3>
            <p style={styles.emptyText}>Add dishes to create your menu</p>
          </div>
        ) : (
          <div style={styles.menuGrid}>
            {menuItems.map(item => (
              <div key={item.id} style={styles.menuCard}>
                <div style={styles.cardHeader}>
                  <span style={{
                    ...styles.courseTag,
                    ...(item.course === "Starters" ? styles.startersTag : 
                         item.course === "Mains" ? styles.mainsTag : 
                         styles.dessertsTag)
                  }}>
                    {item.course}
                  </span>
                  <span style={styles.price}>R{item.price.toFixed(2)}</span>
                </div>
                <h3 style={styles.dishName}>{item.name}</h3>
                <p style={styles.description}>{item.description}</p>
                <div style={styles.cardFooter}>
                  <span style={styles.courseIndicator}>
                    {item.course === "Starters" ? "First Course" : 
                     item.course === "Mains" ? "Main Course" : "Dessert Course"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={styles.navigation}>
        <button 
          style={styles.primaryButton}
          onClick={() => onNavigate("add")}
        >
          Manage Menu
        </button>
        <button 
          style={styles.secondaryButton}
          onClick={() => onNavigate("guest")}
        >
          Guest View
        </button>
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
    width: "100%",
    overflowX: "hidden"
  },
  header: {
    background: "linear-gradient(135deg, #800000 0%, #600000 100%)",
    color: "white",
    padding: "30px 20px",
    position: "relative",
    width: "100%",
    boxSizing: "border-box"
  },
  headerContent: {
    textAlign: "center",
    width: "100%",
    maxWidth: "100%"
  },
  title: {
    fontSize: "2rem",
    fontWeight: "300",
    margin: "0 0 8px 0",
    letterSpacing: "0.5px",
    wordWrap: "break-word"
  },
  subtitle: {
    fontSize: "0.9rem",
    opacity: 0.8,
    margin: 0,
    fontWeight: "300",
    letterSpacing: "1.5px"
  },
  statsSection: {
    padding: "20px",
    display: "flex",
    justifyContent: "center",
    width: "100%",
    boxSizing: "border-box"
  },
  statCard: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(128, 0, 0, 0.08)",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    width: "100%",
    maxWidth: "300px"
  },
  statIcon: {
    fontSize: "1.5rem",
    background: "linear-gradient(135deg, #800000, #a00000)",
    padding: "12px",
    borderRadius: "8px",
    color: "white"
  },
  statContent: {
    textAlign: "left"
  },
  statNumber: {
    fontSize: "1.8rem",
    fontWeight: "bold",
    color: "#800000",
    lineHeight: 1
  },
  statLabel: {
    fontSize: "0.85rem",
    color: "#666",
    marginTop: "5px"
  },
  averageSection: {
    padding: "20px",
    marginBottom: "10px",
    width: "100%",
    boxSizing: "border-box"
  },
  sectionTitle: {
    fontSize: "1.3rem",
    fontWeight: "500",
    color: "#333",
    marginBottom: "20px",
    textAlign: "center",
    letterSpacing: "0.5px"
  },
  averageGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "100%"
  },
  averageCard: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    width: "100%",
    boxSizing: "border-box"
  },
  courseIcon: {
    fontSize: "1.5rem",
    padding: "12px",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #f8f6ff, #f0edff)"
  },
  courseInfo: {
    flex: 1
  },
  courseName: {
    fontSize: "1rem",
    fontWeight: "500",
    color: "#333",
    marginBottom: "6px"
  },
  averagePrice: {
    fontSize: "1.4rem",
    fontWeight: "bold",
    color: "#800000",
    marginBottom: "4px"
  },
  itemCount: {
    fontSize: "0.8rem",
    color: "#888"
  },
  menuSection: {
    padding: "20px",
    background: "linear-gradient(180deg, #f8f6ff 0%, #fefefe 100%)",
    width: "100%",
    boxSizing: "border-box"
  },
  sectionHeader: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    alignItems: "center",
    marginBottom: "20px",
    textAlign: "center"
  },
  menuStats: {
    background: "#800000",
    color: "white",
    padding: "6px 12px",
    borderRadius: "15px",
    fontSize: "0.85rem",
    fontWeight: "500"
  },
  emptyState: {
    textAlign: "center",
    padding: "40px 20px",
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
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "100%"
  },
  menuCard: {
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
    padding: "15px",
    transition: "all 0.3s ease",
    border: "1px solid #f5f5f5",
    width: "100%",
    boxSizing: "border-box"
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "12px",
    gap: "10px"
  },
  courseTag: {
    padding: "5px 12px",
    borderRadius: "12px",
    fontSize: "0.7rem",
    fontWeight: "600",
    letterSpacing: "0.5px",
    whiteSpace: "nowrap"
  },
  startersTag: {
    background: "linear-gradient(135deg, #e8f4ff, #d4eaff)",
    color: "#0066cc"
  },
  mainsTag: {
    background: "linear-gradient(135deg, #ffe8e8, #ffd4d4)",
    color: "#cc0000"
  },
  dessertsTag: {
    background: "linear-gradient(135deg, #f0e8ff, #e6d4ff)",
    color: "#6600cc"
  },
  price: {
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "#800000",
    whiteSpace: "nowrap"
  },
  dishName: {
    fontSize: "1.1rem",
    fontWeight: "500",
    margin: "0 0 10px 0",
    color: "#333",
    lineHeight: 1.3,
    wordWrap: "break-word"
  },
  description: {
    color: "#666",
    lineHeight: 1.5,
    margin: "0 0 15px 0",
    fontSize: "0.9rem",
    wordWrap: "break-word"
  },
  cardFooter: {
    paddingTop: "12px",
    borderTop: "1px solid #f0f0f0"
  },
  courseIndicator: {
    fontSize: "0.75rem",
    color: "#888",
    fontWeight: "500"
  },
  navigation: {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    alignItems: "center",
    background: "white",
    borderTop: "1px solid #f0f0f0",
    width: "100%",
    boxSizing: "border-box"
  },
  primaryButton: {
    background: "linear-gradient(135deg, #800000, #a00000)",
    color: "white",
    border: "none",
    padding: "14px 25px",
    borderRadius: "8px",
    fontSize: "1rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease",
    width: "100%",
    maxWidth: "300px",
    letterSpacing: "0.5px"
  },
  secondaryButton: {
    background: "transparent",
    color: "#800000",
    border: "2px solid #800000",
    padding: "12px 25px",
    borderRadius: "8px",
    fontSize: "1rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease",
    width: "100%",
    maxWidth: "300px",
    letterSpacing: "0.5px"
  }
};

export default HomeScreen;