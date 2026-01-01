import banner from "../../src/asserts/img/about1.avif";

function Home() {
  const styles = {
    banner: {
      width: "100%",
      height: "220vh", // FULL SCREEN HEIGHT
      backgroundImage: `url(${banner})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      position: "relative",
    },
    overlay: {
      position: "absolute",
      inset: 0,
      background: "rgba(0,0,0,0.55)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    },
    content: {
      maxWidth: "900px",
      textAlign: "center",
      color: "#ffffff",
    },
  heading: {
  fontSize: "3.5rem",
  fontWeight: "900",
  marginBottom: "20px",
  color: "#0448f5",
},

  paragraph: {
  fontSize: "1.15rem",
  lineHeight: "1.8",
  textAlign: "justify",
},

  };

  return (
    <>
      <section style={styles.banner}>
        <div style={styles.overlay}>
          <div style={styles.content}>
            <h1 style={styles.heading}>International Public School </h1>
            <p style={styles.paragraph}>
              Education Network School is a forward-thinking institution committed
              to providing quality education that nurtures academic excellence,
              creativity, discipline, and moral values. Our school focuses on the
              holistic development of students by combining modern teaching
              methodologies with strong foundational principles. We strive to
              create a safe, inclusive, and inspiring learning environment where
              every child is encouraged to explore their potential, build
              confidence, and become a responsible global citizen prepared for
              future challenges.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
