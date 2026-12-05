"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpTrayIcon,
  ArrowDownTrayIcon,
  MagnifyingGlassIcon,
  TrashIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import useSWR from "swr";
import api from "@/src/lib/api";
import { classNames } from "@/src/miscellaneous";
import {
  optimizeImage,
  getDownloadImageURL,
} from "@/src/Utils/cloudinaryOptimization";
import {
  getWorkCode,
  WorkCategory,
  WorkImage,
  WorkType,
  WORK_CATEGORIES,
} from "@/src/types/work";

interface AdminWorkManagerProps {
  type: WorkType;
  label: string;
  uploadTitle: string;
  listTitle: string;
  emptyMessage: string;
}

interface SignResponse {
  signature: string;
  timestamp: number;
  apiKey: string;
  cloudName: string;
  folder: string;
  allowedFormats: string;
  type: WorkType;
}

export default function AdminWorkManager({
  type,
  label,
  uploadTitle,
  listTitle,
  emptyMessage,
}: AdminWorkManagerProps) {
  const managesCategories = type === "realizado";
  const {
    data: images = [],
    error: imagesError,
    isLoading: loadingImages,
    mutate,
  } = useSWR<WorkImage[]>(`/images?type=${type}&limit=100`);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<WorkCategory>(WORK_CATEGORIES[0]);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<WorkImage | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const confirmDeleteRef = useRef<HTMLButtonElement>(null);
  const deleteTriggerRef = useRef<HTMLButtonElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const normalizedSearchTerm = searchTerm.trim().toLocaleLowerCase();
  const filteredImages = images.filter((image) => {
    if (!normalizedSearchTerm) return true;

    return [image.title, image.id, image.url]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase()
      .includes(normalizedSearchTerm);
  });

  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );

  const clearFile = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFeedback("");
    const selected = event.target.files?.[0] ?? null;

    if (!selected) {
      clearFile();
      return;
    }

    if (selected.size > 10485760) {
      setFeedback("Arquivo muito grande. O tamanho máximo permitido é 10MB.");
      clearFile();
      return;
    }

    if (preview) URL.revokeObjectURL(preview);
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async (event: FormEvent) => {
    event.preventDefault();
    if (!file || (managesCategories && !title.trim())) return;

    setUploading(true);
    setFeedback("");

    try {
      const signData = await api.get<SignResponse>(
        `/cloudinary/sign?type=${type}`,
      );

      if (signData.type !== type) {
        throw new Error("O tipo retornado pela assinatura é inválido.");
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("signature", signData.signature);
      formData.append("timestamp", String(signData.timestamp));
      formData.append("api_key", signData.apiKey);
      formData.append("folder", signData.folder);
      formData.append("allowed_formats", signData.allowedFormats);

      const cloudResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${signData.cloudName}/image/upload`,
        { method: "POST", body: formData },
      );

      if (!cloudResponse.ok) {
        throw new Error("Falha no upload para o Cloudinary.");
      }

      const { secure_url, public_id } = await cloudResponse.json();

      await api.post("/images", {
        url: secure_url,
        publicId: public_id,
        ...(managesCategories ? { title: title.trim() } : {}),
        ...(managesCategories ? { category } : {}),
        type,
      });

      setTitle("");
      setCategory(WORK_CATEGORIES[0]);
      clearFile();
      await mutate();
    } catch (error) {
      setFeedback(
        error instanceof Error ? error.message : "Não foi possível publicar.",
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    setFeedback("");

    try {
      await api.delete(`/images/${id}`);
      await mutate();
    } catch {
      setFeedback("Não foi possível excluir a imagem. Tente novamente.");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    if (!pendingDelete) return;

    confirmDeleteRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !deletingId) {
        setPendingDelete(null);
        deleteTriggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements =
        dialogRef.current?.querySelectorAll<HTMLElement>(
          '[data-dialog-focus="true"]',
        );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [deletingId, pendingDelete]);

  const requestDelete = (image: WorkImage, trigger: HTMLButtonElement) => {
    setFeedback("");
    deleteTriggerRef.current = trigger;
    setPendingDelete(image);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;

    await handleDelete(pendingDelete.id);
    setPendingDelete(null);
    deleteTriggerRef.current?.focus();
  };

  return (
    <section>
      <h2 className="sr-only">{label}</h2>

      <div className="grid lg:grid-cols-[380px_1fr] gap-12 lg:gap-16">
        <section aria-labelledby={`upload-title-${type}`}>
          <h3
            id={`upload-title-${type}`}
            className="text-xs uppercase tracking-widest text-black/60 mb-8 pb-4 border-b border-black/10"
          >
            {uploadTitle}
          </h3>

          <form onSubmit={handleUpload} noValidate className="space-y-6">
            {feedback && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 text-xs uppercase tracking-widest"
              >
                {feedback}
              </div>
            )}

            <div>
              <label
                htmlFor={`file-upload-${type}`}
                className="block text-xs uppercase tracking-widest text-black/60 mb-3"
              >
                Arquivo
              </label>
              {preview ? (
                <div className="relative aspect-3/4 bg-black/5 overflow-hidden">
                  <Image
                    src={preview}
                    alt="Preview da imagem selecionada"
                    fill
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={clearFile}
                    aria-label="Remover imagem selecionada"
                    className="absolute top-2 right-2 flex items-center justify-center size-8 bg-black/60 text-white hover:bg-black transition-colors cursor-pointer"
                  >
                    <XMarkIcon className="size-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-controls={`file-upload-${type}`}
                  className="w-full aspect-3/4 border border-dashed border-black/20 flex flex-col items-center justify-center gap-3 text-black/60 hover:text-black hover:border-black/40 transition-colors cursor-pointer"
                >
                  <ArrowUpTrayIcon className="size-8" />
                  <span className="text-xs uppercase tracking-widest">
                    Selecionar imagem
                  </span>
                </button>
              )}
              <input
                ref={fileInputRef}
                id={`file-upload-${type}`}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />
            </div>

            {managesCategories && (
              <div>
                <label
                  htmlFor={`title-${type}`}
                  className="block text-xs uppercase tracking-widest text-black/60 mb-3"
                >
                  Título
                </label>
                <input
                  id={`title-${type}`}
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Ex: Flor de Lótus"
                  maxLength={100}
                  required
                  className="w-full border border-black/20 text-black px-4 py-3 text-sm placeholder:text-black/20 focus:border-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black transition-colors"
                />
              </div>
            )}

            {managesCategories && (
              <fieldset>
                <legend className="block text-xs uppercase tracking-widest text-black/60 mb-3">
                  Categoria
                </legend>
                <div className="flex flex-wrap gap-2">
                  {WORK_CATEGORIES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCategory(item)}
                      aria-pressed={category === item}
                      className={classNames(
                        "px-4 py-2 text-xs uppercase tracking-wider transition-all cursor-pointer",
                        category === item
                          ? "bg-black text-white"
                          : "border border-black/20 text-black/60 hover:border-black/60 hover:text-black",
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            <button
              type="submit"
              disabled={
                uploading || !file || (managesCategories && !title.trim())
              }
              className="w-full flex items-center justify-center gap-2 bg-black text-white px-6 py-3 text-xs uppercase tracking-widest hover:bg-black/80 transition-colors disabled:opacity-30 cursor-pointer"
            >
              {uploading ? "Enviando…" : "Publicar"}
              {!uploading && <ArrowRightIcon className="size-4" />}
            </button>
          </form>
        </section>

        <section aria-labelledby={`list-title-${type}`}>
          <h3
            id={`list-title-${type}`}
            className="text-xs uppercase tracking-widest text-black/60 mb-8 pb-4 border-b border-black/10"
          >
            {listTitle} <span className="text-black/60">({images.length})</span>
          </h3>

          {type === "disponivel" && (
            <div className="mb-6">
              <label
                htmlFor="available-work-search"
                className="block text-xs uppercase tracking-widest text-black/60 mb-3"
              >
                Buscar arte
              </label>
              <div className="relative">
                <MagnifyingGlassIcon
                  className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-black/35"
                  aria-hidden="true"
                />
                <input
                  id="available-work-search"
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Nome, código ou arquivo"
                  aria-controls="available-works-list"
                  className="w-full border border-black/20 py-3 pl-11 pr-4 text-sm text-black placeholder:text-black/25 focus:border-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black transition-colors"
                />
              </div>
              {searchTerm && (
                <p className="mt-2 text-xs text-black/60" aria-live="polite">
                  {filteredImages.length} resultado
                  {filteredImages.length === 1 ? "" : "s"}
                </p>
              )}
            </div>
          )}

          {imagesError ? (
            <div
              role="alert"
              className="text-red-600 text-sm text-center py-24"
            >
              Não foi possível carregar as imagens. Tente novamente.
            </div>
          ) : loadingImages ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="aspect-3/4 bg-black/5 animate-pulse"
                />
              ))}
            </div>
          ) : images.length === 0 ? (
            <p className="text-black/60 text-sm text-center py-24">
              {emptyMessage}
            </p>
          ) : filteredImages.length === 0 ? (
            <p className="text-black/60 text-sm text-center py-24">
              Nenhuma arte encontrada para essa busca.
            </p>
          ) : (
            <ul id="available-works-list" className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {filteredImages.map((image) => (
                <li key={image.id} className="relative">
                  <div className="relative aspect-3/4 bg-black/5 overflow-hidden">
                    <Image
                      src={optimizeImage(image.url, 600)}
                      alt={
                        managesCategories && image.category
                          ? `${image.title} — ${image.category}`
                          : (image.title ?? "Arte disponível para tatuagem")
                      }
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <dl className="pt-3 space-y-0.5">
                    {managesCategories && image.category && (
                      <>
                        <dt className="sr-only">Categoria</dt>
                        <dd className="text-black/60 text-xs uppercase tracking-wider">
                          {image.category}
                        </dd>
                      </>
                    )}
                    <dt className="sr-only">Título</dt>
                    <dd className="text-black text-sm truncate">
                      {image.title}
                    </dd>
                    {type === "disponivel" && (
                      <>
                        <dt className="sr-only">Código</dt>
                        <dd className="text-black/60 text-xs truncate">
                          Código: {getWorkCode(image.id)}
                        </dd>
                      </>
                    )}
                  </dl>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {type === "disponivel" && (
                      <a
                        href={getDownloadImageURL(image.url)}
                        download
                        aria-label={
                          image.title
                            ? `Baixar ${image.title}`
                            : "Baixar arte disponível"
                        }
                        className="inline-flex min-h-10 items-center gap-2 border border-black/20 px-3 py-2 text-xs uppercase tracking-widest text-black/60 transition-colors hover:border-black hover:text-black focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-black"
                      >
                        <ArrowDownTrayIcon
                          className="size-4"
                          aria-hidden="true"
                        />
                        Baixar
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={(event) =>
                        requestDelete(image, event.currentTarget)
                      }
                      disabled={deletingId === image.id}
                      aria-haspopup="dialog"
                      aria-label={
                        image.title ? `Excluir ${image.title}` : "Excluir imagem"
                      }
                      className="inline-flex min-h-10 items-center gap-2 border border-black/20 px-3 py-2 text-xs uppercase tracking-widest text-black/60 transition-colors hover:border-red-600 hover:text-red-600 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-black disabled:cursor-wait disabled:opacity-40"
                    >
                      <TrashIcon className="size-4" aria-hidden="true" />
                      {deletingId === image.id ? "Excluindo..." : "Excluir"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {pendingDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deletingId) {
              setPendingDelete(null);
              deleteTriggerRef.current?.focus();
            }
          }}
        >
          <div
            ref={dialogRef}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={`delete-title-${type}`}
            aria-describedby={`delete-description-${type}`}
            className="w-full max-w-md bg-white p-6 shadow-xl"
          >
            <h2 id={`delete-title-${type}`} className="text-lg text-black">
              Excluir imagem?
            </h2>
            <p
              id={`delete-description-${type}`}
              className="mt-3 text-sm leading-6 text-black/60"
            >
              A imagem{" "}
              {pendingDelete.title && <>&quot;{pendingDelete.title}&quot; </>}
              de código {getWorkCode(pendingDelete.id)} será removida
              permanentemente do painel e do armazenamento.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                data-dialog-focus="true"
                onClick={() => {
                  setPendingDelete(null);
                  deleteTriggerRef.current?.focus();
                }}
                disabled={Boolean(deletingId)}
                className="min-h-11 border border-black/20 px-4 py-3 text-xs uppercase tracking-widest text-black/70 transition-colors hover:border-black hover:text-black focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-black disabled:opacity-40"
              >
                Cancelar
              </button>
              <button
                ref={confirmDeleteRef}
                type="button"
                data-dialog-focus="true"
                onClick={confirmDelete}
                disabled={Boolean(deletingId)}
                className="inline-flex min-h-11 items-center justify-center gap-2 bg-red-700 px-4 py-3 text-xs uppercase tracking-widest text-white transition-colors hover:bg-red-800 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:cursor-wait disabled:opacity-60"
              >
                <TrashIcon className="size-4" aria-hidden="true" />
                {deletingId ? "Excluindo..." : "Excluir imagem"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
