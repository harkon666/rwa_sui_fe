import { useSuiClientQuery } from "@mysten/dapp-kit";
import { useMemo } from "react";

// Kita bisa gunakan tipe data yang sama
export type CollectionInfo = {
  id: string;
  name: string;
  description: string;
  creator: string;
  unclaimedNfts: string;
};
/**
 * Custom hook untuk mengambil detail dari satu BrandCollection berdasarkan ID-nya.
 * @param collectionId ID dari objek BrandCollection yang ingin dilihat.
 */
export function useGetBrandDetail(objectId: string | null) {
  const { data: collectionObject, ...rest } = useSuiClientQuery(
    "getObject",
    { id: objectId!, options: { showContent: true } },
    { enabled: !!objectId }
  );
  // Langkah 5: Proses data final (Kode ini sudah benar)
  const parsedCollection = useMemo(() => {
    if (collectionObject?.data?.content?.dataType !== "moveObject") return null;
    const fields = collectionObject.data.content.fields;
    return {
      id: collectionObject.data.objectId,
      name: fields.name,
      description: fields.description,
      creator: fields.creator,
      unclaimedNfts: fields.unclaimed_nfts.fields.size
    } as CollectionInfo;
  }, [collectionObject]);

  return { data: parsedCollection, ...rest };
}