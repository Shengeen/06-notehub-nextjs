"use client";

import { useState, type FormEvent } from "react";
import { NOTE_TAGS, type CreateNoteInput, type NoteTag } from "@/types/note";
import css from "./NoteForm.module.css";

type NoteFormProps = {
  onSubmit: (note: CreateNoteInput) => void;
  onCancel: () => void;
  isSubmitting: boolean;
};

export default function NoteForm({
  onSubmit,
  onCancel,
  isSubmitting,
}: NoteFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tag, setTag] = useState<NoteTag>("Todo");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }
    setError("");
    onSubmit({ title: title.trim(), content: content.trim(), tag });
  }

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <h2>Create note</h2>
      <label className={css.formGroup}>
        Title
        <input
          className={css.input}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={120}
          required
        />
      </label>
      <label className={css.formGroup}>
        Content
        <textarea
          className={css.textarea}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={5}
        />
      </label>
      <label className={css.formGroup}>
        Tag
        <select
          className={css.select}
          value={tag}
          onChange={(event) => setTag(event.target.value as NoteTag)}
        >
          {NOTE_TAGS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      {error ? <p className={css.error}>{error}</p> : null}
      <div className={css.actions}>
        <button className={css.cancelButton} type="button" onClick={onCancel}>
          Cancel
        </button>
        <button
          className={css.submitButton}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating..." : "Create note"}
        </button>
      </div>
    </form>
  );
}
