"use client";

import RadioGroup from "../../components/radio_btn";
import categories from "../../static_data/radiobuttons.json";
import { useEffect, useState } from "react";
import styles from "@/app/contactus/contactus.module.css";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [category, setCategory] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [uploadedImageName, setUploadedImageName] = useState("");
  const [uploadName, setUploadName] = useState("");
  const [dimensions, setDimensions] = useState<{
    width: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    if (!previewUrl) return;

    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  async function handleUpload() {
    if (!file) {
      setMessage("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("fileName", uploadName.trim());

    try {
      setUploading(true);
      setMessage("");

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Upload failed.");
      }
      setUploadedImageName(result.fileName);
      setMessage("Image uploaded successfully!");
      // setFile(null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="globalContainer">
      <h3>Upload an Image</h3>

      <div className="fileUploadWrapper">
        <label htmlFor="file-upload" className="fileUploadButton">
          Choose Image
        </label>
        <input
          id="file-upload"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hiddenFileInput"
          onChange={(event) => {
            const selectedFile = event.target.files?.[0] ?? null;
            setFile(selectedFile);
            setDimensions(null);
            setMessage("");
            setPreviewUrl(selectedFile ? URL.createObjectURL(selectedFile) : "");
          }}
        />
        <span className="fileNameText">{file ? file.name : "No file selected"}</span>
      </div>

      <div>
        <label htmlFor="upload-name">File Name</label>
        <input
          id="upload-name"
          name="upload-name"
          type="text"
          placeholder="xyz.jpg"
          value={uploadName}
          onChange={(e) => setUploadName(e.target.value)}
          className="form-control"
        />
      </div>

      {file && (
        <div style={{ marginTop: "20px" }}>
          <span>
            <strong>Selected:</strong> {file.name}
          </span>
          <br />
          <span>
            <strong>File size:</strong> {(file.size / 1024).toFixed(2)} KB
          </span>
          <br />
          {dimensions && (
            <span>
              <strong>Dimensions:</strong> {dimensions.width} × {dimensions.height} pixels
            </span>
          )}
          <img
            src={URL.createObjectURL(file)}
            alt="Selected image preview"
            onLoad={(event) => {
              const image = event.currentTarget;
              setDimensions({
                width: image.naturalWidth,
                height: image.naturalHeight,
              });
            }}
            style={{
              width: "100%",
              maxHeight: "300px",
              objectFit: "contain",
            }}
          />
        </div>
      )}

      {uploadedImageName && (
        <span>
          <strong>Uploaded File Name:</strong> {uploadedImageName}
        </span>
      )}
      <div style={{ marginTop: "20px" }}>
        <button onClick={handleUpload} disabled={!file || uploading} className="btn btn-primary">
          {uploading ? "Uploading..." : "Upload Image"}
        </button>
      </div>

      {message && <p>{message}</p>}
    </div>
  );
}
