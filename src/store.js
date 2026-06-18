import { create } from 'zustand'

export const useFileStore = create((set) => ({
  // These are the three empty drawers
  currentFile: null,
  fileHexHeader: null,
  fileHash: null, 
  
  // This is the instruction manual on how to fill the drawers
  setFile: (file, hexString, hashString) => set({ 
      currentFile: file,
      fileHexHeader: hexString,
      fileHash: hashString
  }), 
}))