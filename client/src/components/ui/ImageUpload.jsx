import { useState } from "react";
import { FiUploadCloud } from "react-icons/fi";

const ImageUpload = ({ onFilesChange, multiple = true }) => {
  const [previews, setPreviews] = useState([]);

  const handleFiles = (files) => {
    const asArray = Array.from(files || []);
    if (!asArray.length) return;
    setPreviews(asArray.map((file) => URL.createObjectURL(file)));
    onFilesChange?.(asArray);
  };

  return (
    <div className="space-y-3">
      <label
        htmlFor="image-upload"
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-copper/60 bg-surface-2 p-6 text-center"
      >
        <FiUploadCloud className="mb-2 text-2xl text-copper" />
        <p className="text-sm text-muted">Drag and drop image(s) or click to browse</p>
      </label>
      <input
        id="image-upload"
        type="file"
        accept="image/*"
        multiple={multiple}
        className="hidden"
        onChange={(event) => handleFiles(event.target.files)}
      />
      {previews.length ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {previews.map((src) => (
            <img
              key={src}
              src={src}
              alt="Preview"
              className="h-24 w-full rounded-md object-cover"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default ImageUpload;

