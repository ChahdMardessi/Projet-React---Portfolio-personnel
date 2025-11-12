import React from "react";

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#FFB6C1",
        color: "white",
        textAlign: "center",
        padding: "0.1rem 0", // 👈 encore plus petit
        marginTop: "1.3rem",
      }}
    >
      <p style={{ margin: "1px 0" }}>© 2025 | Merci de visiter mon site ! </p>
      <p style={{ margin: "1px 0" }}>
        <a
          href="mailto:chahd.mardessi@gmail.com"
          style={{ color: "white", textDecoration: "none" }}
        >
          chahd.mardessi@isgb.ucar.tn
        </a>
      </p>
      <p style={{ margin: "1px 0" }}>
        <a
          href="https://www.linkedin.com/in/chahd-mardessi-998255398"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "white",
            textDecoration: "none",
            marginRight: "10px",
          }}
        >
          LinkedIn
        </a>
        |
        <a
          href="https://github.com/ChahdMardessi"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "white",
            textDecoration: "none",
            marginLeft: "10px",
          }}
        >
          GitHub
        </a>
      </p>
    </footer>
  );
}

export default Footer;
