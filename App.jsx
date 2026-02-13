import React, { useState } from "react";

function FileSystem() {
  const [content, setContent] = useState("");
  const [fileData, setFileData] = useState("");

  const writeFile = async () => {
    if (!content) {
      alert("Please enter some text first!");
      return;
    }

    const response = await fetch("http://localhost:5000/write", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content }),
    });

    const data = await response.json();
    alert(data.message);
    setContent("");
  };

  const readFile = async () => {
    const response = await fetch("http://localhost:5000/read");
    const data = await response.json();
    setFileData(data.content || data.message);
  };

  return (
    <div>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <h2 style={{ color: "white" }}>My File System App</h2>
      </nav>

      {/* Page Content */}
      <div style={styles.container}>
        <h2>File System Page</h2>

        <input
          type="text"
          placeholder="Enter text to write into file..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={styles.input}
        />

        <div>
          <button onClick={writeFile} style={styles.writeBtn}>
            Write File
          </button>

          <button onClick={readFile} style={styles.readBtn}>
            Read File
          </button>
        </div>

        {fileData && (
          <div style={styles.resultBox}>
            <h3>File Content:</h3>
            <p>{fileData}</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    backgroundColor: "#333",
    padding: "15px",
    textAlign: "center",
  },
  container: {
    textAlign: "center",
    marginTop: "50px",
  },
  input: {
    padding: "10px",
    width: "300px",
    marginBottom: "20px",
  },
  writeBtn: {
    padding: "10px 20px",
    marginRight: "20px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  readBtn: {
    padding: "10px 20px",
    backgroundColor: "#2196F3",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  resultBox: {
    marginTop: "30px",
    padding: "15px",
    border: "1px solid #ccc",
    display: "inline-block",
  },
};

export default FileSystem;
