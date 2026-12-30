"use client";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { uploadImageAction } from "@/src/lib/admin";
import { ExtendedLink as Link } from "../commons/extendlink";
import { field, submitButton, textLink } from "../commons/link-styles";

// The same limit as src/lib/admin.ts, checked here first so a big file fails before it is sent.
const MAX_MB = 20;

type Photo = { file: File; url: string; width: number; height: number };
type Status = "idle" | "uploading" | "done" | "failed" | "tooBig" | "unreadable";

const ERRORS: Partial<Record<Status, string>> = {
  failed: "Upload failed. Your photo and text are still here, so you can try again.",
  tooBig: `This photo is over ${MAX_MB} MB. Choose a smaller one.`,
  unreadable: "This file can't be opened as a photo. Choose another one.",
};

export function UploadForm() {
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [altText, setAltText] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const uploading = status === "uploading";

  function clearPhoto() {
    if (photo) URL.revokeObjectURL(photo.url);
    setPhoto(null);
  }

  function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    clearPhoto();
    if (file && file.size > MAX_MB * 1024 * 1024) return setStatus("tooBig");
    setStatus("idle");
    // The size in pixels is filled in once the preview has loaded.
    if (file) setPhoto({ file, url: URL.createObjectURL(file), width: 0, height: 0 });
  }

  async function handleUpload(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!photo?.width || !altText.trim()) return;
    const form = e.currentTarget;
    setStatus("uploading");

    try {
      const formData = new FormData();
      formData.append("file", photo.file);
      formData.append("alt", altText);
      formData.append("width", photo.width.toString());
      formData.append("height", photo.height.toString());
      await uploadImageAction(formData);

      form.reset();
      clearPhoto();
      setAltText("");
      setStatus("done");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  }

  return (
    <div className="grid items-start gap-x-[clamp(32px,7vw,110px)] gap-y-12 px-4 sm:px-8 lg:grid-cols-2">
      <form onSubmit={handleUpload} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="admin-file" className="font-semibold">
            Select Image *
          </label>
          <input
            type="file"
            id="admin-file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            aria-describedby="admin-file-hint"
            onChange={handleFile}
            disabled={uploading}
            required
            className={`${field} cursor-pointer file:mr-4 file:cursor-pointer file:rounded file:bg-leaf file:px-4 file:py-1.5 file:font-semibold file:text-leaf-ink`}
          />
          <p id="admin-file-hint" className="text-base text-soft">
            JPEG, PNG, WebP or AVIF, up to {MAX_MB} MB.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="admin-alt" className="font-semibold">
            Alt Text (For Accessibility & SEO)&nbsp;*
          </label>
          <input
            type="text"
            id="admin-alt"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="e.g. Neon sign in Tokyo at night"
            aria-describedby="admin-alt-hint"
            disabled={uploading}
            required
            className={field}
          />
          <p id="admin-alt-hint" className="text-base text-soft">
            Visitors also see this as the photo&apos;s caption. For both languages, write: English | 中文
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="submit" disabled={uploading || !photo?.width || !altText.trim()} className={submitButton}>
            {uploading ? "Uploading..." : "Upload Image"}
          </button>
          <div role="status" className="font-semibold">
            {ERRORS[status] && <p className="text-red-800 dark:text-red-200">{ERRORS[status]}</p>}
            {status === "done" && (
              <p className="flex flex-wrap items-center gap-x-4 text-leaf">
                Photo added.
                <Link href="/photos" className={textLink}>
                  See it in Photos
                </Link>
              </p>
            )}
          </div>
        </div>
      </form>
      {photo ? (
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element -- a local file, nothing to optimise */}
          <img
            key={photo.url}
            src={photo.url}
            alt={altText || "Preview of the chosen photo"}
            onLoad={({ currentTarget: { naturalWidth: width, naturalHeight: height } }) =>
              setPhoto((current) => current && { ...current, width, height })
            }
            onError={() => {
              clearPhoto();
              setStatus("unreadable");
            }}
            className="max-h-[70svh] rounded-2xl"
          />
          <figcaption className="mt-3 text-base wrap-break-word text-soft">
            {photo.width > 0 && `${photo.width} × ${photo.height} px, `}
            {(photo.file.size / 1024 / 1024).toFixed(1)} MB
          </figcaption>
        </figure>
      ) : (
        <p className="grid min-h-72 place-items-center rounded-2xl border-2 border-line p-6 text-center text-soft">
          The photo you choose shows here.
        </p>
      )}
    </div>
  );
}
