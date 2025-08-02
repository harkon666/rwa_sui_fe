import { useCurrentAccount, useSuiClientQuery } from "@mysten/dapp-kit";
import { useMemo } from "react";

export type CollectionInfo = {
  id: string;
  name: string;
  description: string;
  creator: string;
};

export function useGetMyCollection(platformId: string | null) {
  const currentAccount = useCurrentAccount();
  const myAddress = currentAccount?.address;

  // Langkah 1 & 2: Dapatkan ID Tabel (Kode ini sudah benar)
  const { data: platformObjectData } = useSuiClientQuery(
    "getObject",
    { id: platformId!, options: { showContent: true } },
    { enabled: !!platformId && !!myAddress }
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
      name: { type: "address", value: myAddress! },
    },
    { enabled: !!tableId && !!myAddress }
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
  console.log(myCollectionId)
  // Langkah 5: Proses data final (Kode ini sudah benar)
  const parsedCollection = useMemo(() => {
    if (collectionObject?.data?.content?.dataType !== "moveObject") return null;
    const fields = collectionObject.data.content.fields;
    return {
      id: collectionObject.data.objectId,
      name: fields.name,
      description: fields.description,
      creator: fields.creator,
    } as CollectionInfo;
  }, [collectionObject]);

  return { data: parsedCollection, ...rest };
}