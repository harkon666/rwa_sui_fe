import {
  useSuiClientQuery,
  useSuiClientInfiniteQuery,
} from "@mysten/dapp-kit";
import { useMemo } from "react";

// Tipe data untuk output yang lebih bersih dan lengkap
export type UnclaimedNft = {
  nftId: string;
  hashedSecret: string;
  name: string;
  description: string;
  imageUrl: string;
};

/**
 * Custom hook untuk mengambil data LENGKAP semua NFT yang belum diklaim
 * dari sebuah BrandCollection.
 * @param collectionId ID dari objek BrandCollection.
 */
export function useGetUnclaimedNfts(collectionId: string | null) {
  // Langkah 1 & 2: Dapatkan daftar ID NFT (Kode ini tetap sama)
  const { data: collectionObjectData } = useSuiClientQuery(
    "getObject",
    { id: collectionId!, options: { showContent: true } },
    { enabled: !!collectionId }
  );

  const tableId = useMemo(() => {
    if (collectionObjectData?.data?.content?.dataType !== "moveObject") return null;
    return collectionObjectData.data.content.fields.unclaimed_nfts.fields.id.id;
  }, [collectionObjectData]);

  const { data: dynamicFieldsData, ...rest } = useSuiClientInfiniteQuery(
    "getDynamicFields",
    { parentId: tableId! },
    {
      enabled: !!tableId,
    }
  );

  const nftsInfo = useMemo(() => {
    if (!dynamicFieldsData) return [];
    const allItems = dynamicFieldsData.pages.flatMap((page) => page.data);
    return allItems.map((item) => ({
      hashedSecret: item.name.value,
      nftId: item.objectId,
    }));
  }, [dynamicFieldsData]);

  // === LANGKAH 3: Siapkan daftar ID NFT untuk di-fetch detailnya ===
  const nftIdsToFetch = useMemo(() => nftsInfo.map(info => info.nftId), [nftsInfo]);

  // === LANGKAH 4: Gunakan 'multiGetObjects' untuk mengambil semua detail NFT sekaligus ===
  const { data: nftDetailsData } = useSuiClientQuery(
    "multiGetObjects",
    {
      ids: nftIdsToFetch,
      options: { showContent: true },
    },
    {
      // Hanya jalankan query ini jika ada ID untuk di-fetch
      enabled: nftIdsToFetch.length > 0,
    }
  );

  // === LANGKAH 5: Gabungkan data ID dengan data detail NFT ===
  const fullNftsData = useMemo(() => {
    if (!nftDetailsData) return [];
    
    // Buat map untuk pencarian cepat
    const detailsMap = new Map();
    nftDetailsData.forEach(details => {
      if (details.data) {
        detailsMap.set(details.data.objectId, details.data.content?.fields);
      }
    });
    // Gabungkan data
    
    return nftsInfo.map(info => {
      const details = detailsMap.get(info.nftId);
      return {
        nftId: info.nftId,
        hashedSecret: info.hashedSecret,
        name: details?.value?.fields?.name || "N/A",
        description: details?.value?.fields?.description || "N/A",
        imageUrl: details?.value?.fields?.image_url || "",
      } as UnclaimedNft;
    });
  }, [nftsInfo, nftDetailsData]);
  
  // Kembalikan data lengkap dan status dari query dinamis
  return { nfts: fullNftsData, ...rest };
}