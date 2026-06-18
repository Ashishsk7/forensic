# Data-Drop: Forensic Workbench 🔍

[![View Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Site-brightgreen)](https://forensic-gilt.vercel.app)

## Overview
This project is a browser-based file ingestion and metadata inspection tool built as a First-Year B.Tech Mini-Project. It allows users to securely drag and drop files directly into the browser to extract critical forensic metadata without uploading the payload to any external server. 

## Screenshots

<img width="1464" alt="Screenshot" src="https://github.com/user-attachments/assets/3e887fb6-d286-4b99-a131-fd6e0e055947" />

* **Interface Overview:** The Data-Drop forensic workbench features a custom dark-mode, dual-pane layout for file ingestion and real-time metadata extraction.
* **Metadata Extraction:** Displays Magic Bytes (Hex signatures), file size, and SHA-256 cryptographic hashes instantly upon file drop.

## Key Features
* **Local Processing:** Utilizes the asynchronous `FileReader` API to process files entirely client-side, ensuring data privacy and high speeds.
* **Magic Byte Extraction:** Reads the raw file header (first 4 bytes) and outputs the true file signature in Hex format to expose disguised file extensions.
* **SHA-256 Hashing:** Computes cryptographic hashes of the ingested payload using the native `crypto.subtle.digest` API.
* **Telemetry HUD:** Tracks real-time analytics including file size, processing latency (ms), and ingestion throughput (MB/s).
* **JSON Export:** Allows the user to compile and download the extracted metadata as a structured JSON ledger.

## Tech Stack
* **Framework:** React.js (via Vite)
* **Styling:** Custom CSS
* **APIs:** Native Web Crypto API, File System API
* **Deployment:** Vercel

## How to Run This Project on Your Computer

If you want to download and run this code yourself, follow these simple steps:

1. **Download the Code:** Click the green "Code" button at the top of this GitHub page and select "Download ZIP". Extract the folder to your computer.
2. **Open the Folder:** Open the program Visual Studio Code (VS Code), go to `File > Open Folder`, and select the folder you just extracted.
3. **Open the Terminal:** In VS Code, go to the top menu bar and click `Terminal > New Terminal`.
4. **Install the Tools:** In the terminal box that opens at the bottom, type `npm install` and press Enter. Wait for it to finish.
5. **Start the App:** In that same terminal, type `npm run dev` and press Enter.
6. **View the Website:** It will give you a link that looks like `http://localhost:5173`. Hold CTRL (or CMD on Mac) and click that link to open the project in your browser!

 Project made by: Ashish Shravan Kumar Gupta 

 Cohort: Jeff Bezos
 
 Roll no.: 150096725084
