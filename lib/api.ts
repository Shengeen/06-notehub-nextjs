import axios from "axios";
import type {
  CreateNoteInput,
  FetchNotesParams,
  Note,
  NotesResponse,
} from "@/types/note";

const api = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: process.env.NEXT_PUBLIC_NOTEHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}` }
    : {},
});

export async function fetchNotes({
  search = "",
  page = 1,
  perPage = 12,
}: FetchNotesParams = {}) {
  const { data } = await api.get<NotesResponse>("/notes", {
    params: { search: search || undefined, page, perPage },
  });
  return data;
}

export async function fetchNoteById(id: string) {
  const { data } = await api.get<Note>(`/notes/${encodeURIComponent(id)}`);
  return data;
}

export async function createNote(input: CreateNoteInput) {
  const { data } = await api.post<Note>("/notes", input);
  return data;
}

export async function deleteNote(id: string) {
  const { data } = await api.delete<Note>(`/notes/${encodeURIComponent(id)}`);
  return data;
}
