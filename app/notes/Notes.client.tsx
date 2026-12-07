"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Modal from "@/components/Modal/Modal";
import NoteForm from "@/components/NoteForm/NoteForm";
import NoteList from "@/components/NoteList/NoteList";
import Pagination from "@/components/Pagination/Pagination";
import SearchBox from "@/components/SearchBox/SearchBox";
import { createNote, deleteNote, fetchNotes } from "@/lib/api";
import type { CreateNoteInput } from "@/types/note";
import css from "./NotesPage.module.css";

type NotesClientProps = { initialSearch: string; initialPage: number };

export default function NotesClient({
  initialSearch,
  initialPage,
}: NotesClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const search = searchParams.get("search") ?? initialSearch;
  const page = Number(searchParams.get("page") ?? initialPage) || 1;

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const nextSearch = searchInput.trim();
      const currentSearch = searchParams.get("search") ?? "";
      if (nextSearch === currentSearch) return;

      const params = new URLSearchParams(searchParams.toString());
      if (nextSearch) params.set("search", nextSearch);
      else params.delete("search");
      params.delete("page");
      const query = params.toString();
      const nextUrl = query ? `${pathname}?${query}` : pathname;
      const currentQuery = searchParams.toString();
      const currentUrl = currentQuery
        ? `${pathname}?${currentQuery}`
        : pathname;
      if (nextUrl !== currentUrl) router.replace(nextUrl, { scroll: false });
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [searchInput, pathname, router, searchParams]);

  const notesQuery = useQuery({
    queryKey: ["notes", { search, page }],
    queryFn: () => fetchNotes({ search, page }),
    refetchOnMount: false,
  });

  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: async () => {
      setIsModalOpen(false);
      await queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: async () =>
      queryClient.invalidateQueries({ queryKey: ["notes"] }),
  });

  function changePage(nextPage: number) {
    const params = new URLSearchParams(searchParams.toString());
    if (nextPage > 1) params.set("page", String(nextPage));
    else params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function handleCreate(input: CreateNoteInput) {
    createMutation.mutate(input);
  }

  return (
    <main className={css.app}>
      <div className={css.toolbar}>
        <SearchBox value={searchInput} onChange={setSearchInput} />
        <Pagination
          currentPage={page}
          totalPages={notesQuery.data?.totalPages ?? 1}
          onPageChange={changePage}
        />
        <button
          className={css.button}
          onClick={() => setIsModalOpen(true)}
          type="button"
        >
          Create note +
        </button>
      </div>

      {notesQuery.isLoading ? <p>Loading, please wait...</p> : null}
      {notesQuery.isError ? (
        <p role="alert">
          Could not fetch the list of notes. {notesQuery.error.message}
        </p>
      ) : null}
      {notesQuery.data ? (
        <NoteList
          notes={notesQuery.data.notes}
          onDelete={(id) => deleteMutation.mutate(id)}
          deletingId={
            deleteMutation.isPending ? deleteMutation.variables : undefined
          }
        />
      ) : null}
      {deleteMutation.isError ? (
        <p role="alert">Could not delete the note.</p>
      ) : null}

      {isModalOpen ? (
        <Modal onClose={() => setIsModalOpen(false)}>
          <NoteForm
            onSubmit={handleCreate}
            onCancel={() => setIsModalOpen(false)}
            isSubmitting={createMutation.isPending}
          />
          {createMutation.isError ? (
            <p role="alert">Could not create the note.</p>
          ) : null}
        </Modal>
      ) : null}
    </main>
  );
}
