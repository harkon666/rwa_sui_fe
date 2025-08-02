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
export function useGetCollectionDetails(platformId: string | null, address: string | null) {

  // Langkah 1 & 2: Dapatkan ID Tabel (Kode ini sudah benar)
  const { data: platformObjectData } = useSuiClientQuery(
    "getObject",
    { id: platformId!, options: { showContent: true } },
    { enabled: !!platformId && !!address }
  );

  const tableId = useMemo(() => {
    if (platformObjectData?.data?.content?.dataType !== "moveObject") return null;
    return platformObjectData.data.content.fields.brand_collections.fields.id.id;
  }, [platformObjectData]);

  // Langkah 3: Ambil 'Field' object untuk mendapatkan ID koleksi
  const { data: collectionIdField } = useSuiClientQuery(
    "getDynamicFieldObject",
    {
      parentId: tableId!,
      name: { type: "address", value: address! },
    },
    { enabled: !!tableId && !!address }
  );

  // === PERBAIKAN DI SINI ===
  // Ambil ID koleksi dari field 'value', bukan 'objectId'
  const myCollectionId = useMemo(() => {
    if (collectionIdField?.data?.content?.dataType !== "moveObject") return null;
    return collectionIdField.data.content.fields.value;
  }, [collectionIdField]);
  // ==========================

  // Langkah 4: Ambil detail objek koleksi menggunakan ID yang benar
  const { data: collectionObject, ...rest } = useSuiClientQuery(
    "getObject",
    { id: myCollectionId!, options: { showContent: true } },
    { enabled: !!myCollectionId }
  );
  console.log(collectionObject)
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