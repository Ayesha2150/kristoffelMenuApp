import React, { useEffect } from "react";

interface SplashProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 4000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div style={styles.container}>
      <div style={styles.logo}>
        <div style={styles.chefHatContainer}>
          <div style={styles.chefHat}>
            <div style={styles.hatBase}></div>
            <div style={styles.hatBody}></div>
            <div style={styles.hatTop}></div>
          </div>
        </div>
        <h1 style={styles.title}>Kristoffel's Menu</h1>
        <p style={styles.subtitle}>Premium Culinary Experience</p>
      </div>
      <div style={styles.loader}>
        <div style={styles.loadingBar}>
          <div style={styles.loadingProgress}></div>
        </div>
        <p style={styles.loadingText}>Explore and Enjoy...</p>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #800000 0%, #600000 50%, #400000 100%)",
    color: "white",
    fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  logo: {
    textAlign: "center",
    marginBottom: "50px"
  },
  chefHatContainer: {
    marginBottom: "30px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "120px"
  },
  chefHat: {
    position: "relative",
    width: "100px",
    height: "100px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  hatBase: {
    width: "80px",
    height: "15px",
    background: "white",
    borderRadius: "8px 8px 0 0",
    boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
    zIndex: 3
  },
  hatBody: {
    width: "70px",
    height: "60px",
    background: "white",
    borderRadius: "35px 35px 0 0",
    marginTop: "-2px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    position: "relative",
    zIndex: 2,
    backgroundImage: `
      linear-gradient(90deg, 
        transparent 0%, 
        rgba(255,255,255,0.8) 20%,
        white 50%,
        rgba(255,255,255,0.8) 80%,
        transparent 100%
      )
    `
  },
  hatTop: {
    width: "50px",
    height: "25px",
    background: "white",
    borderRadius: "25px 25px 0 0",
    marginTop: "-2px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    zIndex: 1,
    backgroundImage: `
      linear-gradient(90deg, 
        transparent 0%, 
        rgba(255,255,255,0.9) 30%,
        white 50%,
        rgba(255,255,255,0.9) 70%,
        transparent 100%
      )
    `
  },
  title: {
    fontSize: "2.8rem",
    fontWeight: "300",
    margin: "0 0 12px 0",
    letterSpacing: "1px",
    background: "linear-gradient(135deg, #ffffff, #f0f0f0)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textShadow: "0 2px 10px rgba(0,0,0,0.3)"
  },
  subtitle: {
    fontSize: "1rem",
    opacity: 0.9,
    margin: 0,
    fontWeight: "300",
    letterSpacing: "2px",
    textTransform: "uppercase"
  },
  loader: {
    width: "200px",
    textAlign: "center"
  },
  loadingBar: {
    width: "100%",
    height: "3px",
    background: "rgba(255,255,255,0.2)",
    borderRadius: "2px",
    overflow: "hidden",
    marginBottom: "10px"
  },
  loadingProgress: {
    height: "100%",
    width: "0%",
    background: "linear-gradient(90deg, rgba(255,255,255,0.8), white)",
    borderRadius: "2px",
    animation: "loading 4s ease-in-out forwards"
  },
  loadingText: {
    fontSize: "0.8rem",
    opacity: 0.7,
    margin: 0,
    fontWeight: "300",
    letterSpacing: "1px"
  }
};

// Add CSS animation for loading bar
const styleSheet = document.styleSheets[0];
const keyframes = `
@keyframes loading {
  0% { width: 0%; }
  100% { width: 100%; }
}
`;

try {
  if (styleSheet) {
    styleSheet.insertRule(keyframes, styleSheet.cssRules.length);
  }
} catch (e) {
  const styleElement = document.createElement('style');
  styleElement.textContent = keyframes;
  document.head.appendChild(styleElement);
}

export default SplashScreen;