import { useState } from 'react'
import { useFileStore } from './store'
import './App.css'

function App() {
  const { currentFile, fileHexHeader, fileHash, setFile } = useFileStore()
  
  // NEW: Memory for the hover effect and the stopwatch math
  const [isHovering, setIsHovering] = useState(false)
  const [telemetry, setTelemetry] = useState({ latency: 0, throughput: 0 })

  const handleDragOver = (event) => {
    event.preventDefault()
    setIsHovering(true) // Turn ON neon highlight
  }

  const handleDragLeave = () => {
    setIsHovering(false) // Turn OFF neon highlight
  }

  const handleDrop = async (event) => {
    event.preventDefault();
    setIsHovering(false); // Turn OFF neon highlight when dropped
    
    const droppedFile = event.dataTransfer.files[0];
    if (!droppedFile) return;

    // Start the stopwatch!
    const startTime = performance.now();

    const reader = new FileReader();
    reader.onload = async (e) => {
      const uint8Array = new Uint8Array(e.target.result);
      const hexString = Array.from(uint8Array).map(b => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');

      const arrayBuffer = await droppedFile.arrayBuffer();
      const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

      // Stop the stopwatch and calculate math!
      const endTime = performance.now();
      const latencyMs = (endTime - startTime).toFixed(2);
      const sizeMB = droppedFile.size / 1000000;
      const throughputMBs = sizeMB > 0 ? (sizeMB / (latencyMs / 1000)).toFixed(2) : 0;

      // Save the math to the screen
      setTelemetry({ latency: latencyMs, throughput: throughputMBs });
      
      setFile(droppedFile, hexString, hashHex);
    };
    
    reader.readAsArrayBuffer(droppedFile.slice(0, 4));
  };

  const exportJSON = () => {
    if (!currentFile) {
      alert("Please drop a file first!");
      return;
    }
    
    const data = {
      name: currentFile.name,
      size: currentFile.size,
      mime: currentFile.type,
      magicBytes: fileHexHeader,
      sha256: fileHash,
      processingLatencyMs: telemetry.latency,
      throughputMBs: telemetry.throughput
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'metadata-ledger.json';
    a.click();
  };

  return (
    <div className="app-container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Data-Drop</h1>
        <div className="action-strip">
          <button onClick={() => { setFile(null, null, null); setTelemetry({latency: 0, throughput: 0}); }}>Clear Workspace</button>
          <button onClick={exportJSON}>Export JSON</button>
        </div>
      </header>

      <main className="split-layout">
        {/* Notice how we added the neon-hover class here dynamically */}
        <section 
          className={`dropzone-area placeholder-box ${isHovering ? 'neon-hover' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
           {currentFile ? (
             <div style={{ textAlign: 'left', padding: '20px' }}>
               <h3>[System] Ingestion Complete</h3>
               <p><strong>Target Name:</strong> {currentFile.name}</p>
               <p><strong>Payload Size:</strong> {currentFile.size} bytes</p>
               <p><strong>Claimed Type:</strong> {currentFile.type || "Unknown"}</p>
             </div>
           ) : (
             <p>Drop Target Area: Awaiting Payload...</p>
           )}
        </section>

        <section className="metadata-area placeholder-box" style={{ alignItems: 'flex-start' }}>
          {currentFile ? (
            <div style={{ width: '100%', padding: '20px' }}>
              <h3>Metadata Extraction Spreadsheet</h3>
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #333' }}>
                    <th>Property Key Label</th>
                    <th>Extracted Value String</th>
                    <th>Offset Address</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Magic Bytes (Hex)</td>
                    <td style={{ color: 'crimson', fontWeight: 'bold' }}>{fileHexHeader}</td>
                    <td>0x00000000</td>
                  </tr>
                  <tr>
                    <td>SHA-256 Hash</td>
                    <td style={{ fontSize: '10pt', wordBreak: 'break-all' }}>{fileHash}</td>
                    <td>Full File</td>
                  </tr>
                  <tr>
                    <td>Browser MIME String</td>
                    <td>{currentFile.type || "N/A"}</td>
                    <td>N/A</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
             <p style={{ margin: 'auto' }}>Metadata Spreadsheets Will Compile Here</p>
          )}
        </section>
      </main>

      <footer>
        {/* We updated the Telemetry HUD text here! */}
        <p>Telemetry: {currentFile ? (currentFile.size / 1000000).toFixed(2) : 0} MB Ingested | Processing: {telemetry.throughput} MB/s | Latency: {telemetry.latency} ms</p>
      </footer>
    </div>
  )
}

export default App