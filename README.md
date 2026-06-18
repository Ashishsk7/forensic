# Data-Drop: Forensic Workbench 🔍

**Live Demo:** [https://forensic-gilt.vercel.app](https://forensic-gilt.vercel.app)

## Overview
This project is a browser-based file ingestion and metadata inspection tool built as a B.Tech Mini-Project. It allows users to securely drag and drop files directly into the browser to extract critical forensic metadata without uploading the payload to any external server. 

## Key Features
* **Local Processing:** Utilizes the asynchronous `FileReader` API to process files entirely client-side, ensuring data privacy and high speeds.
* **Magic Byte Extraction:** Reads the raw file header (first 4 bytes) and outputs the true file signature in Hex format to expose disguised file extensions.
* **SHA-256 Hashing:** Computes cryptographic hashes of the ingested payload using the native `crypto.subtle.digest` API.
* **Telemetry HUD:** Tracks real-time analytics including file size, processing latency (ms), and ingestion throughput (MB/s).
* **JSON Export:** Allows the user to compile and download the extracted metadata as a structured JSON ledger.
* **Forensic UI:** A sleek, custom dark-mode interface with matrix-neon hover effects designed to mimic professional cybersecurity workbenches.

## Tech Stack
* **Framework:** React.js (via Vite)
* **Styling:** Custom CSS
* **APIs:** Native Web Crypto API, File System API
* **Deployment:** Vercel

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com/Ashishsk7/forensic.git](https://github.com/Ashishsk7/forensic.git)
