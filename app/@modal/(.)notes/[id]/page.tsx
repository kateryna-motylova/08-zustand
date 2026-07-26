import { Suspense } from "react";
import {
  QueryClient,
  dehydrate,
  HydrationBoundary,
} from "@tanstack/react-query";
import { fetchNoteById } from "../../../../lib/api";
import NotePreviewClient from "./NotePreview.client";

interface NotePreviewPageProps {
  params: Promise<{ id: string }>;
}

async function NotePreviewData({ id }: { id: string }) {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotePreviewClient />
    </HydrationBoundary>
  );
}

export default async function NotePreview({ params }: NotePreviewPageProps) {
  const { id } = await params;

  return (
    <Suspense fallback={null}>
      <NotePreviewData id={id} />
    </Suspense>
  );
}