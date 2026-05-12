import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = "https://quick-sharebackend.vercel.app";


function App() {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);
  const [textLoading, setTextLoading] = useState(false);
  const [fileLoading, setFileLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [activeTab, setActiveTab] = useState("text");
  const [hoveredBtn, setHoveredBtn] = useState(null);

  useEffect(() => {
    fetchText();
    fetchFiles();
  }, []);

  const fetchText = async () => {
    try {
      const res = await axios.get(API_URL);
      setText(res.data.text || "");
    } catch (err) {
      console.log("Fetch Error:", err);
    }
  };

  const fetchFiles = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/files`);
      setFiles(res.data);
    } catch (err) {
      console.log("Files Fetch Error:", err);
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 2500);
  };

  const handleSaveText = async () => {
    setTextLoading(true);
    try {
      await axios.post(`${API_URL}/save`, { text });
      showMessage("success", "Text saved successfully!");
    } catch (err) {
      showMessage("error", "Error saving text!");
    }
    setTextLoading(false);
  };

  const handleUpload = async () => {
    if (!file) return showMessage("error", "Pehle file select karo!");
    setFileLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      await axios.post(`${API_URL}/api/upload`, formData);
      showMessage("success", "File uploaded successfully!");
      setFile(null);
      document.getElementById('fileInput').value = '';
      fetchFiles();
    } catch (err) {
      showMessage("error", "Upload failed!");
    }
    setFileLoading(false);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/files/${id}`);
      fetchFiles();
    } catch (err) {
      console.log("Delete Error:", err);
    }
  };

  const isImage = (type) => type && type.startsWith('image/');

  const getBtnStyle = (key) => {
    if (hoveredBtn === key) return { ...styles.btn, ...styles.btnHover };
    return styles.btn;
  };

  const getTabStyle = (key) => {
    if (activeTab === key) return { ...styles.tab, ...styles.tabActive };
    if (hoveredBtn === `tab-${key}`) return { ...styles.tab, ...styles.tabHover };
    return styles.tab;
  };

  return (
    <div style={styles.wrap}>
      <div style={styles.blob1} />
      <div style={styles.blob2} />
      <div style={styles.blob3} />
      <div style={styles.blob4} />

      <div style={styles.card}>

        <div style={styles.pinIcon}>
          <svg viewBox="0 0 24 24" style={{ width: 22, height: 22, fill: 'white' }}>
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
        </div>

        <h1 style={styles.title}>AirForShare❤️</h1>
        <p style={styles.subtitle}>Share text & files with anyone on your network</p>

        <div style={styles.tagRow}>
          <span style={{ ...styles.tag, ...styles.tagRose }}>Private</span>
          <span style={{ ...styles.tag, ...styles.tagPeach }}>Same WiFi</span>
          <span style={{ ...styles.tag, ...styles.tagSage }}>Auto Sync</span>
        </div>

        <div style={styles.tabRow}>
          <button
            onClick={() => setActiveTab("text")}
            onMouseEnter={() => setHoveredBtn('tab-text')}
            onMouseLeave={() => setHoveredBtn(null)}
            style={getTabStyle("text")}
          >
            Text Share
          </button>
          <button
            onClick={() => setActiveTab("file")}
            onMouseEnter={() => setHoveredBtn('tab-file')}
            onMouseLeave={() => setHoveredBtn(null)}
            style={getTabStyle("file")}
          >
            File Share
          </button>
        </div>

        {activeTab === "text" && (
          <div>
            <label style={styles.textareaLabel}>YOUR NOTE</label>
            <textarea
              style={styles.textarea}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type something to share..."
              onFocus={e => e.target.style.border = '1.5px solid #E60023'}
              onBlur={e => e.target.style.border = '1.5px solid #F0E4D8'}
            />
            <p style={styles.charCount}>{text.length} characters</p>
            <button
              onClick={handleSaveText}
              disabled={textLoading}
              onMouseEnter={() => !textLoading && setHoveredBtn('save')}
              onMouseLeave={() => setHoveredBtn(null)}
              style={textLoading ? { ...styles.btn, ...styles.btnDisabled } : getBtnStyle('save')}
            >
              {textLoading ? "Saving..." : "Save & Sync"}
            </button>
          </div>
        )}

        {activeTab === "file" && (
          <div>
            <label style={styles.textareaLabel}>UPLOAD FILE OR IMAGE</label>

            <label
              htmlFor="fileInput"
              onMouseEnter={() => setHoveredBtn('fileLabel')}
              onMouseLeave={() => setHoveredBtn(null)}
              style={hoveredBtn === 'fileLabel'
                ? { ...styles.fileLabel, ...styles.fileLabelHover }
                : styles.fileLabel}
            >
              <svg viewBox="0 0 24 24" style={{ width: 28, height: 28, fill: '#C4622A', marginBottom: 8 }}>
                <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z" />
              </svg>
              <span style={{ fontSize: 13, color: '#C4622A', fontWeight: 500 }}>
                {file ? file.name : "Click to choose file"}
              </span>
              <input
                id="fileInput"
                type="file"
                style={{ display: 'none' }}
                onChange={(e) => setFile(e.target.files[0])}
              />
            </label>

            <button
              onClick={handleUpload}
              disabled={fileLoading}
              onMouseEnter={() => !fileLoading && setHoveredBtn('upload')}
              onMouseLeave={() => setHoveredBtn(null)}
              style={fileLoading ? { ...styles.btn, ...styles.btnDisabled } : getBtnStyle('upload')}
            >
              {fileLoading ? "Uploading..." : "Upload File"}
            </button>

            {files.length > 0 && (
              <div style={{ marginTop: '1.5rem' }}>
                <label style={styles.textareaLabel}>SHARED FILES</label>
                {files.map(f => (
                  <div
                    key={f._id}
                    onMouseEnter={() => setHoveredBtn(`item-${f._id}`)}
                    onMouseLeave={() => setHoveredBtn(null)}
                    style={hoveredBtn === `item-${f._id}`
                      ? { ...styles.fileItem, ...styles.fileItemHover }
                      : styles.fileItem}
                  >
                    {isImage(f.type) ? (
                      <img src={f.url} alt={f.name} style={styles.previewImg} />
                    ) : (
                      <div style={styles.fileIcon}>
                        <svg viewBox="0 0 24 24" style={{ width: 24, height: 24, fill: '#C4622A' }}>
                          <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                        </svg>
                      </div>
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={styles.fileName}>{f.name}</p>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <a
                          href={f.url}
                          target="_blank"
                          rel="noreferrer"
                          onMouseEnter={() => setHoveredBtn(`download-${f._id}`)}
                          onMouseLeave={() => setHoveredBtn(null)}
                          style={hoveredBtn === `download-${f._id}`
                            ? { ...styles.downloadBtn, ...styles.downloadBtnHover }
                            : styles.downloadBtn}
                        >
                          Download
                        </a>
                        <button
                          onClick={() => handleDelete(f._id)}
                          onMouseEnter={() => setHoveredBtn(`delete-${f._id}`)}
                          onMouseLeave={() => setHoveredBtn(null)}
                          style={hoveredBtn === `delete-${f._id}`
                            ? { ...styles.deleteBtn, ...styles.deleteBtnHover }
                            : styles.deleteBtn}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {message.text && (
          <div style={message.type === "success"
            ? { ...styles.msgBox, ...styles.msgSuccess }
            : { ...styles.msgBox, ...styles.msgError }
          }>
            {message.type === "success" ? "Saved!" : "Error!"} {message.text}
          </div>
        )}

        <div style={styles.divider} />
        <div style={styles.footerRow}>
          <span style={styles.footerTxt}>IP-based sharing</span>
          <span style={styles.expireBadge}>Expires in 30 min</span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    minHeight: '100vh', background: '#FDF6F0',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '2rem 1rem', fontFamily: "'DM Sans', Arial, sans-serif",
    position: 'relative', overflow: 'hidden',
  },
  blob1: { position: 'fixed', width: 180, height: 180, background: '#FDDDE6', borderRadius: '50%', top: -40, left: -50, opacity: 0.5, zIndex: 0 },
  blob2: { position: 'fixed', width: 120, height: 120, background: '#FDE8D4', borderRadius: '50%', top: 60, right: -30, opacity: 0.5, zIndex: 0 },
  blob3: { position: 'fixed', width: 200, height: 200, background: '#E8F4EC', borderRadius: '50%', bottom: -60, right: 40, opacity: 0.5, zIndex: 0 },
  blob4: { position: 'fixed', width: 90, height: 90, background: '#FDE8EC', borderRadius: '50%', bottom: 80, left: 20, opacity: 0.5, zIndex: 0 },
  card: {
    position: 'relative', zIndex: 1, background: '#FFFFFF',
    borderRadius: 24, padding: '2.5rem 2rem',
    width: '100%', maxWidth: 480, border: '1px solid #F2E8E0',
  },
  pinIcon: {
    width: 44, height: 44, background: '#E60023', borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    margin: '0 auto 1.25rem',
  },
  title: { fontFamily: 'Georgia, serif', fontSize: 26, fontWeight: 600, color: '#1A1A1A', textAlign: 'center', margin: '0 0 6px' },
  subtitle: { fontSize: 13, color: '#A0917F', textAlign: 'center', margin: '0 0 1.75rem', fontWeight: 300 },
  tagRow: { display: 'flex', gap: 8, justifyContent: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' },
  tag: { fontSize: 11, fontWeight: 500, padding: '4px 12px', borderRadius: 999 },
  tagRose: { background: '#FDE8EC', color: '#C1354E' },
  tagPeach: { background: '#FEF0E6', color: '#C4622A' },
  tagSage: { background: '#E8F5EF', color: '#2E7D5A' },
  tabRow: { display: 'flex', gap: 8, marginBottom: '1.5rem' },
  tab: {
    flex: 1, padding: '10px', borderRadius: 12, border: '1.5px solid #F0E4D8',
    background: '#FFFAF7', cursor: 'pointer', fontSize: 13,
    fontWeight: 500, color: '#A0917F', fontFamily: "'DM Sans', Arial, sans-serif",
    transition: 'all 0.2s',
  },
  tabActive: { background: '#FDE8EC', borderColor: '#E60023', color: '#C1354E' },
  tabHover: { background: '#FEF0E6', borderColor: '#F0C4C4', color: '#C1354E' },
  textareaLabel: { fontSize: 11, fontWeight: 500, color: '#B0A090', letterSpacing: '0.8px', marginBottom: 8, display: 'block' },
  textarea: {
    width: '100%', minHeight: 140, padding: '14px 16px',
    borderRadius: 14, border: '1.5px solid #F0E4D8', background: '#FFFAF7',
    fontFamily: "'DM Sans', Arial, sans-serif", fontSize: 15, color: '#2D2D2D',
    resize: 'none', outline: 'none', boxSizing: 'border-box', lineHeight: 1.6,
    transition: 'border 0.2s',
  },
  charCount: { fontSize: 11, color: '#C8B8A8', textAlign: 'right', margin: '6px 0 16px' },
  fileLabel: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', padding: '1.5rem', borderRadius: 14,
    border: '1.5px dashed #F0C4A8', background: '#FFFAF7',
    cursor: 'pointer', marginBottom: '1rem', transition: 'all 0.2s',
  },
  fileLabelHover: { background: '#FFF5EF', borderColor: '#E60023', transform: 'translateY(-2px)' },
  btn: {
    width: '100%', padding: '14px', background: '#E60023', color: 'white',
    border: 'none', borderRadius: 14, fontFamily: "'DM Sans', Arial, sans-serif",
    fontSize: 15, fontWeight: 500, cursor: 'pointer', marginTop: 4,
    transition: 'all 0.2s',
  },
  btnHover: { background: '#C0001E', transform: 'translateY(-2px)' },
  btnDisabled: { background: '#F0C0C0', cursor: 'not-allowed', transform: 'none' },
  fileItem: {
    display: 'flex', alignItems: 'center', gap: 12, padding: '12px',
    borderRadius: 12, border: '1px solid #F2E8E0',
    background: '#FFFAF7', marginBottom: 8, transition: 'all 0.2s',
  },
  fileItemHover: { background: '#FFF0EB', border: '1px solid #F0C4A8', transform: 'translateY(-1px)' },
  previewImg: { width: 52, height: 52, borderRadius: 10, objectFit: 'cover', flexShrink: 0 },
  fileIcon: {
    width: 52, height: 52, borderRadius: 10, background: '#FEF0E6',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  fileName: { fontSize: 13, color: '#2D2D2D', fontWeight: 500, margin: '0 0 6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  downloadBtn: { fontSize: 11, color: '#2E7D5A', background: '#E8F5EF', padding: '3px 10px', borderRadius: 999, textDecoration: 'none', fontWeight: 500, transition: 'all 0.2s' },
  downloadBtnHover: { background: '#C0DDC8', color: '#1A5C38' },
  deleteBtn: { fontSize: 11, color: '#C1354E', background: '#FDE8EC', padding: '3px 10px', borderRadius: 999, border: 'none', cursor: 'pointer', fontWeight: 500, transition: 'all 0.2s' },
  deleteBtnHover: { background: '#F5C0CC', color: '#8B1A30' },
  msgBox: { display: 'flex', alignItems: 'center', gap: 6, marginTop: 12, fontSize: 13, fontWeight: 500, padding: '10px 16px', borderRadius: 10 },
  msgSuccess: { background: '#E8F5EF', color: '#2E7D5A' },
  msgError: { background: '#FDE8EC', color: '#C1354E' },
  divider: { height: 1, background: '#F2E8E0', margin: '1.5rem 0' },
  footerRow: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  footerTxt: { fontSize: 11, color: '#C8B8A8' },
  expireBadge: { fontSize: 11, background: '#FEF0E6', color: '#C4622A', padding: '4px 10px', borderRadius: 999, fontWeight: 500 },
};

export default App;
